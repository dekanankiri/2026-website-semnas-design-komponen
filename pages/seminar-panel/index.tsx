import { GetStaticProps } from "next";
import { getSeminarPanelStaticProps } from "@/helpers/static-page.helper";
import { useWebsite } from "@/contexts/WebsiteContext";
import { useEffect } from "react";
import { SeminarPanelProps } from "@/interfaces/page-interface";
import SeminarPanel from "@/components/Pages/SeminarPanel";

export const getStaticProps: GetStaticProps = getSeminarPanelStaticProps;

export default function SeminarPanelPage({
  website,
  navData,
  data,
  jadwalKegiatan,
}: SeminarPanelProps) {
  const { setWebsiteData } = useWebsite();
  useEffect(() => {
    setWebsiteData(website, navData);
  }, [website, navData]);

  return <SeminarPanel data={data} jadwalKegiatan={jadwalKegiatan} />;
}
