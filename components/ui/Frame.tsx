import type { Shot as ShotContent } from "@/content/products";
import { Shot } from "@/components/ui/Shot";

type FrameProps = {
  shot?: ShotContent;
  /** Shown in the empty frame when there is no screenshot yet. */
  label: string;
  /** Small line under the label in the empty frame. */
  note?: string;
  eager?: boolean;
  className?: string;
};

/**
 * A product screenshot, or, until one exists, a calm empty frame of the same size
 * with the product dot and name. The page layout never changes when the real shot arrives.
 */
export function Frame({ shot, label, note, eager = false, className = "" }: FrameProps) {
  if (shot) {
    return <Shot shot={shot} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} className={className} />;
  }

  return (
    <div
      className={`shot grid w-full place-items-center md:max-w-[720px] ${className}`}
      style={{ aspectRatio: "16 / 10" }}
    >
      <div className="grid justify-items-center gap-3 px-6 text-center">
        <span className="flex items-center gap-3 font-display text-h3 font-semibold">
          <span className="dot" aria-hidden="true" />
          {label}
        </span>
        {note ? <span className="text-small text-[var(--ink-2)]">{note}</span> : null}
      </div>
    </div>
  );
}
