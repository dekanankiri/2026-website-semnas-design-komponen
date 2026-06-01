// components/Layout.tsx
import Header from "./Header/Header";
import Footer from "./Footer/Footer";
import React from "react";
import Head from "next/head";
import ScrollToTopButton from "./ScrollToTop";
import { useWebsite } from "@/contexts/WebsiteContext";

interface AuxProps {
  children: React.ReactNode;
  title: string;
  bgColor: string;
  textColor: string;
  hoverColor: string;
  borderColor: string;
}

export default function Layout({
  children,
  title,
  bgColor,
  hoverColor,
  borderColor,
  textColor,
}: AuxProps) {
  const { currentWebsite, navData } = useWebsite();
  const webTitle = title === "COMING SOON" 
    ? `SEMNAS 2026 | ${title}` 
    : `SEMNAS ${currentWebsite?.attributes?.tahun || "2026"} | ${title}`;
  const imageLink =
    currentWebsite?.attributes?.logo?.data?.attributes?.url || "";
  const webYear = currentWebsite?.attributes?.tahun || "2026";

  if (title !== "COMING SOON" && (!currentWebsite || navData?.length == 0)) {
    return (
      <div
        className="flex items-center justify-center w-screen h-screen"
        style={{ backgroundColor: bgColor }}
      >
        <p style={{ color: textColor }}>Loading...</p>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>{webTitle}</title>
        <meta charSet="utf-8" />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      </Head>

      {title !== "COMING SOON" && (
        <Header
          navData={navData ? navData : []}
          bgColor={bgColor}
          hoverColor={hoverColor}
          textColor={textColor}
          imageLink={imageLink}
        />
      )}
      <main style={{ color: textColor, backgroundColor: bgColor }}>
        {children}
      </main>
      <ScrollToTopButton
        bgColor={bgColor}
        hoverColor={hoverColor}
        textColor={textColor}
      />
      {title !== "COMING SOON" && (
        <Footer
          imageLink={imageLink}
          webYear={webYear}
        />
      )}
    </>
  );
}
