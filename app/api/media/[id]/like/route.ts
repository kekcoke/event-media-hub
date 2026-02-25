import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(_req: NextRequest, { params }: { params: { id: string } }) {
  const media = await prisma.media.update({
    where: { id: params.id },
    data: {
      likes: { increment: 1 },
      trend_score: { increment: 0.5 },
    },
  });

  return NextResponse.json({ likes: media.likes, trend_score: media.trend_score });
}
