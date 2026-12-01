import { services } from "@/config/services";
/**
 * Shared, mutable state for the home WebGL scene.
 * Scroll code writes, the render loop reads - no React re-renders involved.
 *
 * morph: 0 = core, 1..N = the service forms, N+1 = core again.
 */
export const sceneState = {
  morph: 0,
  /** 0..1 - how visible the scene is (fades out after the services story). */
  opacity: 1,
  /** Extra burst applied during transitions, scaled by the shader. */
  scatter: 1.4,
  /** True while the canvas should render frames. */
  active: true,
};

/** Core + one form per service + closing core. */
export const FORM_COUNT = services.length + 2;
