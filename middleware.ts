import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { fetchDataCached } from "./libs/api";

export const runtime = "nodejs";

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|static|img|api).*)"],
};

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Izinkan root
  if (pathname === "/") {
    return NextResponse.next();
  }

  const baseUrl =
    process.env.NEXT_PUBLIC_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");
  const apiUrl = `${baseUrl}/api/website-cache`;

  try {
    const yearInPath = pathname.split("/")[1];

    // Jika route dengan tahun
    if (yearInPath && /^\d{4}$/.test(yearInPath)) {
      const { data: activePaths } = await fetchDataCached(apiUrl, {
        slug: `active_paths_${yearInPath}`,
      });

      // Fallback jika data tidak ada
      if (!activePaths) {
        return NextResponse.next();
      }

      if (activePaths.includes(pathname)) {
        return NextResponse.next();
      }

      return NextResponse.rewrite(new URL("/404", request.url));
    }

    // Route tanpa tahun
    const { websiteMain, activePathsMain } = await fetchDataCached(apiUrl, {
      slug: `main`,
    });

    // Fallback jika data NULL atau API return 404
    if (!websiteMain || !activePathsMain) {
      return NextResponse.next();
    }

    const releaseDate = new Date(websiteMain.attributes.tanggal_release);
    const currentDate = new Date();

    if (pathname !== "/coming-soon") {
      if (currentDate < releaseDate) {
        return NextResponse.redirect(new URL("/coming-soon", request.url));
      }
      if (activePathsMain.includes(pathname)) {
        return NextResponse.next();
      }
      return NextResponse.rewrite(new URL("/404", request.url));
    } else {
      if (currentDate >= releaseDate) {
        return NextResponse.redirect(new URL("/", request.url));
      }
      return NextResponse.next();
    }
  } catch (error) {
    console.error("Error in middleware:", error);
    return NextResponse.next(); // Jangan redirect 404 saat error
  }
}
