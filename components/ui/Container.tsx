import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div className={`mx-auto w-full max-w-[var(--container-page)] px-[clamp(20px,4vw,56px)] ${className}`}>
      {children}
    </div>
  );
}
