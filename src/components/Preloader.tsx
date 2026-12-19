import { motion } from "framer-motion";
import { useEffect } from "react";

// Orange cover that wipes up to reveal the page (the reference opens the same way).
const Preloader = ({ onDone }: { onDone: () => void }) => {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => { document.body.style.overflow = ""; onDone(); }, 1900);
    return () => { clearTimeout(t); document.body.style.overflow = ""; };
  }, [onDone]);
  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-primary"
      initial={{ y: 0 }}
      animate={{ y: "-100%" }}
      transition={{ duration: 0.95, delay: 0.85, ease: [0.76, 0, 0.24, 1] }}
    />
  );
};

export default Preloader;
