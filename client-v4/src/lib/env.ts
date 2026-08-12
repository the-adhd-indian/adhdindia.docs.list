// src/lib/env.ts

type DatabaseEnvironment = "staging" | "production";

const DB_ENV = process.env.DB_ENV;

if (DB_ENV !== "staging" && DB_ENV !== "production") {
  throw new Error(
    `Invalid DB_ENV="${DB_ENV}". Expected "staging" or "production".`
  );
}

const isStaging = DB_ENV === "staging";

const SUPABASE_URL = isStaging
  ? process.env.NEXT_PUBLIC_STAGING_SUPABASE_URL
  : process.env.NEXT_PUBLIC_PROD_SUPABASE_URL;

const SUPABASE_PUBLISHABLE_KEY = isStaging
  ? process.env.NEXT_PUBLIC_STAGING_SUPABASE_PUBLISHABLE_KEY
  : process.env.NEXT_PUBLIC_PROD_SUPABASE_PUBLISHABLE_KEY;

const SUPABASE_SECRET_KEY = isStaging
  ? process.env.STAGING_SUPABASE_SECRET_KEY
  : process.env.PROD_SUPABASE_SECRET_KEY;

const SUPABASE_PROJECT_ID = isStaging
  ? process.env.STAGING_SUPABASE_PROJECT_ID
  : process.env.PROD_SUPABASE_PROJECT_ID;

const SUPABASE_JWKS_URL = isStaging
  ? process.env.STAGING_SUPABASE_JWKS_URL
  : process.env.PROD_SUPABASE_JWKS_URL;

const required = {
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY,
  SUPABASE_SECRET_KEY,
  SUPABASE_PROJECT_ID,
  SUPABASE_JWKS_URL,
};

const missing = Object.entries(required)
  .filter(([, value]) => !value)
  .map(([key]) => key);

if (missing.length > 0) {
  throw new Error(
    `Missing Supabase environment variables for ${DB_ENV}:\n` +
      missing.map((key) => `- ${key}`).join("\n")
  );
}

export const env = {
  NODE_ENV: process.env.NODE_ENV ?? "development",

  APP_ENV: process.env.APP_ENV ?? "development",

  DB_ENV,

  PAYLOAD_ALLOW_PROD:
    process.env.PAYLOAD_ALLOW_PROD === "true",

  SUPABASE: {
    URL: SUPABASE_URL!,
    PUBLISHABLE_KEY: SUPABASE_PUBLISHABLE_KEY!,
    SECRET_KEY: SUPABASE_SECRET_KEY!,
    PROJECT_ID: SUPABASE_PROJECT_ID!,
    JWKS_URL: SUPABASE_JWKS_URL!,
  },
};