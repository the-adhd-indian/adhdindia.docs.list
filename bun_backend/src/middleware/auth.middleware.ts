import { Elysia } from "elysia";
import { supabase } from "../db/supabase";
import { hasPermission } from "../services/rbac.service";

export const authPlugin = (app: Elysia) =>
  app.derive(async ({ headers, set }) => {
    const authHeader = headers["authorization"];

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      set.status = 401;
      return { user: null };
    }

    const token = authHeader.split(" ")[1];
    
    // Validate JWT
    const { data: authData, error: authError } = 
      await supabase.auth.getUser(token);

    if (authError || !authData.user) {
      set.status = 401;
      return { user: null };
    }


    // Get your application's user
    const { data: appUser, error: userError } = 
      await supabase
        .from("users")
        .select("*")
        .eq("id", authData.user.id)
        .single();
      
    if (userError || !appUser) {
      set.status = 401;
      return { user: null };
    }

    return { 
      user: { 
        ...appUser, 
        token,
      }, 
    };
  });

export const requireAuth = ({ user, set }: any) => {
  if (!user?.id) {
    set.status = 401;
    return { success: false, message: "Unauthorized!" };
  }
};

export const requirePermission = 
  (permissionCode: string) =>
  async ({ user, set }: any) => {
    if (!user?.id) {
      set.status = 401;
      return { 
        success: false, 
        message: "Unauthorized!",
      };
    }

    const allowed = await hasPermission(
      user.user_code, 
      permissionCode
    );

    if (!allowed) {
      set.status = 403;
      return { 
        success: false, 
        message: "Forbidden!",
      };
    }
};