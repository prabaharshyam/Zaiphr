import { Camera, Geometry, Mesh, Program, Renderer, Transform, type OGLRenderingContext } from "ogl";
import { blockGeometry, buildFormations, buildSeeds, type FormationName } from "./formations";
import { blockFragment, blockVertex, glowFragment, glowVertex } from "./shaders";

/** The order the blocks travel in. `track` below is a position along this list (2.5 = halfway from data to layers). */
export const SEQUENCE: FormationName[] = ["dust", "mark", "data", "layers", "core", "cloud", "run", "mark"];

interface Pose {
  /** Where the object sits, as a fraction of the visible half-width and half-height. */
  x: number;
  y: number;
  scale: number;
  rx: number;
  ry: number;
  /** Continuous turn, radians per second. */
  spin: number;
  /** Idle floating distance. */
  drift: number;
  /** Strength of the light that runs through the blocks. */
  pulse: number;
  /** Bloom around lit blocks. */
  glow: number;
  /** Lime light coming from the object's centre. */
  core: number;
}

const WIDE: Pose[] = [
  { x: 0.42, y: 0, scale: 1, rx: 0, ry: 0, spin: 0, drift: 0.2, pulse: 0, glow: 0.12, core: 0 },
  { x: 0.46, y: 0.02, scale: 0.98, rx: 0.1, ry: -0.5, spin: 0, drift: 0, pulse: 0.5, glow: 0.045, core: 0.5 },
  { x: 0.44, y: 0, scale: 1, rx: 0.06, ry: 0.15, spin: 0.03, drift: 0.16, pulse: 0, glow: 0.2, core: 0.2 },
  { x: 0.45, y: 0, scale: 0.98, rx: 0.52, ry: 0.72, spin: 0, drift: 0, pulse: 0.55, glow: 0.1, core: 0.2 },
  { x: 0.45, y: 0, scale: 1, rx: 0.28, ry: 0, spin: 0.16, drift: 0, pulse: 0.7, glow: 0.05, core: 1.6 },
  { x: 0.45, y: 0, scale: 0.98, rx: 0.5, ry: 0.78, spin: 0.07, drift: 0, pulse: 0.35, glow: 0.09, core: 1.2 },
  { x: 0.45, y: 0, scale: 1.02, rx: 0.12, ry: 0, spin: 0.2, drift: 0, pulse: 1, glow: 0.07, core: 1.4 },
  { x: 0.46, y: 0, scale: 1, rx: 0.08, ry: -0.5, spin: 0, drift: 0, pulse: 0.5, glow: 0.045, core: 0.5 },
];

/** Portrait screens: the object takes the top of the screen and the words take the bottom. */
export interface PhoneLayout {
  /** Height of the screen with the browser's bars showing (100svh). The canvas itself is taller. */
  view: number;
  /** The free space for the logo in the opening view, in px from the top of the page. */
  top: number;
  bottom: number;
  /** Where the story's words start on the pinned screen, in px. Its shapes stay above that. */
  story: number;
}

/** The tallest story shape at scale 1, as a fraction of the canvas height. */
const SHAPE_HEIGHT = 0.72;
/** The turned logo's height at scale 1, as a fraction of the canvas height, and its width against its height. */
const MARK_HEIGHT = 0.62;
const MARK_RATIO = 1.16;

/**
 * Everything is placed from the visible screen, where the words are, not from the canvas. The canvas
 * is as tall as the screen gets once the browser's bars slide away, so its own fractions drift down
 * onto the words by exactly the height of those bars.
 */
function tallPoses(width: number, height: number, at: PhoneLayout): Pose[] {
  const k = at.view / height;
  const markPx = Math.max(Math.min(at.bottom - at.top, (width * 0.84) / MARK_RATIO), 60);
  const hero = { y: 1 - (at.top + at.bottom) / height, scale: markPx / (MARK_HEIGHT * height) };
  // `y` below is a fraction of the visible screen, turned into a fraction of the canvas.
  const place = (y: number, scale: number) => ({ y: 1 - (1 - y) * k, scale: scale * k });
  // The story's shapes: their usual size on a tall phone, smaller when a short screen leaves less room.
  const room = at.story - 28;
  const fits = room / (SHAPE_HEIGHT * height);
  const story = (scale: number, max: number) => ({ y: 1 - (12 + at.story) / height, scale: Math.min(scale * k, max) });
  return WIDE.map((p, i) => ({
    ...p,
    x: 0,
    ...(i <= 1 ? hero : i === 7 ? place(0.46, 0.52) : i === 2 ? story(0.72, fits * 0.92) : story(0.56, fits)),
    ry: i === 1 || i === 7 ? -0.42 : p.ry,
  }));
}

