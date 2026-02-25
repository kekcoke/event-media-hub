// Magic-byte validation — replaces the FastAPI malware guard
// Checks file headers to verify MIME type is not spoofed

export interface ScanResult {
  pass: boolean;
  reason?: string;
  detectedType?: string;
}

const MAGIC_BYTES: Record<string, number[][]> = {
  "image/jpeg": [[0xff, 0xd8, 0xff]],
  "image/png": [[0x89, 0x50, 0x4e, 0x47]],
  "image/gif": [[0x47, 0x49, 0x46, 0x38]],
  "image/webp": [[0x52, 0x49, 0x46, 0x46]],
  "image/heic": [[0x00, 0x00, 0x00]],  // partial — heic offset varies
  "video/mp4": [[0x00, 0x00, 0x00, 0x18], [0x00, 0x00, 0x00, 0x20], [0x66, 0x74, 0x79, 0x70]],
  "video/quicktime": [[0x00, 0x00, 0x00, 0x14]],
  "video/webm": [[0x1a, 0x45, 0xdf, 0xa3]],
};

const ALLOWED_TYPES = new Set(Object.keys(MAGIC_BYTES));

export function validateMagicBytes(buffer: Buffer, claimedMime: string): ScanResult {
  const normalizedMime = claimedMime.split(";")[0].trim().toLowerCase();

  if (!ALLOWED_TYPES.has(normalizedMime)) {
    return { pass: false, reason: `MIME type not allowed: ${normalizedMime}` };
  }

  const signatures = MAGIC_BYTES[normalizedMime];
  const matches = signatures.some((sig) =>
    sig.every((byte, i) => buffer[i] === byte)
  );

  if (!matches) {
    return {
      pass: false,
      reason: "Magic bytes do not match declared MIME type — possible spoofing",
    };
  }

  // Basic size guard (50 MB max)
  const maxBytes = (Number(process.env.MAX_UPLOAD_SIZE_MB) || 50) * 1024 * 1024;
  if (buffer.length > maxBytes) {
    return { pass: false, reason: `File exceeds maximum size of ${maxBytes / 1024 / 1024}MB` };
  }

  return { pass: true, detectedType: normalizedMime };
}

// Optional: VirusTotal async scan (fire-and-forget, webhook updates DB)
export async function submitToVirusTotal(buffer: Buffer, filename: string): Promise<string | null> {
  if (!process.env.SCAN_API_KEY) return null;
  try {
    const form = new FormData();
    form.append("file", new Blob([buffer]), filename);
    const res = await fetch("https://www.virustotal.com/api/v3/files", {
      method: "POST",
      headers: { "x-apikey": process.env.SCAN_API_KEY },
      body: form,
    });
    const data = await res.json();
    return data?.data?.id ?? null;
  } catch {
    return null;
  }
}
