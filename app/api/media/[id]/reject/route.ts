import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { createAdminClient, MEDIA_BUCKET } from "@/lib/supabase";

export async function POST(_req: NextRequest, { params }: { params: { id: string } }) {
  const { userId } = auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const media = await prisma.media.update({
    where: { id: params.id },
    data: { status: "REJECTED" },
  });

  // Remove from Supabase Storage on rejection
  const supabase = createAdminClient();
  await supabase.storage.from(MEDIA_BUCKET).remove([media.storage_path]);

  return NextResponse.json({ id: media.id, status: media.status });
}
