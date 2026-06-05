import { motion } from "framer-motion";
import { Link, useParams } from "wouter";
import { useState } from "react";
import { ArrowLeft, ThumbsUp, Send, Play, Clock } from "lucide-react";
import {
  useGetEpisode,
  getGetEpisodeQueryKey,
  useListEpisodeComments,
  getListEpisodeCommentsQueryKey,
  useCreateEpisodeComment,
  useLikeComment,
  useListEpisodes,
  getListEpisodesQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";

export default function Watch() {
  const params = useParams();
  const episodeId = parseInt(params.episodeId ?? "0");
  const queryClient = useQueryClient();

  const [username, setUsername] = useState("");
  const [comment, setComment] = useState("");

  const { data: episode, isLoading } = useGetEpisode(episodeId, {
    query: { enabled: !!episodeId, queryKey: getGetEpisodeQueryKey(episodeId) },
  });
  const { data: comments } = useListEpisodeComments(episodeId, {
    query: { enabled: !!episodeId, queryKey: getListEpisodeCommentsQueryKey(episodeId) },
  });
  const { data: episodes } = useListEpisodes(episode?.animeId ?? 0, {
    query: {
      enabled: !!episode?.animeId,
      queryKey: getListEpisodesQueryKey(episode?.animeId ?? 0),
    },
  });

  const createComment = useCreateEpisodeComment();
  const likeComment = useLikeComment();

  const handleSubmitComment = () => {
    if (!username.trim() || !comment.trim()) return;
    createComment.mutate(
      { id: episodeId, data: { username: username.trim(), content: comment.trim() } },
      {
        onSuccess: () => {
          setComment("");
          queryClient.invalidateQueries({ queryKey: getListEpisodeCommentsQueryKey(episodeId) });
        },
      }
    );
  };

  const handleLike = (commentId: number) => {
    likeComment.mutate(
      { id: commentId, data: {} },
      { onSuccess: () => queryClient.invalidateQueries({ queryKey: getListEpisodeCommentsQueryKey(episodeId) }) }
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-12 h-12 border border-white/20 border-t-white animate-spin rounded-full" />
      </div>
    );
  }

  if (!episode) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-white/40 font-mono">Episode not found</p>
      </div>
    );
  }

  return (
    <div className="bg-black text-white min-h-screen">
      {/* Theater-mode Player */}
      <div className="bg-zinc-950 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 pt-6 pb-2">
          <Link href={`/anime/${episode.animeId}`}>
            <button className="flex items-center gap-2 text-white/40 hover:text-white text-xs font-mono uppercase tracking-widest transition-colors mb-4" data-testid="button-back">
              <ArrowLeft className="w-3.5 h-3.5" /> {episode.animeTitle}
            </button>
          </Link>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full bg-black"
          style={{ aspectRatio: "16/9", maxHeight: "70vh", overflow: "hidden" }}
        >
          <iframe
            src={episode.streamUrl}
            title={episode.title}
            className="w-full h-full"
            allowFullScreen
            allow="autoplay; encrypted-media"
            data-testid="iframe-player"
          />
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main: Episode info + Comments */}
        <div className="lg:col-span-2 space-y-10">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-white/30 border border-white/10 px-2 py-0.5">EP {episode.episodeNumber}</span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-white/30 border border-white/10 px-2 py-0.5">{episode.type}</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl text-white mb-2">{episode.title}</h1>
            <div className="flex items-center gap-4 text-xs font-mono text-white/30 uppercase tracking-widest mb-4">
              <span className="flex items-center gap-1.5"><Clock className="w-3 h-3" />{episode.duration}m</span>
              <span>{episode.releaseDate}</span>
              <span>{episode.viewCount.toLocaleString()} views</span>
            </div>
            {episode.description && <p className="text-white/60 leading-relaxed">{episode.description}</p>}
          </motion.div>

          {/* Comments */}
          <div>
            <h2 className="font-serif text-2xl text-white mb-6 flex items-center gap-3">
              Comments <span className="text-white/30 font-mono text-base font-normal">{comments?.length ?? 0}</span>
            </h2>

            {/* Post form */}
            <div className="border border-white/10 p-5 mb-8 space-y-4">
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-transparent border-b border-white/10 pb-2 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-white/30 transition-colors"
                data-testid="input-username"
              />
              <textarea
                placeholder="Share your thoughts..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={3}
                className="w-full bg-transparent text-white text-sm placeholder:text-white/25 focus:outline-none resize-none"
                data-testid="input-comment"
              />
              <div className="flex justify-end">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSubmitComment}
                  disabled={createComment.isPending}
                  className="flex items-center gap-2 bg-white text-black px-6 py-2.5 text-xs font-bold uppercase tracking-widest hover:bg-white/90 transition-colors disabled:opacity-40"
                  data-testid="button-submit-comment"
                >
                  <Send className="w-3.5 h-3.5" />
                  {createComment.isPending ? "Posting..." : "Post"}
                </motion.button>
              </div>
            </div>

            {/* Comments list */}
            <div className="space-y-5">
              {comments?.map((c, i) => (
                <motion.div
                  key={c.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="flex gap-4 border-b border-white/5 pb-5"
                  data-testid={`comment-${c.id}`}
                >
                  <img src={c.avatarUrl} alt={c.username} className="w-9 h-9 rounded-full grayscale flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-white text-sm font-medium">{c.username}</span>
                      <span className="text-white/25 text-[10px] font-mono">{new Date(c.createdAt).toLocaleDateString()}</span>
                    </div>
                    <p className="text-white/70 text-sm leading-relaxed">{c.content}</p>
                    <button
                      onClick={() => handleLike(c.id)}
                      className="flex items-center gap-1.5 mt-3 text-white/30 hover:text-white text-xs font-mono transition-colors"
                      data-testid={`button-like-${c.id}`}
                    >
                      <ThumbsUp className="w-3 h-3" /> {c.likes}
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar: Episode list */}
        <div className="space-y-3">
          <h2 className="font-serif text-xl text-white mb-4">
            {episode.animeTitle}
          </h2>
          <div className="max-h-[70vh] overflow-y-auto space-y-1.5 pr-1 scrollbar-thin">
            {episodes?.map((ep) => (
              <Link key={ep.id} href={`/watch/${ep.id}`}>
                <div
                  className={`group flex gap-3 p-3 border transition-all cursor-pointer ${ep.id === episodeId ? "border-white/30 bg-white/5" : "border-white/5 hover:border-white/15 hover:bg-white/[0.02]"}`}
                  data-testid={`sidebar-episode-${ep.id}`}
                >
                  <div className="relative flex-shrink-0 w-20 h-12 overflow-hidden">
                    <img src={ep.thumbnailUrl} alt={ep.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300" />
                    {ep.id === episodeId && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                        <Play className="w-4 h-4 text-white fill-white" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[9px] font-mono text-white/30 uppercase tracking-widest mb-0.5">EP {ep.episodeNumber}</p>
                    <p className={`text-xs line-clamp-2 leading-snug ${ep.id === episodeId ? "text-white" : "text-white/60 group-hover:text-white"} transition-colors`}>{ep.title}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
