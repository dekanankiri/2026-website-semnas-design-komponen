import { GetStaticProps } from "next";
import { useWebsite } from "@/contexts/WebsiteContext";
import { useEffect } from "react";
import { getFAQStaticProps } from "@/helpers/static-page.helper";
import { FaqProps } from "@/interfaces/page-interface";
import Faq from "@/components/Pages/Faq";

export const getStaticProps: GetStaticProps = getFAQStaticProps;

export default function index({ website, navData, faqData }: FaqProps) {
  const { setWebsiteData } = useWebsite();

  useEffect(() => {
    setWebsiteData(website, navData);
  }, [website, navData]);

  return <Faq faqData={faqData} />;
}
