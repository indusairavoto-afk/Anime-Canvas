import { motion } from "framer-motion";
import { Link } from "wouter";
import { Play, Star, Clock, ChevronRight, TrendingUp } from "lucide-react";
import { useState } from "react";
import {
  useGetFeatured,
  useGetTrending,
  useGetNewReleases,
} from "@workspace/api-client-react";
import { AnimeCard, AnimeCardSkeleton } from "@/components/anime-card";

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
const fadeUp = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

type TrendingPeriod = "DAY" | "WEEK" | "MONTH";

export default function Home() {
  const [period, setPeriod] = useState<TrendingPeriod>("DAY");
  const { data: featured, isLoading: featuredLoading } = useGetFeatured();
  const { data: trending, isLoading: trendingLoading } = useGetTrending();
  const { data: newReleases, isLoading: newLoading } = useGetNewReleases();

  return (
    <div className="flex min-h-screen">
      {/* MAIN CONTENT */}
      <div className="flex-1 min-w-0 overflow-hidden">

        {/* HERO */}
        {featuredLoading ? (
          <div className="h-[55vh] bg-zinc-950 animate-pulse" />
        ) : featured?.anime ? (
          <section className="relative h-[55vh] overflow-hidden" data-testid="section-featured">
            <img
              src={featured.anime.bannerImage}
              alt={featured.anime.title}
              className="absolute inset-0 w-full h-full object-cover"
              style={{ filter: "grayscale(100%) brightness(0.25) contrast(1.2)" }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />

            <div className="relative h-full flex items-end pb-12 px-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-xl"
              >
                <div className="flex gap-2 mb-4">
                  <span className="text-[9px] font-mono uppercase tracking-[0.3em] text-white/50 border border-white/10 px-3 py-1">Spotlight</span>
                  {featured.anime.isTrending && (
                    <span className="text-[9px] font-mono uppercase tracking-[0.3em] bg-white text-black px-3 py-1">Trending</span>
                  )}
                </div>
                <h1 className="font-serif text-4xl sm:text-6xl leading-[0.95] text-white mb-2">{featured.anime.title}</h1>
                {featured.anime.japaneseTitle && (
                  <p className="text-white/30 font-mono text-xs tracking-widest uppercase mb-4">{featured.anime.japaneseTitle}</p>
                )}
                <div className="flex items-center gap-4 text-xs font-mono text-white/40 uppercase tracking-widest mb-4">
                  <span className="flex items-center gap-1"><Star className="w-3 h-3" />{featured.anime.rating.toFixed(1)}</span>
                  <span>{featured.anime.releaseYear}</span>
                  <span>{featured.anime.studio}</span>
                </div>
                <p className="text-white/60 text-sm leading-relaxed mb-6 line-clamp-2">{featured.anime.description}</p>
                <div className="flex gap-3">
                  {featured.latestEpisode && (
                    <Link href={`/watch/${featured.latestEpisode.id}`}>
                      <button className="flex items-center gap-2 bg-white text-black px-6 py-2.5 text-xs font-bold uppercase tracking-widest hover:bg-white/90 transition-colors" data-testid="btn-watch-featured">
                        <Play className="w-3.5 h-3.5 fill-black" /> Watch Now
                      </button>
                    </Link>
                  )}
                  <Link href={`/anime/${featured.anime.id}`}>
                    <button className="flex items-center gap-2 border border-white/20 text-white px-6 py-2.5 text-xs font-medium uppercase tracking-widest hover:bg-white/5 transition-colors">
                      Details
                    </button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </section>
        ) : null}

        {/* LATEST EPISODES */}
        <section className="px-6 py-8">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-white/30" />
              <h2 className="font-serif text-2xl text-white">Latest Episodes</h2>
            </div>
            <div className="flex gap-2 text-xs font-mono uppercase tracking-widest text-white/40">
              <button className="px-3 py-1 bg-white text-black text-[10px]">All</button>
              <button className="px-3 py-1 hover:text-white transition-colors text-[10px]">Sub</button>
              <button className="px-3 py-1 hover:text-white transition-colors text-[10px]">Dub</button>
            </div>
          </div>
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3"
          >
            {newLoading
              ? Array.from({ length: 10 }).map((_, i) => <AnimeCardSkeleton key={i} />)
              : newReleases?.slice(0, 10).map((ep) => (
                  <motion.div key={ep.id} variants={fadeUp}>
                    <Link href={`/watch/${ep.id}`}>
                      <div className="group cursor-pointer border border-white/5 hover:border-white/20 transition-all overflow-hidden" data-testid={`ep-card-${ep.id}`}>
                        <div className="relative aspect-video overflow-hidden">
                          <img src={ep.thumbnailUrl} alt={ep.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105" />
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                            <Play className="w-6 h-6 text-white fill-white" />
                          </div>
                          <div className="absolute bottom-1 right-1">
                            <span className="text-[8px] font-mono bg-black/80 text-white/60 px-1.5 py-0.5 uppercase">{ep.type}</span>
                          </div>
                          <div className="absolute top-1 left-1 flex gap-1">
                            {ep.rating && (
                              <span className="flex items-center gap-0.5 text-[8px] font-mono bg-black/80 text-white/70 px-1.5 py-0.5">
                                <Star className="w-2 h-2" />{ep.rating.toFixed(1)}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="p-2.5">
                          <p className="text-[9px] font-mono text-white/30 uppercase tracking-widest truncate mb-0.5">{ep.animeTitle}</p>
                          <p className="text-white text-xs font-medium line-clamp-2 leading-snug">{ep.title}</p>
                          <p className="text-white/30 text-[9px] font-mono mt-1">EP {ep.episodeNumber}</p>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
          </motion.div>
        </section>

        {/* TRENDING GRID (non-sidebar) */}
        <section className="px-6 pb-10 border-t border-white/5 pt-8">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-4 h-4 text-white/30" />
              <h2 className="font-serif text-2xl text-white">All Series</h2>
            </div>
            <Link href="/browse">
              <span className="flex items-center gap-1 text-[10px] font-mono uppercase tracking-widest text-white/30 hover:text-white transition-colors">
                Browse all <ChevronRight className="w-3 h-3" />
              </span>
            </Link>
          </div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3"
          >
            {trendingLoading
              ? Array.from({ length: 12 }).map((_, i) => <AnimeCardSkeleton key={i} />)
              : trending?.map((anime) => (
                  <motion.div key={anime.id} variants={fadeUp}>
                    <AnimeCard anime={anime} />
                  </motion.div>
                ))}
          </motion.div>
        </section>
      </div>

      {/* RIGHT SIDEBAR — Top Trending */}
      <aside className="hidden xl:flex flex-col w-64 flex-shrink-0 border-l border-white/5 bg-zinc-950/50">
        <div className="p-5 border-b border-white/5 flex items-center justify-between">
          <h3 className="font-serif text-lg text-white">Top Trending</h3>
          <div className="flex gap-1">
            {(["DAY", "WEEK", "MONTH"] as TrendingPeriod[]).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`text-[9px] font-mono uppercase tracking-widest px-2 py-1 transition-colors ${period === p ? "bg-white text-black" : "text-white/30 hover:text-white"}`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          {trendingLoading
            ? Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="h-16 bg-white/[0.03] animate-pulse border border-white/5" />
              ))
            : trending?.map((anime, i) => (
                <Link key={anime.id} href={`/anime/${anime.id}`}>
                  <motion.div
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="group flex items-center gap-3 p-2.5 hover:bg-white/[0.04] transition-colors cursor-pointer border border-transparent hover:border-white/10"
                  >
                    <span className="text-white/15 font-serif text-2xl w-7 flex-shrink-0 text-right leading-none">{i + 1}</span>
                    <img src={anime.coverImage} alt={anime.title} className="w-9 h-12 object-cover grayscale group-hover:grayscale-0 transition-all duration-500 flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-white text-xs font-medium line-clamp-2 leading-snug group-hover:text-white transition-colors">{anime.title}</p>
                      <div className="flex items-center gap-1.5 mt-1 text-[9px] font-mono text-white/30">
                        <Star className="w-2.5 h-2.5" />{anime.rating.toFixed(1)}
                        <span className="border border-white/10 px-1">{anime.type.toUpperCase()}</span>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
        </div>
      </aside>
    </div>
  );
}
