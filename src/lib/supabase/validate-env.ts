const PROJECT_URL_PATTERN =
  /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i;

export function assertValidSupabaseUrl(url: string): void {
  const trimmed = url.trim();

  if (trimmed.includes("supabase.com/dashboard")) {
    throw new Error(
      "NEXT_PUBLIC_SUPABASE_URL must be the Project URL (e.g. https://abcdefgh.supabase.co), not the Supabase dashboard link from your browser. Copy it from Settings → API → Project URL.",
    );
  }

  if (!PROJECT_URL_PATTERN.test(trimmed)) {
    throw new Error(
      "NEXT_PUBLIC_SUPABASE_URL must look like https://YOUR_PROJECT_REF.supabase.co — copy Project URL from Supabase → Settings → API.",
    );
  }
}

/** Normalize URL from JWT ref when dashboard link was pasted by mistake. */
export function projectUrlFromRef(ref: string): string {
  return `https://${ref}.supabase.co`;
}

export function refFromAnonKey(anonKey: string): string | null {
  try {
    const payload = anonKey.split(".")[1];
    if (!payload) return null;
    const json = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8"),
    ) as { ref?: string };
    return json.ref ?? null;
  } catch {
    return null;
  }
}
