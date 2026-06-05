import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import { ThumbsUp, MessageCircle, PenLine, X } from "lucide-react";
import {
  useListCommunityPosts,
  getListCommunityPostsQueryKey,
  useCreateCommunityPost,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";

const CATEGORIES = ["All", "Discussion", "News", "Review", "Recommendation", "Fan Art", "Other"];

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const fadeUp = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

export default function Community() {
  const [category, setCategory] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [username, setUsername] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [postCategory, setPostCategory] = useState("Discussion");
  const queryClient = useQueryClient();

  const params = category !== "All" ? { category } : undefined;
  const { data: posts, isLoading } = useListCommunityPosts(params);
  const createPost = useCreateCommunityPost();

  const handleSubmit = () => {
    if (!username.trim() || !title.trim() || !content.trim()) return;
    createPost.mutate(
      { data: { username: username.trim(), title: title.trim(), content: content.trim(), category: postCategory } },
      {
        onSuccess: () => {
          setShowForm(false);
          setTitle("");
          setContent("");
          queryClient.invalidateQueries({ queryKey: getListCommunityPostsQueryKey() });
        },
      }
    );
  };

  return (
    <div className="bg-black text-white min-h-screen">
      <div className="border-b border-white/5 pt-12 pb-8 px-4 sm:px-8 lg:px-16">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="font-serif text-5xl text-white">
            Community
          </motion.h1>
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 border border-white/20 px-5 py-2.5 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors"
            data-testid="button-new-post"
          >
            <PenLine className="w-3.5 h-3.5" />
            New Post
          </motion.button>
        </div>

        {/* Category tabs */}
        <div className="max-w-5xl mx-auto mt-8 flex gap-1 flex-wrap">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 text-xs font-mono uppercase tracking-widest transition-colors ${category === cat ? "bg-white text-black" : "text-white/40 hover:text-white"}`}
              data-testid={`tab-category-${cat}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-8 lg:px-16 py-10">
        {/* Create Post Form */}
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="border border-white/15 p-6 mb-10 space-y-4"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-serif text-xl text-white">New Post</h3>
              <button onClick={() => setShowForm(false)} className="text-white/30 hover:text-white transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="bg-transparent border-b border-white/10 pb-2 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-white/30 transition-colors"
                data-testid="input-post-username"
              />
              <select
                value={postCategory}
                onChange={(e) => setPostCategory(e.target.value)}
                className="bg-black border-b border-white/10 pb-2 text-white/70 text-sm focus:outline-none focus:border-white/30"
                data-testid="select-post-category"
              >
                {CATEGORIES.filter((c) => c !== "All").map((c) => (
                  <option key={c} value={c} className="bg-black">{c}</option>
                ))}
              </select>
            </div>
            <input
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-transparent border-b border-white/10 pb-2 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-white/30 transition-colors"
              data-testid="input-post-title"
            />
            <textarea
              placeholder="What's on your mind?"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={4}
              className="w-full bg-transparent text-white/80 text-sm placeholder:text-white/25 focus:outline-none resize-none"
              data-testid="input-post-content"
            />
            <div className="flex justify-end">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSubmit}
                disabled={createPost.isPending}
                className="bg-white text-black px-8 py-2.5 text-xs font-bold uppercase tracking-widest hover:bg-white/90 transition-colors disabled:opacity-40"
                data-testid="button-submit-post"
              >
                {createPost.isPending ? "Posting..." : "Publish"}
              </motion.button>
            </div>
          </motion.div>
        )}

        {isLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-28 bg-white/[0.02] animate-pulse border border-white/5" />
            ))}
          </div>
        ) : !posts?.length ? (
          <div className="text-center py-24">
            <p className="text-white/20 font-serif text-3xl mb-3">No posts yet</p>
            <p className="text-white/30 text-sm font-mono uppercase tracking-widest">Be the first to post</p>
          </div>
        ) : (
          <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-3">
            {posts.map((post) => (
              <motion.div key={post.id} variants={fadeUp}>
                <Link href={`/community/${post.id}`}>
                  <div
                    className="group border border-white/5 p-6 hover:border-white/15 hover:bg-white/[0.02] transition-all cursor-pointer"
                    data-testid={`card-post-${post.id}`}
                  >
                    <div className="flex items-start gap-4">
                      <img src={post.avatarUrl} alt={post.username} className="w-9 h-9 rounded-full grayscale flex-shrink-0 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          <span className="text-[9px] font-mono uppercase tracking-widest border border-white/10 px-2 py-0.5 text-white/40">{post.category}</span>
                          <span className="text-white text-sm font-medium truncate">{post.username}</span>
                          <span className="text-white/25 text-[10px] font-mono">{new Date(post.createdAt).toLocaleDateString()}</span>
                        </div>
                        <h3 className="text-white font-serif text-xl group-hover:text-white/90 transition-colors mb-2 leading-snug">{post.title}</h3>
                        <p className="text-white/50 text-sm line-clamp-2 leading-relaxed">{post.content}</p>
                        <div className="flex items-center gap-5 mt-4 text-xs font-mono text-white/30 uppercase tracking-widest">
                          <span className="flex items-center gap-1.5"><ThumbsUp className="w-3 h-3" />{post.likes}</span>
                          <span className="flex items-center gap-1.5"><MessageCircle className="w-3 h-3" />{post.commentCount}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
