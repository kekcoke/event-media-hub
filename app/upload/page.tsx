"use client";
import { UploadForm } from "@/components/upload-form";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function UploadContent() {
  const params = useSearchParams();
  const eventId = params.get("event") ?? "demo";
  const entryMethod = (params.get("entry") as "QR" | "NFC" | "DIRECT") ?? "DIRECT";

  return (
    <main className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white">Share Your Moment</h1>
          <p className="text-slate-400 text-sm mt-1">Upload a photo or video to the live wall</p>
        </div>
        <UploadForm eventId={eventId} entryMethod={entryMethod} />
      </div>
    </main>
  );
}

export default function UploadPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">Loading...</div>}>
      <UploadContent />
    </Suspense>
  );
}
