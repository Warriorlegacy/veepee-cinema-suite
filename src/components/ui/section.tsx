/**
 * Page-section shell. Keeps rhythm identical across every route so spacing
 * never drifts between pages.
 */
import type { ReactNode } from "react";

export function Section({
  children,
  id,
  className = "",
  tight = false,
}: {
  children: ReactNode;
  id?: string;
  className?: string;
  tight?: boolean;
}) {
  return (
    <section id={id} className={`${tight ? "py-16 md:py-20" : "section"} ${className}`}>
      <div className="shell">{children}</div>
    </section>
  );
}
