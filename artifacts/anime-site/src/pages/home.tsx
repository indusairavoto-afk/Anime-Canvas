import { motion } from "framer-motion";
import { Link } from "wouter";
import { Play, TrendingUp, Star, Clock, Users, Tv, ChevronRight } from "lucide-react";
import {
  useGetFeatured,
  useGetTrending,
  useGetNewReleases,
  useGetGenres,
  useGetSiteStats,
} from "@workspace/api-client-react";
import { AnimeCard, AnimeCardSkeleton } from "@/components/anime-card";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Home() {
  const { data: featured, isLoading: featuredLoading } = useGetFeatured();
  const { data: trending, isLoading: trendingLoading } = useGetTrending();
  const { data: newReleases, isLoading: newLoading } = useGetNewReleases();
  const { data: genres } = useGetGenres();
  const { data: stats } = useGetSiteStats();

  return (
    <div className="bg-black text-white min-h-screen">
      {/* HERO — Featured Spotlight */}
      {featuredLoading ? (
        <div className="h-[90vh] bg-zinc-950 animate-pulse" />
      ) : featured?.anime ? (
        <section className="relative h-[90vh] overflow-hidden" data-testid="section-featured">
          <div className="absolute inset-0">
            <img
              src={featured.anime.bannerImage}
              alt={featured.anime.title}
              className="w-full h-full object-cover grayscale opacity-40 scale-105"
              style={{ filter: "grayscale(100%) contrast(1.2) brightness(0.4)" }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20" />
          </div>

          <div className="relative h-full flex items-end pb-24 px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-white/50 border border-white/10 px-3 py-1">Spotlight</span>
                {featured.anime.isTrending && (
                  <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-white bg-white/10 px-3 py-1">Trending</span>
                )}
              </div>
              <h1 className="font-serif text-5xl sm:text-7xl leading-[0.95] tracking-tight text-white mb-3">
                {featured.anime.title}
              </h1>
              {featured.anime.japaneseTitle && (
                <p className="text-white/40 font-mono text-sm tracking-widest uppercase mb-6">{featured.anime.japaneseTitle}</p>
              )}
              <p className="text-white/70 text-base leading-relaxed mb-8 max-w-lg line-clamp-3">
                {featured.anime.description}
              </p>
              <div className="flex items-center gap-6 mb-8 text-sm font-mono text-white/50 uppercase tracking-widest">
                <span className="flex items-center gap-2"><Star className="w-3.5 h-3.5" />{featured.anime.rating.toFixed(1)}</span>
                <span>{featured.anime.releaseYear}</span>
                <span>{featured.anime.studio}</span>
                <span>{featured.anime.type}</span>
              </div>
              <div className="flex items-center gap-4">
                {featured.latestEpisode && (
                  <Link href={`/watch/${featured.latestEpisode.id}`}>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center gap-3 bg-white text-black px-8 py-3.5 font-bold text-sm uppercase tracking-widest hover:bg-white/90 transition-colors"
                      data-testid="button-watch-featured"
                    >
                      <Play className="w-4 h-4 fill-black" />
                      Watch Now
                    </motion.button>
                  </Link>
                )}
                <Link href={`/anime/${featured.anime.id}`}>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center gap-3 border border-white/20 text-white px-8 py-3.5 font-medium text-sm uppercase tracking-widest hover:bg-white/5 transition-colors"
                    data-testid="button-details-featured"
                  >
                    Details
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      ) : null}

      {/* SITE STATS */}
      {stats && (
        <section className="border-y border-white/5 py-8 bg-zinc-950/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6"
            >
              {[
                { icon: Tv, label: "Anime Series", value: stats.totalAnime.toLocaleString() },
                { icon: Play, label: "Episodes", value: stats.totalEpisodes.toLocaleString() },
                { icon: Users, label: "Community Posts", value: stats.totalCommunityPosts.toLocaleString() },
                { icon: Clock, label: "Comments", value: stats.totalComments.toLocaleString() },
              ].map(({ icon: Icon, label, value }) => (
                <motion.div key={label} variants={fadeUp} className="text-center py-4">
                  <Icon className="w-4 h-4 mx-auto mb-2 text-white/30" />
                  <div className="text-2xl font-serif text-white mb-1">{value}</div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40">{label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* TRENDING */}
      <section className="py-20 px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto" data-testid="section-trending">
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-4">
            <TrendingUp className="w-5 h-5 text-white/40" />
            <h2 className="font-serif text-3xl text-white">Trending</h2>
          </div>
          <Link href="/browse">
            <span className="flex items-center gap-1 text-[11px] font-mono uppercase tracking-widest text-white/40 hover:text-white transition-colors">
              See all <ChevronRight className="w-3 h-3" />
            </span>
          </Link>
        </div>
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3"
        >
          {trendingLoading
            ? Array.from({ length: 6 }).map((_, i) => <AnimeCardSkeleton key={i} />)
            : trending?.slice(0, 6).map((anime) => (
                <motion.div key={anime.id} variants={fadeUp}>
                  <AnimeCard anime={anime} />
                </motion.div>
              ))}
        </motion.div>
      </section>

      {/* NEW RELEASES */}
      <section className="py-20 px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto border-t border-white/5" data-testid="section-new-releases">
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-4">
            <Clock className="w-5 h-5 text-white/40" />
            <h2 className="font-serif text-3xl text-white">New Releases</h2>
          </div>
        </div>
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {newLoading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-24 bg-white/[0.03] animate-pulse border border-white/5" />
              ))
            : newReleases?.slice(0, 8).map((ep, i) => (
                <motion.div key={ep.id} variants={fadeUp}>
                  <Link href={`/watch/${ep.id}`}>
                    <div
                      className="group flex gap-3 border border-white/5 p-3 hover:border-white/20 hover:bg-white/[0.03] transition-all cursor-pointer"
                      data-testid={`card-episode-${ep.id}`}
                    >
                      <div className="relative flex-shrink-0 w-24 h-16 overflow-hidden">
                        <img src={ep.thumbnailUrl} alt={ep.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Play className="w-5 h-5 text-white fill-white" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest mb-1 truncate">{ep.animeTitle}</p>
                        <p className="text-white text-sm font-medium line-clamp-1">{ep.title}</p>
                        <p className="text-white/40 text-[10px] font-mono mt-1">EP {ep.episodeNumber} · {ep.type.toUpperCase()}</p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
        </motion.div>
      </section>

      {/* GENRE BROWSER */}
      {genres && genres.length > 0 && (
        <section className="py-20 px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto border-t border-white/5" data-testid="section-genres">
          <div className="flex items-center gap-4 mb-10">
            <h2 className="font-serif text-3xl text-white">Browse by Genre</h2>
          </div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex flex-wrap gap-3"
          >
            {genres.map(({ genre, count }) => (
              <motion.div key={genre} variants={fadeUp}>
                <Link href={`/browse?genre=${encodeURIComponent(genre)}`}>
                  <motion.div
                    whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                    className="flex items-center gap-3 border border-white/10 px-5 py-3 cursor-pointer transition-colors"
                    data-testid={`tag-genre-${genre}`}
                  >
                    <span className="text-white text-sm font-medium tracking-wide">{genre}</span>
                    <span className="text-white/30 text-[10px] font-mono">{count}</span>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </section>
      )}
    </div>
  );
}
