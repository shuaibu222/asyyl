import type { ReactNode } from "react";

type SlideProps = {
  children: ReactNode;
  tone: "light" | "grey" | "dark" | "accent";
  id?: string;
  className?: string;
};

/** One band of a page, with wide spacing above and below. */
export function Slide({ children, tone, id, className = "" }: SlideProps) {
  return (
    <section id={id} data-tone={tone} className={`py-[clamp(4rem,9vw,8rem)] ${className}`}>
      {children}
    </section>
  );
}
