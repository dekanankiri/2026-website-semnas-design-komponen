import { JadwalKegiatanProps } from "@/interfaces";
import {
  fetchAllPanitia,
  fetchAllWebsiteNonMain,
  fetchCallForPaperContent,
  fetchDataMenu,
  fetchDokumentasi,
  fetchEvents,
  fetchJadwalKegiatan,
  fetchMainWebsite,
  fetchSeminarPanel,
  fetchSpeakers,
  fetchTimelines,
  fetchWebsiteByYear,
  fetchFAQs,
  fetchHeroes,
} from "@/libs/api";
import { NavItemType, Website } from "@/interfaces/data.type";
import { GetStaticPaths, GetStaticProps } from "next";

export const getStaticPropsHelper: GetStaticProps = async () => {
  const mainWebsite = await fetchMainWebsite();
  const navData = await fetchDataMenu(mainWebsite.attributes.tahun);
  return {
    props: {
      website: mainWebsite,
      navData,
    },
  };
};

export const getStaticPropsWebsiteNonMainHelper: GetStaticProps = async (
  context
) => {
  const { tahun } = context.params!;
  const website = await fetchWebsiteByYear(tahun as string);
  const navData = await fetchDataMenu(tahun as string);

  return {
    props: {
      website,
      navData,
    },
  };
};

export const getStaticPathsWebsiteNonMainHelper: GetStaticPaths = async () => {
  let years: string[] = [];
  const respon: Website[] = await fetchAllWebsiteNonMain();
  if (respon) {
    respon.map((item) => {
      years.push(item.attributes.tahun);
    });
  }
  const paths = years.map((year) => ({
    params: { tahun: year },
  }));
  return {
    paths,
    fallback: false,
  };
};

export const getCallForPaperStaticProps: GetStaticProps = async () => {
  const mainWebsite = await fetchMainWebsite();
  const navData = await fetchDataMenu(mainWebsite.attributes.tahun);
  const data = await fetchCallForPaperContent(mainWebsite.attributes.tahun);

  return {
    props: {
      website: mainWebsite,
      navData,
      data: data,
    },
  };
};

export const getInactiveCallForPaperStaticProps: GetStaticProps = async (
  context
) => {
  const { tahun } = context.params!;
  const website = await fetchWebsiteByYear(tahun as string);
  const navData = await fetchDataMenu(tahun as string);
  const data = await fetchCallForPaperContent(tahun as string);

  return {
    props: {
      website,
      navData,
      data: data,
    },
  };
};

export const getPanitiaMainStaticProps: GetStaticProps = async (context) => {
  const mainWebsite = await fetchMainWebsite();
  const navData = await fetchDataMenu(mainWebsite.attributes.tahun);
  const data = await fetchAllPanitia(mainWebsite.attributes.tahun);

  return {
    props: {
      website: mainWebsite,
      navData,
      data: data,
    },
  };
};

export const getPanitiaInactiveStaticProps: GetStaticProps = async (
  context
) => {
  const { tahun } = context.params!;
  const website = await fetchWebsiteByYear(tahun as string);
  const navData = await fetchDataMenu(tahun as string);
  const data = await fetchAllPanitia(tahun as string);

  return {
    props: {
      website,
      navData,
      data: data,
    },
  };
};

export const getSeminarPanelStaticProps: GetStaticProps = async () => {
  const mainWebsite = await fetchMainWebsite();
  const navData = await fetchDataMenu(mainWebsite.attributes.tahun);
  const data = await fetchSeminarPanel(mainWebsite.attributes.tahun);
  const jadwalKegiatanData = await fetchJadwalKegiatan(
    mainWebsite.attributes.tahun
  );

  return {
    props: {
      website: mainWebsite,
      navData,
      data: data?.data?.[0] ?? null,
      jadwalKegiatan: jadwalKegiatanData ?? [],
    },
  };
};

