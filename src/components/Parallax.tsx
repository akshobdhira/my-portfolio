import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

// An image that drifts slightly inside its frame while scrolling (the reference's card/showreel images).
const Parallax = ({ src, alt, className = "", imgClassName = "object-cover", style, still }: {
  src: string; alt: string; className?: string; imgClassName?: string; style?: React.CSSProperties; still?: boolean; // no drift/zoom (for letterboxed screenshots)
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  return (
    <div ref={ref} className={`overflow-hidden ${className}`} style={style}>
      <motion.img src={src} alt={alt} loading="lazy" style={still ? undefined : { y, scale: 1.16 }} className={`h-full w-full transition-transform duration-700 ${still ? "" : "group-hover:!scale-[1.22]"} ${imgClassName}`} />
    </div>
  );
};

export default Parallax;
