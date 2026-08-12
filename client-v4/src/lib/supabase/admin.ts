// src/lib/supabase/admin.ts

import { createClient } from "@supabase/supabase-js";
import { env } from "@/lib/env";

export const supabaseAdmin = createClient(
  env.SUPABASE.URL,
  env.SUPABASE.SECRET_KEY
);