const CAMERA_Z = 16;
const FOV = 35;
const HALF_H = CAMERA_Z * Math.tan((FOV * Math.PI) / 360);

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Frame-rate independent smoothing. */
const damp = (a: number, b: number, rate: number, dt: number) => lerp(a, b, 1 - Math.exp(-rate * dt));

export interface FrameInput {
  dt: number;
  time: number;
  /** Position along SEQUENCE. */
  track: number;
  /** Pointer in -1..1, and whether it is over the page. */
  pointer: { x: number; y: number; on: boolean };
  /** 0 hides the scene, 1 shows it. */
  fade: number;
  /** Phones: how far the opening view has scrolled, in px. The logo leaves with its words. */
  lift: number;
}

export interface Scene {
  resize: (width: number, height: number, dpr: number, phone: PhoneLayout) => void;
  frame: (input: FrameInput) => void;
  dispose: () => void;
}

/** Lets the driver compile the shaders off the main thread, so building the real programs doesn't stall the page. */
async function warmShaders(gl: WebGL2RenderingContext) {
  const ext = gl.getExtension("KHR_parallel_shader_compile");
  if (!ext) return;
  const programs = [
    [blockVertex, blockFragment],
    [glowVertex, glowFragment],
  ].map((sources) => {
    const program = gl.createProgram()!;
    sources.forEach((source, i) => {
      const shader = gl.createShader(i ? gl.FRAGMENT_SHADER : gl.VERTEX_SHADER)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    });
    gl.linkProgram(program);
    return program;
  });
  const limit = performance.now() + 4000;
  while (performance.now() < limit && !programs.every((p) => gl.getProgramParameter(p, ext.COMPLETION_STATUS_KHR))) await new Promise((r) => setTimeout(r, 24));
  programs.forEach((p) => gl.deleteProgram(p));
}

