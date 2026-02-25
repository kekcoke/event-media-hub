"use client";
import { useState } from "react";
import { approveMedia, rejectMedia } from "@/actions/moderate";
import { useRouter } from "next/navigation";

interface PendingMedia {
  id: string;
  filename: string;
  file_type: string;
  public_url: string;
  size_bytes: number;
  user: { name: string; entry_method: string };
}

interface Metrics {
  active_connections: number;
  throughput_mbps: number;
  cpu_usage: number;
  pending_count: number;
  approved_count: number;
}

export function AdminPanel({
  pendingMedia,
  latestMetrics,
}: {
  pendingMedia: PendingMedia[];
  latestMetrics: Metrics | null;
}) {
  const [loading, setLoading] = useState<string | null>(null);
  const router = useRouter();

  const handle = async (action: "approve" | "reject", id: string) => {
    setLoading(id);
    try {
      if (action === "approve") await approveMedia(id);
      else await rejectMedia(id);
      router.refresh();
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="space-y-8">
      {/* Metrics Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Active Connections", value: latestMetrics?.active_connections ?? 0, icon: "🟢" },
          { label: "Throughput", value: `${latestMetrics?.throughput_mbps?.toFixed(1) ?? "0"} Mbps`, icon: "📶" },
          { label: "Pending Review", value: pendingMedia.length, icon: "⏳" },
          { label: "CPU Usage", value: `${latestMetrics?.cpu_usage?.toFixed(0) ?? "0"}%`, icon: "⚙️" },
        ].map((stat) => (
          <div key={stat.label} className="bg-slate-800 rounded-xl p-4">
            <p className="text-slate-400 text-xs mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-white">{stat.icon} {stat.value}</p>
          </div>
        ))}
      </div>

      {/* Pending Media Queue */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">
          📥 Pending Review ({pendingMedia.length})
        </h2>
        {pendingMedia.length === 0 ? (
          <div className="bg-slate-800 rounded-xl p-8 text-center text-slate-400">
            ✅ All clear — no pending media
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pendingMedia.map((item) => (
              <div key={item.id} className="bg-slate-800 rounded-xl overflow-hidden">
                {item.file_type === "VIDEO" ? (
                  <video src={item.public_url} className="w-full h-48 object-cover" controls />
                ) : (
                  <img src={item.public_url} alt={item.filename} className="w-full h-48 object-cover" />
                )}
                <div className="p-3 space-y-3">
                  <div>
                    <p className="text-white text-sm font-medium truncate">{item.filename}</p>
                    <p className="text-slate-400 text-xs">
                      {item.user.name} · {item.user.entry_method}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handle("approve", item.id)}
                      disabled={loading === item.id}
                      className="flex-1 py-2 bg-green-600 hover:bg-green-500 disabled:opacity-50 text-white text-sm rounded-lg font-medium transition-colors"
                    >
                      {loading === item.id ? "..." : "✅ Approve"}
                    </button>
                    <button
                      onClick={() => handle("reject", item.id)}
                      disabled={loading === item.id}
                      className="flex-1 py-2 bg-red-700 hover:bg-red-600 disabled:opacity-50 text-white text-sm rounded-lg font-medium transition-colors"
                    >
                      {loading === item.id ? "..." : "❌ Reject"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
