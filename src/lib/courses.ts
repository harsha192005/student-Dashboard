import type { Course } from "@/types/course";
import { createClient } from "@/lib/supabase/server";

export async function getCourses(): Promise<Course[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("courses")
    .select("id, title, progress, icon_name, created_at")
    .order("created_at", { ascending: true });

  if (error) {
    const message = error.message ?? "Unknown Supabase error";

    if (message.includes("fetch failed")) {
      throw new Error(
        "Could not reach Supabase. In .env.local, set NEXT_PUBLIC_SUPABASE_URL to the exact Project URL from Supabase → Settings → API (it must match the ref in your anon key). Restart `npm run dev` after saving.",
      );
    }

    if (message.trimStart().startsWith("<!DOCTYPE") || message.includes("Supabase Studio")) {
      throw new Error(
        "Invalid NEXT_PUBLIC_SUPABASE_URL: use the Project URL (https://YOUR_REF.supabase.co) from Settings → API, not the dashboard page URL from your browser.",
      );
    }

    throw new Error(
      message.length > 280 ? `${message.slice(0, 280)}…` : message,
    );
  }

  return (data ?? []) as Course[];
}
