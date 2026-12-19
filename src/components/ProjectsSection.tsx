import { motion } from "framer-motion";
import Parallax from "./Parallax";
import SplitWords from "./SplitWords";
import { profile, projects, type Project } from "@/data/site";

const Card = ({ p }: { p: Project }) => {
  const body = (
    <>
      <Parallax
        src={p.image} alt={p.title} still className="aspect-[4/3]"
        imgClassName="object-cover"
      />
      <div className="px-3 pb-12 pt-6">
        <h3 className="text-base font-semibold tracking-[0.02em]">{p.title}</h3>
        <p className="mt-0.5 max-w-[360px] text-base font-medium leading-[1.35] text-muted-foreground">{p.description}</p>
      </div>
    </>
  );
  return (
    <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
      {p.href ? <a href={p.href} target="_blank" rel="noopener noreferrer" className="group block">{body}</a> : <div className="group">{body}</div>}
    </motion.div>
  );
};

const ProjectsSection = () => (
  <section id="work" className="wrap pt-24 md:pt-[167px]">
    <div className="mx-auto max-w-[1200px]">
      <div className="flex items-baseline gap-4">
        <h2 className="text-[34px] font-semibold leading-none tracking-[-0.03em] md:text-[44px] md:leading-[48.4px]">
          <SplitWords segments={[{ text: "Recent work." }]} />
        </h2>
        <a href={profile.socials[0].url} target="_blank" rel="noopener noreferrer" className="text-base font-semibold tracking-[0.02em] text-primary hover:underline underline-offset-4">See all</a>
      </div>
      <p className="mt-2 text-base font-semibold tracking-[0.02em] text-muted-foreground">(2024 — 2026)</p>
      <div className="mt-10 grid gap-x-5 md:mt-[40px] md:grid-cols-2">
        {projects.map((p) => <Card key={p.title} p={p} />)}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
