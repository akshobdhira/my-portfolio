import { motion } from "framer-motion";
import FitText from "./FitText";
import { menu, profile } from "@/data/site";

// Pixel-fade corner from the reference footer: a staircase of squares fading out.
const PX = 15;
const pixels: { x: number; y: number; o: number }[] = [];
for (let y = 0; y < 7; y++) for (let x = 0; x < 11; x++) {
  const o = 1 - (x + y * 1.6) / 11;
  if (o > 0.08) pixels.push({ x, y, o: +(o * (0.55 + ((x * 7 + y * 13) % 5) / 10)).toFixed(2) });
}

const ContactSection = () => (
  <section id="contact" className="relative mt-24 overflow-hidden bg-primary text-background md:mt-44 md:pl-20">
    <div className="pointer-events-none absolute left-0 top-0 origin-top-left scale-[0.8] md:scale-100" aria-hidden>
      {pixels.map((p, i) => (
        <motion.span
          key={i}
          className="absolute bg-background"
          style={{ left: p.x * PX, top: p.y * PX, width: PX, height: PX }}
          initial={{ opacity: 0 }} whileInView={{ opacity: p.o }} viewport={{ once: true }} transition={{ delay: 0.05 * (p.x + p.y), duration: 0.5 }}
        />
      ))}
    </div>

    <div className="px-4 pb-10 pt-28 md:pl-10 md:pr-[120px] md:pb-[48px] md:pt-[200px]">
      <div className="mx-auto max-w-[1200px]">
        <p className="text-base font-medium">{profile.role}</p>

        <a href={`mailto:${profile.email}`} className="mt-24 block font-semibold tracking-[-0.04em] hover:opacity-80 md:mt-[100px]">
          <FitText max={80}>{profile.email}</FitText>
        </a>

        <div className="mt-20 flex flex-col justify-between gap-10 md:mt-[96px] md:flex-row md:items-end">
          <div className="flex gap-16 text-base font-medium">
            <ul className="space-y-[9px]">
              {menu.filter((m) => m.href !== "#contact").map((m) => <li key={m.href}><a href={m.href} className="hover:opacity-70">{m.label}</a></li>)}
            </ul>
            <ul className="space-y-[9px]">
              {profile.socials.map((s) => <li key={s.name}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:opacity-70">{s.name}</a></li>)}
            </ul>
          </div>
          <p className="text-base font-medium">Designed &amp; built by {profile.name}, all rights reserved.</p>
        </div>
      </div>
    </div>
  </section>
);

export default ContactSection;
