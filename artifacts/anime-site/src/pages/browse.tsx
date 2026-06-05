import { motion } from "framer-motion";
import { useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useListAnime } from "@workspace/api-client-react";
import { AnimeCard, AnimeCardSkeleton } from "@/components/anime-card";

const GENRES = ["Action", "Adventure", "Comedy", "Drama", "Fantasy", "Horror", "Mystery", "Romance", "Sci-Fi", "Thriller", "Slice of Life", "Sports", "Supernatural"];
const STATUSES = ["ongoing", "completed", "upcoming"];
const TYPES = ["sub", "dub", "both"];

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.04 } } };
const fadeUp = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

export default function Browse() {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [status, setStatus] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const params: Record<string, string> = {};
  if (search) params.search = search;
  if (genre) params.genre = genre;
  if (status) params.status = status;

  const { data: anime, isLoading } = useListAnime(Object.keys(params).length ? params : undefined);

  const activeFilters = [genre, status].filter(Boolean);

  return (
    <div className="bg-black text-white min-h-screen">
      {/* Header */}
      <div className="border-b border-white/5 pt-12 pb-8 px-4 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl text-white mb-8"
          >
            Browse
          </motion.h1>
          <div className="flex gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search anime..."
                className="w-full bg-white/[0.04] border border-white/10 text-white pl-10 pr-4 py-3 text-sm placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors"
                data-testid="input-search"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 border px-5 py-3 text-sm font-mono uppercase tracking-widest transition-colors ${showFilters ? "border-white bg-white text-black" : "border-white/10 text-white/60 hover:border-white/30 hover:text-white"}`}
              data-testid="button-filters"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
              {activeFilters.length > 0 && (
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${showFilters ? "bg-black text-white" : "bg-white text-black"}`}>{activeFilters.length}</span>
              )}
            </button>
          </div>

          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-6 space-y-5"
            >
              <div>
                <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest mb-3">Genre</p>
                <div className="flex flex-wrap gap-2">
                  {GENRES.map((g) => (
                    <button
                      key={g}
                      onClick={() => setGenre(genre === g ? "" : g)}
                      className={`px-4 py-1.5 text-xs font-mono uppercase tracking-widest border transition-colors ${genre === g ? "bg-white text-black border-white" : "border-white/10 text-white/60 hover:border-white/30 hover:text-white"}`}
                      data-testid={`filter-genre-${g}`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest mb-3">Status</p>
                <div className="flex gap-2">
                  {STATUSES.map((s) => (
                    <button
                      key={s}
                      onClick={() => setStatus(status === s ? "" : s)}
                      className={`px-4 py-1.5 text-xs font-mono uppercase tracking-widest border transition-colors ${status === s ? "bg-white text-black border-white" : "border-white/10 text-white/60 hover:border-white/30 hover:text-white"}`}
                      data-testid={`filter-status-${s}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              {activeFilters.length > 0 && (
                <button onClick={() => { setGenre(""); setStatus(""); }} className="flex items-center gap-2 text-xs text-white/40 hover:text-white transition-colors font-mono uppercase tracking-widest">
                  <X className="w-3 h-3" /> Clear filters
                </button>
              )}
            </motion.div>
          )}
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 py-12">
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
            {Array.from({ length: 18 }).map((_, i) => <AnimeCardSkeleton key={i} />)}
          </div>
        ) : !anime?.length ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-32">
            <p className="text-white/20 font-serif text-3xl mb-3">No results</p>
            <p className="text-white/30 text-sm font-mono uppercase tracking-widest">Try adjusting your filters</p>
          </motion.div>
        ) : (
          <>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-white/30 text-[11px] font-mono uppercase tracking-widest mb-8"
            >
              {anime.length} series found
            </motion.p>
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3"
            >
              {anime.map((a) => (
                <motion.div key={a.id} variants={fadeUp}>
                  <AnimeCard anime={a} />
                </motion.div>
              ))}
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
}
