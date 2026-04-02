import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.SUPERBASE_URL!;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY!;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!;

// Public client - for normal queries
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Admin client - for service role operations (bypasses RLS)
export const supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);