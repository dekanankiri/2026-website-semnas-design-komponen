import { GetStaticProps } from "next";
import { useEffect } from "react";
import { useWebsite } from "@/contexts/WebsiteContext";
import { getBerandaTimelineKegiatanProps } from "@/helpers/static-page.helper";
import Beranda from "@/components/Pages/Beranda";
import { BerandaTimelineProps } from "@/interfaces/page-interface";

export const getStaticProps: GetStaticProps = getBerandaTimelineKegiatanProps;

const Home = ({
  website,
  navData,
  data,
  speakersData,
  events,
  heroData,
}: BerandaTimelineProps) => {
  const { setWebsiteData } = useWebsite();

  useEffect(() => {
    setWebsiteData(website, navData);
  }, [website, navData]);

  return (
    <Beranda
      events={events}
      data={data}
      speakers={speakersData}
      heroData={heroData}
    />
  );
};

export default Home;
