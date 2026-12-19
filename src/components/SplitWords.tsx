import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export type Seg = { text: string; muted?: boolean };

// Word-by-word masked reveal, like the reference's headlines. Pass segments for two-tone text.
// The scroll trigger watches the wrapper: the words themselves sit clipped inside their masks.
const SplitWords = ({
  segments, className = "", delay = 0, stagger = 0.035, onMount = false,
}: { segments: Seg[]; className?: string; delay?: number; stagger?: number; onMount?: boolean }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  const show = onMount || seen;
  const words = segments.flatMap((seg) => seg.text.split(" ").filter(Boolean).map((w) => ({ w, muted: seg.muted })));
  return (
    <span ref={ref} className={className}>
      {words.map(({ w, muted }, i) => (
        <span key={i} className={`inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-top ${muted ? "text-muted-foreground" : ""}`}>
          <motion.span
            className="inline-block"
            initial={{ y: "115%" }}
            animate={{ y: show ? "0%" : "115%" }}
            transition={{ duration: 0.8, delay: show ? delay + stagger * i : 0, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </span>
  );
};

export default SplitWords;
