"use client";

import { Fragment, useEffect, useState } from "react";
import { Dialog, Disclosure, Popover, Transition } from "@headlessui/react";
import {
  Bars3Icon,
  ChevronDownIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { useRouter } from "next/router";
import { isActiveLink, isSubMenuActive } from "@/helpers/navigation.helper";
import { NavItemType } from "@/interfaces/data.type";
import { useWebsite } from "@/contexts/WebsiteContext";
import SemnasPopover from "./SemnasPopover";
import MenuPopover from "./MenuPopover";

interface HeaderProps {
  navData: NavItemType[];
  bgColor: string;
  hoverColor: string;
  textColor: string;
  imageLink: string;
}

export default function Header({
  navData,
  bgColor,
  hoverColor,
  textColor,
  imageLink,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();
  const { currentWebsite } = useWebsite();

  const isActivePage = (pathname: string, href: string): boolean => {
    if (isActiveLink(pathname, href)) return true;

    if (pathname.includes("[tahun]")) {
      const pathWithoutYear = pathname.replace(/\/\[tahun\]/, "");
      if (pathWithoutYear === href) return true;
    }

    if (currentWebsite?.attributes.tahun) {
      const yearPath = `/${currentWebsite.attributes.tahun}${href}`;
      if (router.asPath === yearPath) return true;
    }

    return false;
  };

  const checkSubMenuActive = (
    pathname: string,
    navItem: NavItemType,
  ): boolean => {
    return isSubMenuActive(pathname, navItem, currentWebsite?.attributes.tahun);
  };

  const logoAlt =
    currentWebsite?.attributes.logo?.data?.attributes?.alternativeText ||
    `Semnas ${currentWebsite?.attributes.tahun || ""}`;

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-20`}
      style={{
        paddingTop: "12px",
        backgroundColor: bgColor,
        color: textColor,
        paddingBottom: "12px",
        transition: "padding 0.4s ease",
      }}
    >
      <nav
        className="flex items-center justify-between px-6 py-4 mx-auto max-w-7xl lg:px-8"
        aria-label="Global"
      >
        <Link href="/" className="flex lg:flex-1">
          <div className="-m-1.5 p-1.5">
            <span className="sr-only">Your Company</span>
            <img
              className="w-auto h-10"
              src={process.env.NEXT_PUBLIC_IMAGE_BASE_URL + imageLink}
              alt={logoAlt}
            />
          </div>
        </Link>
        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-base"
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="sr-only">Open main menu</span>
            <Bars3Icon className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>
        <Popover.Group className="hidden lg:flex lg:gap-x-10">
          {navData.map((item) =>
            item.attributes.is_parent ? (
              item.attributes.sub_menus.data.length === 0 &&
              item.attributes.href != null ? (
                //  Menu yang tidak punya submenu
                <Link
                  key={item.id}
                  href={`${
                    currentWebsite?.attributes.is_main
                      ? item.attributes.href
                      : "/" +
                        currentWebsite?.attributes.tahun +
                        item.attributes.href
                  }`}
                  className={`px-2 py-1 text-base relative overflow-hidden transition duration-300 group ${
                    isActivePage(router.asPath, item.attributes.href)
                      ? "rounded-md"
                      : ""
                  }`}
                  style={{
                    backgroundColor: isActivePage(
                      router.asPath,
                      item.attributes.href,
                    )
                      ? hoverColor
                      : bgColor,
                    color: textColor,
                  }}
                >
                  <span className="block w-1/3"></span>
                  <span className="block">{item.attributes.nama}</span>
                  <span
                    className="absolute inset-x-0 bottom-0 h-1 transition-transform transform scale-x-0 group-hover:scale-x-75"
                    style={{ backgroundColor: hoverColor }}
                  ></span>
                </Link>
              ) : (
                // Menu yang punya submenu
                <Popover key={item.id} className="relative">
                  <Popover.Button
                    className={`flex flex-row items-center px-2 py-1 text-base relative overflow-hidden transition duration-300 group ${
                      checkSubMenuActive(router.asPath, item)
                        ? "rounded-md"
                        : ""
                    }`}
                    style={{
                      backgroundColor: checkSubMenuActive(router.asPath, item)
                        ? hoverColor
                        : bgColor,
                      color: textColor,
                    }}
                  >
                    <span className="block w-1/3"></span>
                    <span className="block">{item.attributes.nama}</span>
                    <span
                      className="absolute inset-x-0 bottom-0 h-1 transition-transform transform scale-x-0 group-hover:scale-x-90"
                      style={{
                        backgroundColor: hoverColor,
                      }}
                    ></span>
                    <ChevronDownIcon
                      className={`ml-1 h-5 w-5 flex-none`}
                      style={{
                        color: checkSubMenuActive(router.asPath, item)
                          ? textColor
                          : "",
                      }}
                      aria-hidden="true"
                    />
                  </Popover.Button>

                  <Transition
                    as={Fragment}
                    enter="transition ease-out duration-200"
                    enterFrom="opacity-0 translate-y-1"
                    enterTo="opacity-100 translate-y-0"
                    leave="transition ease-in duration-150"
                    leaveFrom="opacity-100 translate-y-0"
                    leaveTo="opacity-0 translate-y-1"
                  >
                    {item.attributes.nama.toLowerCase() != "semnas" ? (
                      <Popover.Panel
                        className="absolute -left-8 top-full z-10 mt-3 w-screen max-w-md overflow-hidden rounded-3xl shadow-lg ring-1 ring-[#FFFBF3]"
                        style={{
                          backgroundColor: bgColor,
                        }}
                      >
                        <div className="p-4">
                          {item.attributes.sub_menus.data.map((subItem) => (
                            <MenuPopover
                              hoverColor={
                                currentWebsite?.attributes.palet_warna.data
                                  .attributes.highlight_color || "#FE973D"
                              }
                              textColor={
                                currentWebsite?.attributes.palet_warna.data
                                  .attributes.text_color || "#FFFFFF"
                              }
                              subItem={subItem}
                              bgColor={
                                currentWebsite?.attributes.palet_warna.data
                                  .attributes.background_color || "#f8f7f5"
                              }
                            />
                          ))}
                        </div>
                      </Popover.Panel>
                    ) : (
                      // Pop Over untuk menu SEMNAS di layar besar
                      <Popover.Panel
                        className="absolute -right-40 top-full z-10 mt-3 w-screen max-w-md overflow-hidden rounded-3xl shadow-lg ring-1 ring-[#FFFBF3]"
                        style={{
                          backgroundColor: bgColor,
                        }}
                      >
                        <div className="h-full p-4 overflow-y-auto xl:max-h-96">
                          {item.attributes.sub_menus.data.map((item) => (
                            <SemnasPopover
                              bgColor={bgColor}
                              textColor={textColor}
                              item={item}
                              highlight={hoverColor}
                            />
                          ))}
                        </div>
                      </Popover.Panel>
                    )}
                  </Transition>
                </Popover>
              )
            ) : null,
          )}
        </Popover.Group>
      </nav>

      <Dialog
        as="div"
        className="lg:hidden"
        open={mobileMenuOpen}
        onClose={setMobileMenuOpen}
      >
        <div className="fixed inset-0 z-10" />
        <Dialog.Panel
          className="rounded-3xl fixed top-0 bottom-15 right-0 z-40 w-full overflow-y-auto px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-[#FFFBF3] transition duration-300"
          style={{ backgroundColor: bgColor }}
        >
          <div className="flex items-center justify-between">
            <Link href="/" className="-m-1.5 p-1.5">
              <span className="sr-only">Your Company</span>
              <img
                className="w-auto h-10"
                src="/img/26/2026_logo+tulisanOrange.png"
                alt="Semnas 2026"
              />
            </Link>
            <button
              type="button"
              className="-m-2.5 rounded-md p-2.5 text-base"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="sr-only">Close menu</span>
              <XMarkIcon className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>
          <div className="flow-root mt-6">
            <div className="-my-6 divide-y divide-gray-500/10">
              <div className="py-6 space-y-2">
                {navData.map((item) =>
                  item.attributes.is_parent ? (
                    <Disclosure as="div" key={item.id} className="-mx-3">
                      {({ open }) => (
                        <>
                          {/*  Punya submenu layar kecil */}
                          {item.attributes.sub_menus.data.length > 0 ||
                          item.attributes.href == null ? (
                            <>
                              <Disclosure.Button
                                className={`flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base leading-7 overflow-y-auto font-montserrat transition duration-300`}
                                style={{
                                  backgroundColor: checkSubMenuActive(
                                    router.asPath,
                                    item,
                                  )
                                    ? hoverColor
                                    : "",
                                  color: textColor,
                                }}
                              >
                                {item.attributes.nama}
                                <ChevronDownIcon
                                  className={
                                    open
                                      ? "rotate-180 h-5 w-5 flex-none"
                                      : "h-5 w-5 flex-none"
                                  }
                                  aria-hidden="true"
                                />
                              </Disclosure.Button>
                              {item.attributes.sub_menus.data.length > 0 && (
                                <Disclosure.Panel className="mt-2 space-y-2">
                                  {item.attributes.sub_menus.data.map(
                                    (subItem) => (
                                      <Link
                                        key={subItem.id}
                                        href={subItem.attributes.href}
                                        className={`block rounded-lg py-2 pl-6 pr-3 text-sm leading-7 text-base font-montserrat transition duration-300`}
                                        onClick={() => setMobileMenuOpen(false)}
                                        style={{
                                          backgroundColor: isActivePage(
                                            router.asPath,
                                            subItem.attributes.href,
                                          )
                                            ? hoverColor
                                            : bgColor,
                                          color: textColor,
                                        }}
                                      >
                                        {subItem.attributes.nama}
                                      </Link>
                                    ),
                                  )}
                                </Disclosure.Panel>
                              )}
                            </>
                          ) : (
                            <>
                              <Link
                                href={item.attributes.href}
                                className={`flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base leading-7 font-montserrat transition duration-300 ${
                                  isActivePage(
                                    router.asPath,
                                    item.attributes.href,
                                  ) && "rounded-md"
                                }`}
                                style={{
                                  backgroundColor: isActivePage(
                                    router.asPath,
                                    item.attributes.href,
                                  )
                                    ? hoverColor
                                    : bgColor,
                                  color: textColor,
                                }}
                                onMouseOver={(e) => {
                                  e.currentTarget.style.backgroundColor =
                                    textColor;
                                  e.currentTarget.style.color = bgColor;
                                }}
                                onMouseLeave={(e) => {
                                  e.currentTarget.style.backgroundColor =
                                    isActivePage(
                                      router.asPath,
                                      item.attributes.href,
                                    )
                                      ? hoverColor
                                      : bgColor;
                                  e.currentTarget.style.color = textColor;
                                }}
                              >
                                {item.attributes.nama}
                              </Link>
                            </>
                          )}
                        </>
                      )}
                    </Disclosure>
                  ) : null,
                )}
              </div>
            </div>
          </div>
        </Dialog.Panel>
      </Dialog>
    </header>
  );
}
