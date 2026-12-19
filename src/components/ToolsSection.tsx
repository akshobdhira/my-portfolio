import { Marquee } from "@/components/ui/marquee";
import SplitWords from "./SplitWords";
import { buildTools, growTools } from "@/data/site";

// One scrolling row: names separated by an orange dot. Reduced motion shows them as static wrapped lines.
const Row = ({ items, reverse, duration }: { items: string[]; reverse?: boolean; duration: string }) => (
  <Marquee
    reverse={reverse}
    pauseOnHover
    className={`p-0 [--gap:1.75rem] md:[--gap:2.25rem] ${duration} motion-reduce:flex-wrap`}
  >
    {items.map((t) => (
      <span key={t} className="flex items-center gap-[var(--gap)] whitespace-nowrap text-[17px] font-semibold tracking-[-0.02em] md:text-[22px] motion-reduce:whitespace-normal">
        {t}
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
      </span>
    ))}
  </Marquee>
);

const ToolsSection = () => (
  <section className="wrap pt-24 md:pt-[82px]">
    <div className="mx-auto grid max-w-[1200px] grid-cols-[minmax(0,1fr)] gap-10 md:grid-cols-[1fr_609px]">
      <h2 className="max-w-[400px] text-2xl leading-[1.1] tracking-[-0.01em]">
        <SplitWords
          segments={[
            { text: "I work across the stack that builds and grows a business," },
            { text: "from code and AI to ads and analytics.", muted: true },
          ]}
        />
      </h2>
      <div className="border-y border-border py-8 md:py-10">
        <ul className="sr-only">
          {[...buildTools, ...growTools].map((t) => <li key={t}>{t}</li>)}
        </ul>
        <div aria-hidden="true" className="flex flex-col gap-5 [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)] motion-reduce:[mask-image:none] md:gap-6">
          <Row items={buildTools} duration="[--duration:45s]" />
          <Row items={growTools} reverse duration="[--duration:55s]" />
        </div>
      </div>
    </div>
  </section>
);

export default ToolsSection;
