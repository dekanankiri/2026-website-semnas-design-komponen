import { useEffect } from "react";
import { GetStaticProps } from "next";
import { useWebsite } from "@/contexts/WebsiteContext";
import { getCallForPaperStaticProps } from "@/helpers/static-page.helper";
import { CallForPaperProps } from "@/interfaces/page-interface";
import CallForPaper from "@/components/Pages/CallForPaper";

export const getStaticProps: GetStaticProps = getCallForPaperStaticProps;

export default function index({ website, navData, data }: CallForPaperProps) {
  const { setWebsiteData } = useWebsite();
  useEffect(() => {
    setWebsiteData(website, navData);
  }, [website, navData]);

  return <CallForPaper data={data} />;
}
