"use server";
import { revalidatePath } from "next/cache";

export async function approveMedia(id: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/media/${id}/approve`, {
    method: "POST",
  });
  if (!res.ok) throw new Error("Failed to approve");
  revalidatePath("/admin");
  revalidatePath("/live");
}

export async function rejectMedia(id: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/media/${id}/reject`, {
    method: "POST",
  });
  if (!res.ok) throw new Error("Failed to reject");
  revalidatePath("/admin");
}
