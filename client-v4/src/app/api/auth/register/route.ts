import { createClient } from "../../../../lib/superbase/server";
import { createClient as createAdminClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

const supabaseAdmin = createAdminClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: Request) {
  const { email, password, username } = await request.json();

  const supabase = await createClient();

  // 1. Create auth user
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
  });

  if (authError) {
    return NextResponse.json(
      { success: false, message: authError.message },
      { status: 400 }
    );
  }

  const userId = authData.user?.id;
  if (!userId) {
    return NextResponse.json(
      { success: false, message: "User creation failed" },
      { status: 500 }
    );
  }

  // 2. Insert into public.users
  const { error: profileError } = await supabaseAdmin
    .from("users")
    .insert({
      id: userId,
      username,
      email,
      role: ["registered"],
    });

  if (profileError) {
    return NextResponse.json(
      { success: false, message: profileError.message },
      { status: 500 }
    );
  }

  return NextResponse.json({
    success: true,
    message: "Registration successful!",
    user: { id: userId, email },
  });
}