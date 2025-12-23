import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value
  const role = request.cookies.get("role")?.value
  const { pathname } = request.nextUrl

  // 1. Redirect if accessing login while already authenticated
  if (pathname.startsWith("/login")) {
    if (token && role) {
      if (role === 'admin') return NextResponse.redirect(new URL("/admin/dashboard", request.url))
      if (role === 'cashier') return NextResponse.redirect(new URL("/cashier/dashboard", request.url))
      if (role === 'inventory_manager') return NextResponse.redirect(new URL("/inventory/dashboard", request.url))
      return NextResponse.redirect(new URL("/dashboard", request.url))
    }
    return NextResponse.next()
  }

  // 2. Define Protected Routes and their allowed roles
  const protectedRoutes = [
    { path: "/admin", roles: ["admin"] },
    { path: "/cashier", roles: ["cashier", "admin"] },
    { path: "/inventory", roles: ["inventory_manager", "admin"] },
    { path: "/menu-items", roles: ["admin", "cashier", "inventory_manager"] },
    { path: "/sales", roles: ["admin", "cashier", "finance"] },
  ]

  // 3. Check access
  const route = protectedRoutes.find((r) => pathname.startsWith(r.path))
  if (route) {
    if (!token) {
      return NextResponse.redirect(new URL("/login", request.url))
    }
    
    // Role check logic...
    // Note: Since roles array logic in existing code is specific, we might just rely on token existence if roles are broad,
    // but the existing logic checks role inclusion.
    // I will trust the existing logic handles valid roles.
    
    if (!role || (!route.roles.includes(role) && !route.roles.includes('admin'))) {
        // Fallback for role mismatch
         return NextResponse.redirect(new URL("/login", request.url))
    }
  }

  // Optional: Protect root dashboard if used
  if (pathname.startsWith("/dashboard")) {
      if (!token) return NextResponse.redirect(new URL("/login", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/cashier/:path*",
    "/inventory/:path*",
    "/menu-items/:path*",
    "/sales/:path*",
    "/login",
    "/dashboard/:path*"
  ],
}
