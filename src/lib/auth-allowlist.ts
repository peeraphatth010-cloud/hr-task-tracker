import type { SupabaseClient } from "@supabase/supabase-js";

export async function isEmailAllowed(
  supabase: SupabaseClient,
  email?: string | null
): Promise<boolean> {
  const normalized = (email || "").trim().toLowerCase();
  if (!normalized) return false;

  const { data, error } = await supabase
    .from("allowed_emails")
    .select("email")
    .eq("email", normalized)
    .maybeSingle();

  if (error) {
    console.error("Failed to check allowed_emails:", error.message);
    return false;
  }

  return Boolean(data?.email);
}
