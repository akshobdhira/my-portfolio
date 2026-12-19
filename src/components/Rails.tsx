import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { menu, profile } from "@/data/site";

// Fixed side rails from the reference: vertical "Reach out" on the left, "© name" + menu on the right.
const Rails = () => {
  const [open, setOpen] = useState(false);
  const [onFooter, setOnFooter] = useState(false);
  const [hideBar, setHideBar] = useState(false); // mobile top bar: hides on scroll down, returns on scroll up

  useEffect(() => {
    const el = document.getElementById("contact");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnFooter(e.isIntersecting), { rootMargin: "-45% 0px -45% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setHideBar(y > last && y > 80);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const tone = open || onFooter ? "text-background" : "text-foreground";

  return (
    <>
      {/* desktop rails */}
      <div className={`pointer-events-none fixed inset-0 z-[70] hidden md:block ${tone} transition-colors duration-300`}>
        <div className={`absolute inset-y-0 left-0 w-20 border-r transition-colors duration-300 ${open || onFooter ? "border-background/25" : "border-border"}`} />
        <a href="#contact" className="pointer-events-auto absolute bottom-[52px] left-[27px] text-2xl font-medium tracking-[-0.01em] [writing-mode:vertical-rl] rotate-180 hover:text-primary">
          Reach out
        </a>
        <button
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
          className="pointer-events-auto absolute right-[48px] top-9 grid h-9 w-9 place-items-center"
        >
          <Plus className={`h-7 w-7 transition-transform duration-500 ${open ? "rotate-45" : ""}`} strokeWidth={2} />
        </button>
        <p className="absolute right-[56px] top-[86px] text-2xl font-medium tracking-[-0.01em] [writing-mode:vertical-rl] rotate-180">
          © {profile.name.toLowerCase()}
        </p>
      </div>

      {/* mobile bar */}
      <div className={`fixed inset-x-0 top-0 z-[70] flex h-14 items-center justify-between bg-background px-4 text-foreground transition-transform duration-300 md:hidden ${hideBar && !open ? "-translate-y-full" : ""}`}>
        <a href="#top" className="text-lg font-medium tracking-tight">© {profile.name.toLowerCase()}</a>
        <button aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
          <Plus className={`h-7 w-7 transition-transform duration-500 ${open ? "rotate-45" : ""}`} />
        </button>
      </div>
      <a href="#contact" className={`fixed inset-x-0 bottom-0 z-[70] flex h-[42px] items-center justify-center text-base font-semibold gap-2 transition-colors duration-300 md:hidden ${open || onFooter ? "bg-primary text-background" : "bg-background text-foreground"}`}>
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60 motion-reduce:hidden" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
        </span>
        Open to roles · Reach out
      </a>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="fixed inset-0 z-[65] flex flex-col justify-center bg-primary px-8 text-background md:pl-[160px]"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            {menu.map((m, i) => (
              <div key={m.href} className="overflow-hidden">
                <motion.a
                  href={m.href}
                  onClick={() => setOpen(false)}
                  className="block text-[clamp(2.75rem,8vw,6.5rem)] font-semibold leading-[1.02] tracking-[-0.04em] hover:opacity-70"
                  initial={{ y: "100%" }}
                  animate={{ y: 0, transition: { delay: 0.25 + i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] } }}
                  exit={{ y: "100%", transition: { duration: 0.3 } }}
                >
                  {m.label}
                </motion.a>
              </div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
};

export default Rails;
