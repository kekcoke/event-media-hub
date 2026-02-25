import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { createAdminClient, MEDIA_BUCKET } from "@/lib/supabase";
import { validateMagicBytes, submitToVirusTotal } from "@/lib/scan";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const { userId } = auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const name = formData.get("name") as string ?? "Guest";
    const entryMethod = (formData.get("entry_method") as string ?? "DIRECT").toUpperCase() as "QR" | "NFC" | "DIRECT";
    const userAgent = req.headers.get("user-agent") ?? "";

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const scanResult = validateMagicBytes(buffer, file.type);
    if (!scanResult.pass) {
      return NextResponse.json({ error: scanResult.reason }, { status: 422 });
    }

    // Upsert user
    const dbUser = await prisma.user.upsert({
      where: { clerkId: userId },
      update: { user_agent: userAgent },
      create: {
        clerkId: userId,
        name,
        user_agent: userAgent,
        entry_method: entryMethod,
      },
    });

    // Upload to Supabase Storage
    const supabase = createAdminClient();
    const ext = file.name.split(".").pop();
    const storagePath = `${dbUser.id}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from(MEDIA_BUCKET)
      .upload(storagePath, buffer, {
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) {
      return NextResponse.json({ error: uploadError.message }, { status: 500 });
    }

    const { data: urlData } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(storagePath);

    // Persist media record
    const media = await prisma.media.create({
      data: {
        userId: dbUser.id,
        filename: file.name,
        file_type: file.type.startsWith("video") ? "VIDEO" : "IMAGE",
        mime_type: file.type,
        size_bytes: buffer.length,
        storage_path: storagePath,
        public_url: urlData.publicUrl,
        status: "PENDING",
      },
    });

    // Fire-and-forget VirusTotal scan
    submitToVirusTotal(buffer, file.name).catch(console.error);

    return NextResponse.json({ id: media.id, status: media.status, url: media.public_url });
  } catch (err) {
    console.error("[upload] error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
