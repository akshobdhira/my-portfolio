import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import SplitWords from "./SplitWords";
import { experience, profile } from "@/data/site";

const AboutSection = () => {
  const [open, setOpen] = useState(0);
  return (
    <section id="about" className="wrap pt-24 md:pt-44">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="max-w-[640px] text-[28px] font-semibold leading-[1.1] tracking-[-0.03em] md:max-w-[600px] md:text-[44px] md:leading-[48.4px]">
          <SplitWords segments={[{ text: "I'm open to roles and projects." }, { text: "I build products and grow businesses.", muted: true }]} />
        </h2>

        <div className="mt-14 md:mt-[40px]">
          {experience.map((e, i) => {
            const hasBody = !!e.body;
            const isOpen = hasBody && open === i;
            return (
              <div key={e.role} className="relative">
                <div className={`border-b transition-colors md:w-[793px] ${isOpen ? "border-foreground/50" : "border-border"}`}>
                  <button disabled={!hasBody} onClick={() => setOpen(isOpen ? -1 : i)} className={`grid w-full grid-cols-[1fr_auto] items-center gap-4 py-5 text-left md:grid-cols-[407px_1fr] md:py-[22px] ${hasBody ? "" : "cursor-default"}`}>
                    <span>
                      <span className="block text-[21px] font-semibold leading-[1.1] tracking-[0.01em]">{e.role}</span>
                      <span className="block text-[21px] font-semibold leading-[1.1] tracking-[0.01em] text-muted-foreground">{e.org}</span>
                    </span>
                    <span className="hidden text-base font-semibold tracking-[0.02em] text-muted-foreground md:block">{e.when}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden"
                      >
                        <p className="max-w-[530px] pb-6 text-base font-medium leading-[1.35] text-muted-foreground">{e.body}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                {hasBody && <button
                  aria-label={isOpen ? "Collapse" : "Expand"} onClick={() => setOpen(isOpen ? -1 : i)}
                  className="absolute right-0 top-[22px] md:left-[1000px] md:right-auto"
                >
                  <Plus className={`h-6 w-6 text-primary transition-transform duration-500 ${isOpen ? "rotate-45" : ""}`} strokeWidth={1.75} />
                </button>}
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col gap-1 md:mt-[24px]">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="w-fit text-base font-semibold tracking-[0.02em] text-primary hover:underline underline-offset-4">Connect on Linkedin</a>
          <a href={profile.startup} target="_blank" rel="noopener noreferrer" className="w-fit text-base font-semibold tracking-[0.02em] text-muted-foreground hover:text-foreground">About my startup</a>
          <a href={profile.resume} download className="w-fit text-base font-semibold tracking-[0.02em] text-muted-foreground hover:text-foreground">Download my resume</a>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
