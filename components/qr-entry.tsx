"use client";
import QRCode from "react-qr-code";
import { generateEventUrl } from "@/lib/utils";

export function QrEntry({ eventId }: { eventId: string }) {
  const url = generateEventUrl(eventId, "qr");

  return (
    <div className="flex flex-col items-center gap-3 p-6 bg-white rounded-2xl shadow-xl">
      <QRCode value={url} size={180} />
      <p className="text-slate-600 text-xs text-center max-w-xs">
        Scan to upload your photos & videos
      </p>
    </div>
  );
}