export const getInactiveSeminarPanelStaticProps: GetStaticProps = async (
  context
) => {
  const { tahun } = context.params!;
  const website = await fetchWebsiteByYear(tahun as string);
  const navData = await fetchDataMenu(tahun as string);
  const data = await fetchSeminarPanel(tahun as string);

  return {
    props: {
      website,
      navData,
      data: data?.data?.[0] ?? null,
    },
  };
};

export const getBerandaTimelineKegiatanProps: GetStaticProps = async () => {
  const mainWebsite = await fetchMainWebsite();
  const navData = await fetchDataMenu(mainWebsite.attributes.tahun);
  const data = await fetchTimelines(mainWebsite.attributes.tahun);
  const speakersData = await fetchSpeakers(mainWebsite.attributes.tahun);
  const events = await fetchEvents(mainWebsite.attributes.tahun);
  const heroData = await fetchHeroes(mainWebsite.attributes.tahun);

  return {
    props: {
      website: mainWebsite,
      navData,
      data,
      speakersData,
      events,
      heroData,
    },
  };
};

export const getInactiveBerandaTimelineKegiatanStaticProps: GetStaticProps =
  async (context) => {
    const { tahun } = context.params!;
    const website = await fetchWebsiteByYear(tahun as string);
    const navData = await fetchDataMenu(tahun as string);
    const data = await fetchTimelines(tahun as string);
    const speakersData = await fetchSpeakers(tahun as string);
    const events = await fetchEvents(tahun as string);
    const heroData = await fetchHeroes(tahun as string);
    return {
      props: {
        website,
        navData,
        data,
        speakersData,
        events,
        heroData,
      },
    };
  };

export const getJadwalKegiatanStaticProps: GetStaticProps<
  JadwalKegiatanProps
> = async () => {
  const mainWebsite = await fetchMainWebsite();
  const navData = await fetchDataMenu(mainWebsite.attributes.tahun);
  const data = await fetchJadwalKegiatan(mainWebsite.attributes.tahun);

  return {
    props: {
      website: mainWebsite,
      navData,
      data,
    },
  };
};

export const getInactiveJadwalKegiatanStaticProps: GetStaticProps = async (
  context
) => {
  const { tahun } = context.params!;
  const website = await fetchWebsiteByYear(tahun as string);
  const navData = await fetchDataMenu(tahun as string);
  const data = await fetchCallForPaperContent(tahun as string);

  return {
    props: {
      website,
      navData,
      data: data,
    },
  };
};

export const getDokumentasiProps: GetStaticProps = async () => {
  const mainWebsite = await fetchMainWebsite();
  const navData = await fetchDataMenu(mainWebsite.attributes.tahun);
  const data = await fetchDokumentasi(mainWebsite.attributes.tahun);

  return {
    props: {
      website: mainWebsite,
      navData,
      data,
    },
  };
};

export const getInactiveDokumentasiProps: GetStaticProps = async (context) => {
  const { tahun } = context.params!;
  const website = await fetchWebsiteByYear(tahun as string);
  const navData = await fetchDataMenu(tahun as string);
  const data = await fetchDokumentasi(tahun as string);

  return {
    props: {
      website,
      navData,
      data,
    },
  };
};

export const getFAQStaticProps: GetStaticProps = async () => {
  const mainWebsite = await fetchMainWebsite();
  const navData = await fetchDataMenu(mainWebsite.attributes.tahun);
  const faqData = await fetchFAQs(mainWebsite.attributes.tahun);

  return {
    props: {
      website: mainWebsite,
      navData,
      faqData,
    },
  };
};

export const getInactiveFAQStaticProps: GetStaticProps = async (context) => {
  const { tahun } = context.params!;
  const website = await fetchWebsiteByYear(tahun as string);
  const navData = await fetchDataMenu(tahun as string);
  const faqData = await fetchFAQs(tahun as string);

  return {
    props: {
      website,
      navData,
      faqData,
    },
  };
};
