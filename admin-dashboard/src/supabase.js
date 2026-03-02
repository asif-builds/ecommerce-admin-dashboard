import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseApiKey = import.meta.env.VITE_SUPABASE_API_KEY;

if (!supabaseUrl || !supabaseApiKey) {
  console.error("Supabase env var missing:", { supabaseUrl, supabaseApiKey });
}

export const supabase = createClient(supabaseUrl ?? "", supabaseApiKey ?? "");
