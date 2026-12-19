import { motion } from "framer-motion";
import { Boxes, ChartColumn, Megaphone, ShieldCheck, Workflow } from "lucide-react";
import { skills } from "@/data/site";

const icons = { growth: Megaphone, systems: Workflow, product: Boxes, insight: ChartColumn, security: ShieldCheck };

const SkillsSection = () => (
  <section id="skills" className="wrap pt-24 md:pt-40">
    <div className="mx-auto max-w-[1200px]">
      {skills.map((s, i) => {
        const Icon = icons[s.icon as keyof typeof icons];
        return (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="group relative"
          >
            <div className="grid gap-4 border-b border-border py-10 transition-colors group-hover:border-foreground/40 md:w-[793px] md:grid-cols-[387px_1fr] md:gap-5 md:py-[40px] md:pr-0">
              <div>
                <h3 className="text-2xl font-medium tracking-[-0.01em]">{s.title}</h3>
                <p className="mt-3.5 max-w-[387px] text-base font-medium leading-[1.35] text-muted-foreground">{s.blurb}</p>
              </div>
            </div>
            <Icon
              strokeWidth={1.25}
              className="absolute right-0 top-10 h-8 w-8 text-muted-foreground transition-all duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:text-foreground md:left-[992px] md:right-auto"
            />
          </motion.div>
        );
      })}
    </div>
  </section>
);

export default SkillsSection;
