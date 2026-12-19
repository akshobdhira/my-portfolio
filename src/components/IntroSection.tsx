import SplitWords from "./SplitWords";

const IntroSection = () => (
  <section className="wrap pt-24 md:pt-44">
    <div className="mx-auto max-w-[1200px]">
      <h2 className="max-w-[840px] text-[28px] font-semibold leading-[1.1] tracking-[-0.03em] md:text-[44px] md:leading-[48.4px]">
        <SplitWords
          segments={[
            { text: "I work with founders and teams to translate", muted: true },
            { text: "bottlenecks" },
            { text: "into", muted: true },
            { text: "clear paths" },
            { text: "forward that bring", muted: true },
            { text: "measurable growth, efficiency," },
            { text: "and", muted: true },
            { text: "returns" },
            { text: "to the", muted: true },
            { text: "businesses" },
            { text: "they're building.", muted: true },
          ]}
        />
      </h2>
    </div>
  </section>
);

export default IntroSection;
