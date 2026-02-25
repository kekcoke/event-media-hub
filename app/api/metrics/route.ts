import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  const [latest, counts] = await Promise.all([
    prisma.metrics.findFirst({ orderBy: { timestamp: "desc" } }),
    prisma.media.groupBy({
      by: ["status"],
      _count: { status: true },
    }),
  ]);

  const statusCounts = Object.fromEntries(
    counts.map((c) => [c.status, c._count.status])
  );

  return NextResponse.json({
    metrics: latest,
    counts: {
      pending: statusCounts["PENDING"] ?? 0,
      approved: statusCounts["APPROVED"] ?? 0,
      rejected: statusCounts["REJECTED"] ?? 0,
    },
  });
}
