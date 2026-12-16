import { cloud } from "@/content/cloud";
import { Reveal } from "@/components/ui/Reveal";

const icons = [
  // Computer
  <svg key="pc" viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="9" width="36" height="24" rx="3" /><path d="M18 40h12M24 33v7" /></svg>,
  // Cloud
  <svg key="cloud" viewBox="0 0 48 48" aria-hidden="true"><path d="M14 36h21a8 8 0 0 0 1-15.9A11 11 0 0 0 15 18a9 9 0 0 0-1 18Z" /></svg>,
  // USB drive
  <svg key="usb" viewBox="0 0 48 48" aria-hidden="true"><rect x="15" y="16" width="18" height="26" rx="3" /><path d="M19 16V6h10v10M22 10v2M26 10v2" /></svg>,
];

/** The simple drawing on the Asyyl Cloud page: computer, then cloud copy, then USB copy. */
export function CloudFlow() {
  return (
    <Reveal delay={0.2} immediate className="mx-auto grid w-full max-w-4xl gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-stretch">
      {cloud.flow.map((step, index) => (
        <div key={step.title} className="contents">
          {index > 0 ? (
            <span aria-hidden="true" className="self-center justify-self-center text-h3 text-[var(--ink-2)] rotate-90 md:rotate-0">→</span>
          ) : null}
          <div className="grid content-start justify-items-center gap-3 rounded-[var(--radius-shot)] border border-[var(--line)] bg-[var(--bg-2)] px-6 py-8 text-center">
            <span className="size-12 fill-none stroke-[var(--ink)] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2] [&>svg]:size-12">
              {icons[index]}
            </span>
            <span className="font-display text-h3 font-semibold">{step.title}</span>
            <span className="text-small text-[var(--ink-2)]">{step.body}</span>
          </div>
        </div>
      ))}
    </Reveal>
  );
}
