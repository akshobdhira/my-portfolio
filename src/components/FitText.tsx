import { useCallback, useLayoutEffect, useRef, type ReactNode } from "react";

// Scales its text so it spans the full width of its container (the giant hero wordmark).
const FitText = ({ children, className = "", max }: { children: ReactNode; className?: string; max?: number }) => {
  const box = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLSpanElement>(null);

  const fit = useCallback(() => {
    const b = box.current, t = text.current;
    if (!b || !t) return;
    t.style.fontSize = "100px";
    const w = t.offsetWidth; // layout width: unaffected by parent transform: scale()
    if (!w) return;
    const size = (100 * b.clientWidth) / w;
    t.style.fontSize = `${max ? Math.min(size, max) : size}px`;
  }, [max]);

  useLayoutEffect(() => {
    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    if (box.current) ro.observe(box.current);
    return () => ro.disconnect();
  }, [fit]);

  return (
    <div ref={box} className="w-full">
      <span ref={text} className={`inline-block whitespace-nowrap leading-none ${className}`}>{children}</span>
    </div>
  );
};

export default FitText;