/** Rejects when WebGL2 is missing, so the caller can keep the static fallback. */
export async function createScene(canvas: HTMLCanvasElement, { count, chamfer }: { count: number; chamfer: number }): Promise<Scene> {
  const renderer = new Renderer({ canvas, alpha: true, premultipliedAlpha: true, antialias: true, powerPreference: "high-performance", dpr: 1 });
  if (!renderer.isWebgl2) throw new Error("WebGL2 is not available");
  const gl: OGLRenderingContext = renderer.gl;
  gl.clearColor(0, 0, 0, 0);
  await warmShaders(gl as unknown as WebGL2RenderingContext);

  const camera = new Camera(gl, { fov: FOV, near: 1, far: 60 });
  camera.position.set(0, 0, CAMERA_Z);
  const root = new Transform();
  root.rotation.reorder("XYZ"); // turn first, then tip towards the camera

  const formations = buildFormations(count);
  const buffer = (data: Float32Array) => {
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    renderer.state.boundBuffer = b;
    return { data, buffer: b as WebGLBuffer };
  };
  const gpu = Object.fromEntries(
    (Object.keys(formations) as FormationName[]).map((k) => [k, { a: buffer(formations[k].a), b: buffer(formations[k].b), q: buffer(formations[k].q) }]),
  ) as Record<FormationName, Record<"a" | "b" | "q", { data: Float32Array; buffer: WebGLBuffer }>>;

  const seeds = buffer(buildSeeds(count));
  const block = blockGeometry(chamfer);
  const blockPos = buffer(block.position);
  const blockNormal = buffer(block.normal);
  const quadPos = buffer(new Float32Array([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0]));

  // One geometry per leg of the journey. They share buffers, so moving between legs only swaps a binding.
  const legs = SEQUENCE.slice(0, -1).map((name, i) => {
    const from = gpu[name];
    const to = gpu[SEQUENCE[i + 1]];
    const instanced = () => ({
      aFrom: { size: 4, instanced: 1, ...from.a },
      aFromB: { size: 4, instanced: 1, ...from.b },
      aFromQ: { size: 4, instanced: 1, ...from.q },
      aTo: { size: 4, instanced: 1, ...to.a },
      aToB: { size: 4, instanced: 1, ...to.b },
      aToQ: { size: 4, instanced: 1, ...to.q },
      aSeed: { size: 4, instanced: 1, ...seeds },
    });
    return {
      blocks: new Geometry(gl, { position: { size: 3, ...blockPos }, normal: { size: 3, ...blockNormal }, ...instanced() }),
      glow: new Geometry(gl, { position: { size: 3, ...quadPos }, ...instanced() }),
    };
  });

  const uniforms = {
    uMix: { value: 0 },
    uTime: { value: 0 },
    uDrift: { value: 0 },
    uPulse: { value: 0 },
    uPointer: { value: [0, 0, 0, 0] },
    uFade: { value: 0 },
    uGlow: { value: 0 },
    uCore: { value: [0, 0, 0, 0] },
  };
  const blockProgram = new Program(gl, { vertex: blockVertex, fragment: blockFragment, uniforms: { ...uniforms } });
  const glowProgram = new Program(gl, { vertex: glowVertex, fragment: glowFragment, uniforms: { ...uniforms }, transparent: true, depthWrite: false, cullFace: null });
  glowProgram.setBlendFunc(gl.ONE, gl.ONE);
  for (const p of [blockProgram, glowProgram])
    if (!gl.getProgramParameter(p.program, gl.LINK_STATUS)) throw new Error("The scene's shaders did not compile");

  const blocks = new Mesh(gl, { geometry: legs[0].blocks, program: blockProgram, frustumCulled: false });
  const glow = new Mesh(gl, { geometry: legs[0].glow, program: glowProgram, frustumCulled: false });
  blocks.setParent(root);
  glow.setParent(root);

  let halfW = HALF_H;
  let poses = WIDE;
  let fit = 1;
  let liftUnit = 0;
  let turn = 0;
  let px = 0;
  let py = 0;
  let strength = 0;

  return {
    resize(width, height, dpr, phone) {
      renderer.dpr = dpr;
      renderer.setSize(width, height);
      const aspect = width / height;
      camera.perspective({ aspect });
      halfW = HALF_H * aspect;
      // Phones stack the object over the words; wider screens set them side by side, smaller on tablets.
      const stacked = width < 768;
      poses = stacked ? tallPoses(width, height, phone) : WIDE;
      liftUnit = stacked ? 2 / height : 0;
      fit = stacked ? 1 : Math.min(1, aspect * 0.75);
    },

    frame({ dt, time, track, pointer, fade, lift }) {
      const t = Math.min(Math.max(track, 0), SEQUENCE.length - 1);
      const leg = Math.min(Math.floor(t), legs.length - 1);
      const mix = t - leg;
      const ease = mix * mix * (3 - 2 * mix);
      const A = poses[leg];
      const B = poses[leg + 1];
      const pose = (k: keyof Pose) => lerp(A[k], B[k], ease);

      blocks.geometry = legs[leg].blocks;
      glow.geometry = legs[leg].glow;
      uniforms.uMix.value = mix;
      uniforms.uTime.value = time;
      uniforms.uDrift.value = pose("drift");
      uniforms.uPulse.value = pose("pulse");
      uniforms.uFade.value = fade;
      uniforms.uGlow.value = pose("glow");

      px = damp(px, pointer.on ? pointer.x : 0, 5, dt);
      py = damp(py, pointer.on ? pointer.y : 0, 5, dt);
      strength = damp(strength, pointer.on ? 1 : 0, 4, dt);

      // Shapes that spin keep turning; the mark always comes back round to face you.
      const spin = pose("spin");
      turn += spin * dt;
      const rest = 1 - Math.min(spin / 0.03, 1);
      if (rest > 0) turn = lerp(turn, Math.round(turn / (Math.PI * 2)) * Math.PI * 2, rest * (1 - Math.exp(-3 * dt)));

      // Until the logo has come apart it moves up with the page, so the words never slide over it.
      const rise = leg === 0 ? 1 : leg === 1 ? 1 - ease : 0;
      root.position.set(pose("x") * halfW, (pose("y") + lift * liftUnit * rise) * HALF_H, 0);
      root.scale.set(pose("scale") * fit);
      root.rotation.x = pose("rx") - py * 0.1 + Math.sin(time * 0.5) * 0.02;
      root.rotation.y = pose("ry") + turn + px * 0.22 + Math.sin(time * 0.35) * 0.05;
      uniforms.uCore.value = [root.position.x, root.position.y, 0, pose("core")];
      uniforms.uPointer.value = [px * halfW, py * HALF_H, 0, strength];
      camera.position.x = px * 0.25;
      camera.position.y = py * 0.15;

      renderer.render({ scene: root, camera, frustumCull: false, sort: true });
    },

    dispose() {
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
