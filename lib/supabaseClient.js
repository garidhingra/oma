import { createBrowserClient } from "@supabase/ssr";

// ✅ Central Supabase client (single instance)
export const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);
