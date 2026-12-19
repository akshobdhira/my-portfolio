import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useLayoutEffect, useState } from "react";
import FitText from "./FitText";
import SplitWords from "./SplitWords";
import { profile } from "@/data/site";

const D = 1.35; // wait for the preloader wipe

// Desktop art direction lives on a fixed 1360x900 "stage" holding the wordmark and the photo.
// The stage scales as one unit, so the name always slips behind you the same way on any screen.
const STAGE_W = 1360;
const STAGE_H = 900;

const useStage = () => {
  const [s, setS] = useState({ u: 1, h: STAGE_H });
  useLayoutEffect(() => {
    const f = () => {
      const h = Math.max(window.innerHeight, 700);
      const u = Math.min((window.innerWidth - 80) / STAGE_W, h / STAGE_H);
      setS({ u, h: Math.max(700, Math.min(h, STAGE_H * u)) });
    };
    f();
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);
  return s;
};

const Wordmark = () => (
  <motion.div
    initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ delay: D + 0.15, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    className="-ml-[0.025em] font-semibold tracking-[-0.06em] text-primary"
  >
    <FitText>{profile.wordmark}</FitText>
  </motion.div>
);

// Scroll parallax measured from the reference: the avatar scrolls at 60% of page speed
// (translateY = 40% of the scroll distance) while the name scrolls at full speed, so the name
// slides up behind the avatar. `u` is the stage scale, so the on-screen shift stays 0.4 * scroll.
//
// Where supported, the browser runs it (CSS scroll-driven animation, see .avatar-parallax in
// index.css): it is compositor-driven and locked to the page scroll, so it never jitters.
// Elsewhere we fall back to a spring-smoothed JS value.
const PARALLAX = 0.4;
const nativeScrollTimeline = typeof CSS !== "undefined" && CSS.supports("animation-timeline", "scroll()");

const Photo = ({ className, u = 1 }: { className: string; u?: number }) => {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const scale = useMotionValue(u);
  useEffect(() => scale.set(u), [u, scale]);
  const raw = useTransform([scrollY, scale], ([s, k]: number[]) => (s * PARALLAX) / k);
  const smooth = useSpring(raw, { stiffness: 160, damping: 28, mass: 0.35 });
  const y = reduce || nativeScrollTimeline ? 0 : smooth;

  return (
    <motion.div
      style={{ y, ["--u" as string]: u }}
      className={`${className} ${nativeScrollTimeline ? "avatar-parallax" : ""}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 70, scale: 1.04 }} animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: D + 0.2, duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        className="h-full"
      >
        <img
          src="/me.webp" alt="Akshob coding on a laptop" width={1275} height={1234}
          className="ml-auto h-full w-auto max-w-none drop-shadow-[0_0_28px_rgba(246,68,14,0.16)]"
        />
      </motion.div>
    </motion.div>
  );
};

const HeroSection = () => {
  const { u, h } = useStage();
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col overflow-hidden pb-32 md:ml-20 md:block md:h-[var(--hh)] md:min-h-0 md:pb-0"
      style={{ ["--hh" as string]: `${h}px` }}
    >
      <div className="relative z-30 px-4 -mb-4 pt-[84px] md:static md:mb-0 md:px-0 md:pt-0">
        <motion.p
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D, duration: 0.7 }}
          className="hidden text-base font-medium md:absolute md:left-10 md:top-10 md:block"
        >
          {profile.role}
        </motion.p>

        <motion.a
          href="#about"
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + 0.05, duration: 0.7 }}
          className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-sm font-medium transition-colors hover:border-foreground/40 md:absolute md:left-10 md:top-[72px] md:z-30 md:mb-0"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
          </span>
          Open to roles &amp; projects
        </motion.a>

        <h1 className="text-[24px] font-semibold leading-[1.05] md:text-4xl tracking-[-0.03em] md:absolute md:left-10 md:top-[121px] md:max-w-[460px]">
          <SplitWords onMount delay={D + 0.1} segments={[{ text: "I break, learn, build and market" }, { text: "technology that matters.", muted: true }]} />
        </h1>

        {/* mobile: stacked wordmark */}
        <div className="mt-6 overflow-hidden md:hidden"><Wordmark /></div>

        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + 0.5, duration: 0.8 }}
          className="mt-6 max-w-[400px] md:absolute md:left-10 md:top-[594px] md:z-30 md:mt-0"
        >
          <p className="text-[17px] font-bold leading-[1.3] md:text-base md:leading-[1.35]">
            <span className="block md:inline">Most people build or sell.</span>{" "}
            <span className="block md:inline">I do both.</span>
          </p>
          <p className="mt-3 text-[14px] font-medium leading-[1.55] text-foreground/80 md:mt-2 md:text-base md:leading-[1.35] md:text-foreground">
            <span className="block md:inline">I started out finding what was broken in software.</span>{" "}
            <span className="mt-2 block md:mt-0">Now I build AI products and take them to market, from the first line of code to the first paying customer.</span>
          </p>
          <a href="#work" className="mt-5 inline-block text-base font-semibold tracking-[0.02em] text-primary underline-offset-4 hover:underline">
            See my work
          </a>
        </motion.div>
      </div>

      {/* mobile: photo below the text */}
      <Photo className="relative z-20 mx-auto mt-auto h-[min(88vw,44svh)] w-fit shrink-0 md:hidden" />

      {/* desktop stage: wordmark behind, photo in front */}
      <div
        className="absolute bottom-0 left-0 hidden md:block"
        style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${u})`, transformOrigin: "bottom left" }}
      >
        <div className="absolute left-10 top-[268px] z-10 w-[1145px] overflow-hidden"><Wordmark /></div>
        <Photo u={u} className="absolute bottom-0 right-[-125px] z-20 h-[990px]" />
      </div>
    </section>
  );
};

export default HeroSection;
