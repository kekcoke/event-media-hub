import { LiveWall } from "@/components/live-wall";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const revalidate = 0;

async function getInitialMedia() {
  return prisma.media.findMany({
    where: { status: "APPROVED" },
    orderBy: { trend_score: "desc" },
    take: 50,
    include: { user: { select: { name: true } } },
  });
}

export default async function LivePage() {
  const initialMedia = await getInitialMedia();

  return (
    <main className="min-h-screen bg-slate-950 p-4">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">🎉 Live Wall</h1>
        <span className="text-slate-400 text-sm">{initialMedia.length} posts</span>
      </div>
      <LiveWall initialMedia={initialMedia} />
    </main>
  );
}
