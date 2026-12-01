import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * The editorial section header used across the light pages: a mono "( label )", a serif
 * headline with an optional muted italic tail, and an optional side note.
 */
export function EditorialHead({
  label,
  title,
  tail,
  note,
  id,
  className,
  as: Tag = "h2",
}: {
  label: string;
  title: ReactNode;
  tail?: ReactNode;
  note?: ReactNode;
  id?: string;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("grid grid-cols-1 gap-8 lg:grid-cols-12", className)}>
      <div className={note ? "lg:col-span-7" : "lg:col-span-10"}>
        <p className="label-mono text-muted">( {label} )</p>
        <Tag id={id} className="mt-6 font-editorial text-[clamp(2.4rem,5vw,5rem)] leading-[0.98]">
          {title}
          {tail && <> <span className="italic text-muted">{tail}</span></>}
        </Tag>
      </div>
      {note && <div className="max-w-md self-end text-lg leading-relaxed text-muted lg:col-span-5 lg:justify-self-end">{note}</div>}
    </div>
  );
}
