"use client";
import { useState } from "react";
import { motion } from "framer-motion";

interface MediaTileProps {
  media: {
    id: string;
    filename: string;
    file_type: "IMAGE" | "VIDEO";
    public_url: string;
    trend_score: number;
    likes: number;
    user?: { name: string };
  };
}

export function MediaTile({ media }: MediaTileProps) {
  const [likes, setLikes] = useState(media.likes);
  const [liked, setLiked] = useState(false);

  const handleLike = async () => {
    if (liked) return;
    setLiked(true);
    setLikes((l) => l + 1);
    await fetch(`/api/media/${media.id}/like`, { method: "POST" });
  };

  return (
    <motion.div
      className="masonry-item"
      layout
      initial={{ opacity: 0, scale: 0.85, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.85 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    >
      <div className="relative group rounded-xl overflow-hidden bg-slate-800 shadow-lg">
        {media.file_type === "VIDEO" ? (
          <video
            src={media.public_url}
            className="w-full"
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <img
            src={media.public_url}
            alt={media.filename}
            className="w-full"
            loading="lazy"
          />
        )}

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
            <span className="text-white text-sm font-medium truncate">
              {media.user?.name ?? "Guest"}
            </span>
            <button
              onClick={handleLike}
              className="flex items-center gap-1 px-3 py-1.5 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full text-white text-sm transition-colors"
            >
              {liked ? "❤️" : "🤍"} {likes}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
