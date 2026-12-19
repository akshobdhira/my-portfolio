import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import SplitWords from "./SplitWords";

type Article = { title: string; link: string; pubDate: string; categories: string[]; thumbnail?: string; content?: string };

// Medium puts the cover in the post body, not in `thumbnail`
const cover = (a: Article) => a.thumbnail || a.content?.match(/<img[^>]+src="([^"]+)"/)?.[1];

const MEDIUM = "https://medium.com/@akshobdhira";

const LinkedInArticles = () => {
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent("https://medium.com/feed/@akshobdhira")}`)
      .then((r) => r.json())
      .then((d) => d.status === "ok" && setArticles(d.items.slice(0, 3)))
      .catch((e) => console.error("Medium fetch failed", e));
  }, []);

  if (!articles.length) return null;

  return (
    <section id="articles" className="wrap pt-24 md:pt-44">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex items-baseline gap-4">
          <h2 className="text-[28px] font-semibold leading-none tracking-[-0.03em] md:text-[44px] md:leading-[48.4px]">
            <SplitWords segments={[{ text: "Articles," }, { text: "notes & insight", muted: true }]} />
          </h2>
          <a href={MEDIUM} target="_blank" rel="noopener noreferrer" className="text-base font-semibold tracking-[0.02em] text-primary hover:underline underline-offset-4">See all</a>
        </div>
        <div className="mt-10 md:mt-10">
          {articles.map((a, i) => (
            <motion.a
              key={a.link} href={a.link} target="_blank" rel="noopener noreferrer"
              initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group flex items-center gap-5 pb-5"
            >
              <span className="block h-[110px] w-[110px] shrink-0 overflow-hidden bg-foreground/[0.06] md:h-[183px] md:w-[183px]">
                {cover(a) && <img src={cover(a)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />}
              </span>
              <span className="block max-w-[368px]">
                <span className="block text-base font-semibold tracking-[0.02em] text-muted-foreground">{a.categories[0] ?? "Article"}</span>
                <span className="mt-0.5 block text-base font-semibold leading-[1.35] tracking-[0.02em] transition-colors group-hover:text-primary">{a.title}</span>
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LinkedInArticles;
