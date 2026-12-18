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
 * A product screenshot, or, until one exists, an empty square frame of the same size
 * with the product name. The page layout never changes when the real shot arrives.
 */
export function Frame({ shot, label, note, eager = false, className = "" }: FrameProps) {
  if (shot) {
    return <Shot shot={shot} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} className={className} />;
  }

  return (
    <div className={`shot grid w-full place-items-center md:max-w-[720px] ${className}`} style={{ aspectRatio: "16 / 10" }}>
      <div className="grid justify-items-center gap-3 px-6 text-center">
        <span className="font-display text-h3">{label}</span>
        {note ? <span className="text-small font-semibold">{note}</span> : null}
      </div>
    </div>
  );
}
