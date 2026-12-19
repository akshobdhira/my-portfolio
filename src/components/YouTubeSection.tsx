import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useEffect, useState } from "react";
import SplitWords from "./SplitWords";
import { profile } from "@/data/site";

type Video = { id: string; title: string; description: string; thumbnail: string; duration: string; views: string; date: string; tags: string[] };
type Stats = { title: string; videos: string; subscribers: string; views: string; url: string };

const KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
const CHANNEL = import.meta.env.VITE_YOUTUBE_CHANNEL_ID;
const api = (path: string) => `https://www.googleapis.com/youtube/v3/${path}&key=${KEY}`;

const compact = (n: string | number) => {
  const v = +n;
  return v >= 1e6 ? `${(v / 1e6).toFixed(1)}M` : v >= 1e3 ? `${(v / 1e3).toFixed(1)}k` : `${v}`;
};
// ISO 8601 duration -> seconds and -> "m:ss"
const seconds = (d: string) => {
  const m = d.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  return m ? +(m[1] || 0) * 3600 + +(m[2] || 0) * 60 + +(m[3] || 0) : 0;
};
const clock = (s: number) => {
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${sec}` : `${m}:${sec}`;
};

const YouTubeSection = () => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(KEY && CHANNEL ? "loading" : "error");

  useEffect(() => {
    if (!KEY || !CHANNEL) return;
    (async () => {
      try {
        const channel = await (await fetch(api(`channels?part=statistics,snippet&id=${CHANNEL}`))).json();
        const c = channel.items?.[0];
        if (c) setStats({
          title: c.snippet.title, videos: c.statistics.videoCount, subscribers: c.statistics.subscriberCount,
          views: c.statistics.viewCount, url: `https://youtube.com/channel/${CHANNEL}`,
        });

        // Long-form uploads only. YouTube keeps an automatic "long-form" playlist per channel (UULF + the
        // channel id without "UC"), which already leaves Shorts out. Costs 1 quota unit, search costs 100.
        // Fallback: the plain uploads playlist (UU...), keeping only videos over 3 min (Shorts can run up to 3 min).
        const fetchItems = async (playlist: string, max: number) => {
          const r = await (await fetch(api(`playlistItems?part=contentDetails&playlistId=${playlist}&maxResults=${max}`))).json();
          return (r.items ?? []).map((i: any) => i.contentDetails.videoId as string);
        };
        const tail = CHANNEL.slice(2);
        let ids = await fetchItems(`UULF${tail}`, 3).catch(() => [] as string[]);
        let minSecs = 0;
        if (!ids.length) { ids = await fetchItems(`UU${tail}`, 30).catch(() => [] as string[]); minSecs = 180; }
        const details = await (await fetch(api(`videos?part=snippet,contentDetails,statistics&id=${ids.join(",")}`))).json();
        const byId = new Map<string, any>((details.items ?? []).map((d: any) => [d.id, d]));

        const out: Video[] = [];
        for (const id of ids) {
          const d = byId.get(id);
          const secs = d ? seconds(d.contentDetails.duration) : 0;
          if (!d || secs <= minSecs) continue;
          out.push({
            id: d.id, title: d.snippet.title, description: d.snippet.description, duration: clock(secs),
            thumbnail: d.snippet.thumbnails.maxres?.url ?? d.snippet.thumbnails.high.url,
            views: compact(d.statistics.viewCount),
            date: new Date(d.snippet.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
            tags: (d.snippet.tags ?? []).slice(0, 3),
          });
          if (out.length === 3) break;
        }
        setVideos(out);
        setStatus("ready");
      } catch (e) {
        console.error("YouTube fetch failed", e);
        setStatus("error");
      }
    })();
  }, []);

  const channelUrl = stats?.url ?? (CHANNEL ? `https://youtube.com/channel/${CHANNEL}` : profile.socials.find((s) => s.name === "YouTube")!.url);

  return (
    <section id="youtube" className="wrap pt-24 md:pt-44">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex items-baseline gap-4">
          <h2 className="text-[28px] font-semibold leading-none tracking-[-0.03em] md:text-[44px] md:leading-[48.4px]">
            <SplitWords segments={[{ text: "YouTube" }, { text: "videos.", muted: true }]} />
          </h2>
          <a href={channelUrl} target="_blank" rel="noopener noreferrer" className="text-base font-semibold tracking-[0.02em] text-primary underline-offset-4 hover:underline">See all</a>
        </div>
        <p className="mt-6 max-w-[640px] text-lg font-medium leading-[1.35] text-muted-foreground md:text-2xl md:leading-[1.15] md:tracking-[-0.01em]">
          Hands-on tech content in cybersecurity, AI, data science and emerging tech: breaking down tools, building projects and showing how it really works.
        </p>

        {status === "loading" && (
          <div className="mt-12 grid gap-x-5 gap-y-10 md:grid-cols-3">
            {[0, 1, 2].map((i) => <div key={i} className="aspect-video animate-pulse bg-foreground/[0.06]" />)}
          </div>
        )}

        {status === "error" && (
          <p className="mt-12 text-base font-medium text-muted-foreground">
            The latest videos couldn't load right now. Watch them on the <a href={channelUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline-offset-4 hover:underline">channel</a> instead.
          </p>
        )}

        {status === "ready" && (
          <>
            <div className="mt-12 grid gap-x-5 gap-y-14 md:grid-cols-3">
              {videos.map((v, i) => (
                <motion.a
                  key={v.id} href={`https://youtube.com/watch?v=${v.id}`} target="_blank" rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="group block"
                >
                  <div className="relative aspect-video overflow-hidden bg-foreground/[0.06]">
                    <img src={v.thumbnail} alt={v.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute bottom-3 right-3 bg-background px-2 py-0.5 text-sm font-semibold tracking-[0.02em]">{v.duration}</span>
                    <span className="absolute inset-0 grid place-items-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="grid h-16 w-16 place-items-center rounded-full bg-primary text-background">
                        <Play className="ml-1 h-6 w-6 fill-current" />
                      </span>
                    </span>
                  </div>
                  <div className="px-3 pt-6">
                    <h3 className="line-clamp-2 text-base font-semibold tracking-[0.02em] transition-colors group-hover:text-primary">{v.title}</h3>
                    <p className="mt-1 line-clamp-3 text-base font-medium leading-[1.35] text-muted-foreground">{v.description}</p>
                    <p className="mt-4 text-sm font-semibold tracking-[0.02em] text-muted-foreground">{v.views} views · {v.date}</p>
                    {v.tags.length > 0 && (
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {v.tags.map((t) => <li key={t} className="rounded bg-primary/15 px-2.5 py-0.5 text-sm font-medium text-primary">{t}</li>)}
                      </ul>
                    )}
                    <span className="mt-4 inline-block text-base font-semibold tracking-[0.02em] text-primary group-hover:underline underline-offset-4">Watch video</span>
                  </div>
                </motion.a>
              ))}
            </div>

            {stats && (
              <div className="mt-20">
                <p className="mb-4 text-base font-semibold tracking-[0.02em] text-muted-foreground">{stats.title} statistics</p>
                <div className="grid grid-cols-3 border-l border-t border-border md:max-w-[609px]">
                  {[["Videos", compact(stats.videos)], ["Subscribers", compact(stats.subscribers)], ["Total views", compact(stats.views)]].map(([label, n]) => (
                    <div key={label} className="border-b border-r border-border px-4 py-6">
                      <p className="text-[28px] font-semibold leading-none tracking-[-0.03em] md:text-[44px]">{n}</p>
                      <p className="mt-2 text-base font-medium text-muted-foreground">{label}</p>
                    </div>
                  ))}
                </div>
                <a href={stats.url} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block rounded-full border border-primary px-7 py-3.5 text-base font-medium text-primary transition-colors hover:bg-primary hover:text-background">
                  Subscribe to channel
                </a>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default YouTubeSection;
