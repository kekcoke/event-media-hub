import Link from "next/link";
import { QrEntry } from "@/components/qr-entry";

export default function HomePage() {
  const EVENT_ID = process.env.NEXT_PUBLIC_DEFAULT_EVENT_ID ?? "demo";

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-8 p-6 bg-gradient-to-br from-violet-950 via-slate-900 to-slate-950">
      <div className="text-center space-y-3">
        <h1 className="text-4xl font-bold text-white tracking-tight">
          📸 Event Media Hub
        </h1>
        <p className="text-slate-400 text-lg">
          Capture and share your moments — live.
        </p>
      </div>

      <QrEntry eventId={EVENT_ID} />

      <div className="flex gap-4 mt-4">
        <Link
          href={`/upload?event=${EVENT_ID}&entry=direct`}
          className="px-6 py-3 bg-violet-600 hover:bg-violet-500 text-white rounded-xl font-semibold transition-colors"
        >
          Upload Media
        </Link>
        <Link
          href="/live"
          className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl font-semibold transition-colors"
        >
          Live Wall →
        </Link>
      </div>
    </main>
  );
}
