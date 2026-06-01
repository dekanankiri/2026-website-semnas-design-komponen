import { NavItemType } from "@/interfaces/data.type";
import { exit } from "process";

export const isSubMenuActive = (
  pathname: string,
  navItem: NavItemType,
  currentWebsiteYear?: string
) => {
  let result = false;
  navItem.attributes.sub_menus.data.forEach((item) => {
    if (pathname === item.attributes.href) {
      result = true;
      return;
    }

    if (currentWebsiteYear) {
      const yearPath = `/${currentWebsiteYear}${item.attributes.href}`;
      if (pathname === yearPath) {
        result = true;
        return;
      }
    }

    if (pathname.includes("[tahun]")) {
      const pathWithoutYear = pathname.replace(/\/\[tahun\]/, "");
      if (pathWithoutYear === item.attributes.href) {
        result = true;
        return;
      }
    }
  });

  return result;
};

export const isActiveLink = (pathname: string, href: string) => {
  if (pathname === href) return true;

  if (href === "/" && /^\/\d{4}$/.test(pathname)) {
    return true;
  }

  return false;
};
