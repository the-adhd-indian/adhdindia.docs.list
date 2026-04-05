import { Elysia } from "elysia";
import { supabase } from "../db/supabase";

export const authPlugin = (app: Elysia) =>
  app.derive(async ({ headers, set }) => {
    const authHeader = headers["authorization"];

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      set.status = 401;
      return { user: null };
    }

    const token = authHeader.split(" ")[1];
    const { data, error } = await supabase.auth.getUser(token);

    if (error || !data.user) {
      set.status = 401;
      return { user: null };
    }

    return { user: { ...data.user, token } };
  });

export const requireAuth = ({ user, set }: any) => {
  if (!user) {
    set.status = 401;
    return { success: false, message: "Unauthorized!" };
  }
};
