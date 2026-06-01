import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|static|img|api).*)"],
};

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (pathname === "/") {
    return NextResponse.next();
  }

  const API_URL = process.env.API_URL;
  const TOKEN = process.env.API_TOKEN;

  if (!API_URL || !TOKEN) {
    return NextResponse.next();
  }

  try {
    const yearInPath = pathname.split("/")[1];

    // Route dengan tahun (misal /2024/...)
    if (yearInPath && /^\d{4}$/.test(yearInPath)) {
      const res = await fetch(
        `${API_URL}/sections?filters[is_active][$eq]=true&filters[websites][tahun][$eq]=${yearInPath}`,
        { headers: { Authorization: `Bearer ${TOKEN}` } }
      );
      if (!res.ok) return NextResponse.next();
      const data = await res.json();
      const activePaths: string[] = data.data
        .filter((item: any) => item.attributes?.href)
        .map((item: any) => `/${yearInPath}${item.attributes.href}`);
      activePaths.push(`/${yearInPath}`);

      if (activePaths.includes(pathname)) {
        return NextResponse.next();
      }
      return NextResponse.rewrite(new URL("/404", request.url));
    }

    // Route utama (tanpa tahun)
    const websiteRes = await fetch(
      `${API_URL}/websites?filters[tahun][$eq]=2026&populate[1]=palet_warna&populate[2]=beranda_sections&populate[3]=logo`,
      { headers: { Authorization: `Bearer ${TOKEN}` } }
    );
    if (!websiteRes.ok) return NextResponse.next();
    const websiteData = await websiteRes.json();
    const websiteMain = websiteData.data?.[0];

    if (!websiteMain) return NextResponse.next();

    const releaseDate = new Date(websiteMain.attributes.tanggal_release);
    const currentDate = new Date();

    if (pathname !== "/coming-soon") {
      if (currentDate < releaseDate) {
        return NextResponse.redirect(new URL("/coming-soon", request.url));
      }

      const sectionsRes = await fetch(
        `${API_URL}/sections?filters[is_active][$eq]=true&filters[websites][tahun][$eq]=2026`,
        { headers: { Authorization: `Bearer ${TOKEN}` } }
      );
      if (!sectionsRes.ok) return NextResponse.next();
      const sectionsData = await sectionsRes.json();
      const activePathsMain: string[] = sectionsData.data
        .filter((item: any) => item.attributes?.href)
        .map((item: any) => item.attributes.href as string);
      activePathsMain.push("/");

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
    return NextResponse.next();
  }
}
