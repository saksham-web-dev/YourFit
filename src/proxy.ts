import { NextRequest, NextResponse } from "next/server";
import { createProxySupabaseClient } from "@/lib/supabase/proxy";

export async function proxy(request: NextRequest) {
  const supabase = createProxySupabaseClient(
    request.headers.get("cookie") || ""
  );

  const { data: { session } } = await supabase.auth.getSession();

  const response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  if (session) {
    response.headers.set("x-user-id", session.user.id);
    response.headers.set("x-user-email", session.user.email || "");
  }

  return response;
}