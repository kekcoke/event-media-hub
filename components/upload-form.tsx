"use client";
import { useRef, useState, useTransition } from "react";
import { submitMedia } from "@/actions/upload";
import { cn, formatBytes } from "@/lib/utils";

interface UploadFormProps {
  eventId: string;
  entryMethod: "QR" | "NFC" | "DIRECT";
}

export function UploadForm({ eventId, entryMethod }: UploadFormProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<{ success?: boolean; error?: string } | null>(null);
  const [isPending, startTransition] = useTransition();
  const [progress, setProgress] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (f: File) => {
    setFile(f);
    setResult(null);
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target?.result as string);
    reader.readAsDataURL(f);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData(e.currentTarget);
    formData.set("file", file);
    formData.set("entry_method", entryMethod);
    formData.set("event_id", eventId);
    formData.set("user_agent", navigator.userAgent);

    // Simulate progress
    const interval = setInterval(() => setProgress((p) => Math.min(p + 10, 90)), 200);

    startTransition(async () => {
      const res = await submitMedia(formData);
      clearInterval(interval);
      setProgress(100);
      setResult(res);
      if (res.success) {
        setFile(null);
        setPreview(null);
        setTimeout(() => setProgress(0), 1500);
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-1">Your Name</label>
        <input
          name="name"
          type="text"
          required
          placeholder="e.g. Alex"
          className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
        />
      </div>

      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors",
          file ? "border-violet-500 bg-violet-950/20" : "border-slate-700 hover:border-slate-500"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*,video/*"
          capture="environment"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        />
        {preview ? (
          <div className="space-y-2">
            {file?.type.startsWith("video") ? (
              <video src={preview} className="max-h-48 mx-auto rounded-lg" controls />
            ) : (
              <img src={preview} alt="preview" className="max-h-48 mx-auto rounded-lg object-cover" />
            )}
            <p className="text-slate-400 text-sm">{file?.name} — {formatBytes(file?.size ?? 0)}</p>
          </div>
        ) : (
          <div className="space-y-2">
            <p className="text-4xl">📷</p>
            <p className="text-slate-300 font-medium">Tap to take a photo or choose file</p>
            <p className="text-slate-500 text-xs">Images & videos up to 50MB</p>
          </div>
        )}
      </div>

      {isPending && (
        <div className="w-full bg-slate-800 rounded-full h-2">
          <div
            className="bg-violet-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {result && (
        <div className={cn(
          "px-4 py-3 rounded-xl text-sm font-medium",
          result.success ? "bg-green-900/50 text-green-300" : "bg-red-900/50 text-red-300"
        )}>
          {result.success ? "✅ Uploaded! Awaiting approval..." : `❌ ${result.error}`}
        </div>
      )}

      <button
        type="submit"
        disabled={!file || isPending}
        className="w-full py-4 bg-violet-600 hover:bg-violet-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-colors text-lg"
      >
        {isPending ? "Uploading..." : "Share to Live Wall ✨"}
      </button>
    </form>
  );
}
