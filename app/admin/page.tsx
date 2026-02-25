import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { AdminPanel } from "@/components/admin-panel";
import { prisma } from "@/lib/prisma";

export default async function AdminPage() {
  const { userId } = auth();
  if (!userId) redirect("/sign-in");

  const [pending, metrics] = await Promise.all([
    prisma.media.findMany({
      where: { status: "PENDING" },
      orderBy: { createdAt: "desc" },
      include: { user: { select: { name: true, entry_method: true } } },
    }),
    prisma.metrics.findFirst({ orderBy: { timestamp: "desc" } }),
  ]);

  return (
    <main className="min-h-screen bg-slate-950 p-6">
      <h1 className="text-2xl font-bold text-white mb-6">⚡ Admin Command Center</h1>
      <AdminPanel pendingMedia={pending} latestMetrics={metrics} />
    </main>
  );
}
