"use server";
import { revalidatePath } from "next/cache";

export async function submitMedia(formData: FormData): Promise<{ success: boolean; error?: string; mediaId?: string }> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/upload`, {
      method: "POST",
      body: formData,
    });

    if (!res.ok) {
      const data = await res.json();
      return { success: false, error: data.error ?? "Upload failed" };
    }

    const data = await res.json();
    revalidatePath("/admin");
    return { success: true, mediaId: data.id };
  } catch (err) {
    return { success: false, error: "Network error during upload" };
  }
}
