import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // 1. Capturamos la cookie segura que creamos en el Login
  const role = request.cookies.get("auth_role")?.value;
  const url = request.nextUrl.clone();

  // 2. Si el usuario intenta acceder a cualquier ruta dentro de /admin
  if (url.pathname.startsWith("/admin")) {
    // Si la cookie no existe o su valor no es estrictamente 'ADMIN'
    if (role !== "ADMIN") {
      console.log(`[MIDDLEWARE] Acceso bloqueado a /admin. Rol detectado: ${role || "Ninguno"}`);
      
      // Redirigimos al intruso inmediatamente a la página de login
      url.pathname = "/login";
      return NextResponse.redirect(url);
    }
  }

  // Si es ADMIN o es una ruta pública, lo dejamos pasar sin problemas
  return NextResponse.next();
}

// 3. CONFIGURACIÓN DEL FILTRO: Especificamos exactamente qué rutas vigilar
export const config = {
  // Vigila /admin y absolutamente cualquier subcarpeta o formulario dentro de él
  matcher: ["/admin/:path*"],
};