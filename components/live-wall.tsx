"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase";
import { MediaTile } from "./media-tile";
import { AnimatePresence } from "framer-motion";

interface MediaItem {
  id: string;
  filename: string;
  file_type: "IMAGE" | "VIDEO";
  public_url: string;
  trend_score: number;
  likes: number;
  user?: { name: string };
}

export function LiveWall({ initialMedia }: { initialMedia: MediaItem[] }) {
  const [tiles, setTiles] = useState<MediaItem[]>(initialMedia);

  useEffect(() => {
    const supabase = createClient();
    const channel = supabase
      .channel("live-wall")
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "Media", filter: "status=eq.APPROVED" },
        (payload) => {
          const updated = payload.new as MediaItem;
          setTiles((prev) => {
            const exists = prev.find((t) => t.id === updated.id);
            if (exists) {
              return prev.map((t) => (t.id === updated.id ? { ...t, ...updated } : t));
            }
            return [updated, ...prev];
          });
        }
      )
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, []);

  const sorted = [...tiles].sort((a, b) => b.trend_score - a.trend_score);

  return (
    <div className="masonry-grid">
      <AnimatePresence>
        {sorted.map((tile) => (
          <MediaTile key={tile.id} media={tile} />
        ))}
      </AnimatePresence>
    </div>
  );
}
