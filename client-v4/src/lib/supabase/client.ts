// src/lib/supabase/client.ts

import { createBrowserClient } from "@supabase/ssr";

const DB_ENV = process.env.NEXT_PUBLIC_DB_ENV;

if (DB_ENV !== "staging" && DB_ENV !== "production") {
  throw new Error(
    `Invalid NEXT_PUBLIC_DB_ENV="${DB_ENV}". Expected "staging" or "production".`
  );
}

const supabaseUrl: string =
  DB_ENV === "staging"
    ? process.env.NEXT_PUBLIC_STAGING_SUPABASE_URL ?? ""
    : process.env.NEXT_PUBLIC_PROD_SUPABASE_URL ?? "";

const supabasePublishableKey: string =
  DB_ENV === "staging"
    ? process.env.NEXT_PUBLIC_STAGING_SUPABASE_PUBLISHABLE_KEY ?? ""
    : process.env.NEXT_PUBLIC_PROD_SUPABASE_PUBLISHABLE_KEY ?? "";

if (!supabaseUrl) {
  throw new Error(
    `Missing Supabase URL for ${DB_ENV}`
  );
}

if (!supabasePublishableKey) {
  throw new Error(
    `Missing Supabase publishable key for ${DB_ENV}`
  );
}

export function createClient() {
  return createBrowserClient(
    supabaseUrl,
    supabasePublishableKey
  );
}