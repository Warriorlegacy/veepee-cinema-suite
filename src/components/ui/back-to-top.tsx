import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 800);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed bottom-6 left-6 z-40 grid h-10 w-10 place-items-center rounded-md border hairline bg-[color:var(--card)] text-[color:var(--ink-muted)] transition-colors hover:text-[color:var(--ink)]"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
