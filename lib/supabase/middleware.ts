import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(
          cookiesToSet: {
            name: string;
            value: string;
            options?: CookieOptions;
          }[]
        ) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );

          response = NextResponse.next({ request });

          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const url = request.nextUrl;

  const isAuthPage =
    url.pathname.startsWith("/login") ||
    url.pathname.startsWith("/register") ||
    url.pathname.startsWith("/forgot-password");

  const isAdminArea = url.pathname.startsWith("/admin");
  const isDashArea = url.pathname.startsWith("/dashboard");

  // Unauthenticated user hitting protected areas → login
  if (!user && (isAdminArea || isDashArea)) {
    return NextResponse.redirect(new URL("/login", url));
  }

  // Authenticated user in a protected area → check role
  if (user && (isAdminArea || isDashArea)) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role,status")
      .eq("id", user.id)
      .single();

    if (!profile) {
      return NextResponse.redirect(new URL("/login", url));
    }

    if (profile.status === "suspended") {
      return NextResponse.redirect(new URL("/login", url));
    }

    if (isAdminArea && profile.role !== "admin") {
      return NextResponse.redirect(new URL("/dashboard", url));
    }

    if (isDashArea && profile.role === "admin") {
      return NextResponse.redirect(new URL("/admin", url));
    }
  }

  // Authenticated user trying to hit login/register → send home
  if (user && isAuthPage) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    const dest = profile?.role === "admin" ? "/admin" : "/dashboard";

    return NextResponse.redirect(new URL(dest, url));
  }

  return response;
}
