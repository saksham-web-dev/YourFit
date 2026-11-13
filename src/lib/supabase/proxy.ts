import { createServerClient } from "@supabase/ssr";

export function createProxySupabaseClient(cookieHeader: string) {
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          const cookies: { name: string; value: string }[] = [];
          cookieHeader.split(";").forEach((cookie) => {
            const [name, ...rest] = cookie.trim().split("=");
            if (name && rest.length) {
              cookies.push({ name, value: rest.join("=") });
            }
          });
          return cookies;
        },
      },
    }
  );
}