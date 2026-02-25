import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

export async function POST(_req: NextRequest, { params }: { params: { id: string } }) {
  const { userId } = auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const media = await prisma.media.update({
    where: { id: params.id },
    data: { status: "APPROVED", trend_score: { increment: 1 } },
  });

  return NextResponse.json({ id: media.id, status: media.status });
}
