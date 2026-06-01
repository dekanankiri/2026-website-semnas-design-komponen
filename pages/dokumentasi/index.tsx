import { PageProps } from "@/interfaces/data.type";
import { GetStaticProps } from "next";
import { useWebsite } from "@/contexts/WebsiteContext";
import { useEffect } from "react";
import { getDokumentasiProps } from "@/helpers/static-page.helper";
import Dokumentasi from "@/components/Pages/Dokumentasi";
import { DokumentasiPageProps } from "@/interfaces/page-interface";

export const getStaticProps: GetStaticProps = getDokumentasiProps;

export default function index({
  website,
  navData,
  data,
}: DokumentasiPageProps) {
  const { setWebsiteData } = useWebsite();
  useEffect(() => {
    setWebsiteData(website, navData);
  }, [website, navData]);

  return <Dokumentasi data={data.attributes} />;
}
