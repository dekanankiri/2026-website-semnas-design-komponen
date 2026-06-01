import { GetStaticProps } from "next";
import { useWebsite } from "@/contexts/WebsiteContext";
import { useEffect } from "react";
import { getPanitiaMainStaticProps } from "@/helpers/static-page.helper";
import Panitia from "@/components/Pages/Panitia";
import { PanitiaProps } from "@/interfaces/page-interface";

export const getStaticProps: GetStaticProps = getPanitiaMainStaticProps;

export default function index({ website, navData, data }: PanitiaProps) {
  const { setWebsiteData } = useWebsite();

  useEffect(() => {
    setWebsiteData(website, navData);
  }, [website, navData]);

  return <Panitia data={data} />;
}
