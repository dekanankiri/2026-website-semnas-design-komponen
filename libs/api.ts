import { CallForPaperData, EventData, SeksiData } from "@/interfaces";
import {
  Artikel,
  JadwalKegiatan,
  Penulis,
  SeminarPanelResponse,
} from "@/interfaces/seminar-panel-interface";
import { TimelineDataResponse } from "@/interfaces/timeline-interface";
import { FaqResponse } from "@/interfaces/faq-interface";
import {
  NavItemType,
  PathType,
  SubMenuType,
  Website,
} from "@/interfaces/data.type";
import { Speakers, SpeakersData } from "@/interfaces/speaker-interface";
import { DokumentasiData } from "@/interfaces/dokumentasi-interface";
import { HeroData, HeroResponse } from "@/interfaces/hero-interface";

export const API_URL = process.env.API_URL;
export const TOKEN = process.env.API_TOKEN;

export const fetchAllActiveWebsites = async (): Promise<Website[]> => {
  const res = await fetch(`${API_URL}/websites?filters[is_active][$eq]=true`, {
    headers: {
      Authorization: `Bearer ${TOKEN}`,
    },
  });
  const data = await res.json();
  return data.data;
};

export const fetchAllWebsiteNonMain = async (): Promise<Website[]> => {
  const res = await fetch(
    `${API_URL}/websites?filters[is_main][$eq]=false&populate=tema&sort[tahun]=desc&filters[is_active][$eq]=true`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    }
  );
  const data = await res.json();
  return data.data;
};

export const fetchWebsitesNonMain = async (year: string) => {
  const res = await fetch(
    `${API_URL}/websites?filters[is_mainDev][$eq]=false&filters[tahun][$lt]=${year}&populate=tema&sort[tahun]=desc&pagination[limit]=4`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    }
  );
  const data = await res.json();
  return data.data;
};

export const fetchMainWebsite = async (): Promise<Website> => {
  //static page 2026
  const res = await fetch(
    `${API_URL}/websites?filters[tahun][$eq]=2026&populate[1]=palet_warna&populate[2]=beranda_sections&populate[3]=logo`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    }
  );
  const data = await res.json();
  return data.data[0];
};

export const fetchWebsiteByYear = async (year: string): Promise<Website> => {
  const res = await fetch(
    `${API_URL}/websites?filters[tahun][$eq]=${year}&populate[1]=palet_warna&populate[2]=beranda_sections&populate[3]=logo`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    }
  );
  const data = await res.json();
  return data.data[0];
};

export const fetchDataMenu = async (year: string): Promise<NavItemType[]> => {
  const res = await fetch(
    `${API_URL}/sections?populate=sub_menus&filters[websites][tahun][$eq]=${year}&filters[is_parent][$eq]=true&filters[is_active][$eq]=true&sort[urutan]=asc`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    }
  );
  const data = await res.json();

  // Filter active items
  const filteredByActive = data.data.map((item: NavItemType) => ({
    ...item,
    attributes: {
      ...item.attributes,
      sub_menus: {
        data: item.attributes.sub_menus.data.filter(
          (subItem) => subItem.attributes.is_active
        ),
      },
    },
  }));

  // Filter by year (fixed implementation)
  const filteredByYear = filteredByActive
    .filter((item: NavItemType) => {
      const yearActive = item.attributes.tahun_aktif
        ? Array.isArray(item.attributes.tahun_aktif)
          ? item.attributes.tahun_aktif.includes(year)
          : false
        : true;
      return yearActive;
    })
    .map((item: NavItemType) => ({
      ...item,
      attributes: {
        ...item.attributes,
        sub_menus: {
          data: item.attributes.sub_menus.data.filter((subItem) => {
            const yearActive = subItem.attributes.tahun_aktif
              ? Array.isArray(subItem.attributes.tahun_aktif)
                ? subItem.attributes.tahun_aktif.includes(year)
                : false
              : true;
            return yearActive;
          }),
        },
      },
    }));

  // Fetch semnas child data
  const semnasChild = await fetchWebsitesNonMain(year);

  // Add semnas children to filtered results
  const resultWithSemnas = filteredByYear.map((item: NavItemType) => {
    if (item.attributes.nama.toLowerCase() === "semnas") {
      const updatedItem = { ...item };

      semnasChild.forEach((childItem: any) => {
        const tempData: SubMenuType = {
          id: childItem.id, // Use childItem.id instead of item.id
          attributes: {
            nama: `Semnas ${childItem.attributes.tahun}`,
            href: `/${childItem.attributes.tahun}`,
            is_active: childItem.attributes.is_active,
            description:
              childItem.attributes.tema?.data?.attributes?.tema || "",
          },
        };
        updatedItem.attributes.sub_menus.data.push(tempData);
      });

      return updatedItem;
    }
    return item;
  });

  return resultWithSemnas;
};

export const fetchAllActivePath = async (): Promise<PathType[]> => {
  const res = await fetch(
    `${API_URL}/sections?populate=websites&filters[is_active][$eq]=true`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    }
  );
  const data = await res.json();

  return data.data;
};

export const fetchCallForPaperContent = async (
  year: string
): Promise<CallForPaperData> => {
  const res = await fetch(
    `${API_URL}/call-for-papers?filters[website_id][tahun][$eq]=${year}&populate=*`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    }
  );

  const data = await res.json();
  return data.data[0];
};

export const fetchAllPanitia = async (year: string): Promise<SeksiData> => {
  const res = await fetch(
    `${API_URL}/seksis?filters[website][tahun][$eq]=${year}&populate=*`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    }
  );

  const data = await res.json();

  return data.data[0];
};
export const fetchAllActivePathByYear = async (
  year: string
): Promise<PathType[]> => {
  const res = await fetch(
    `${API_URL}/sections?filters[is_active][$eq]=true&filters[websites][tahun][$eq]=${year}`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    }
  );
  const data = await res.json();
  return data.data;
};

export async function fetchDataCached(url: string, body: object) {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error("Failed to fetch Data cached");
  }
  return response.json();
}

export const fetchTimelines = async (
  year: string
): Promise<TimelineDataResponse> => {
  const response = await fetch(
    `${API_URL}/timelines?filters[website_id][$eq]=${year}&populate=*`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    }
  );

  const data: TimelineDataResponse = await response.json();

  return data;
};

export const fetchFAQs = async (year: string): Promise<FaqResponse> => {
  const res = await fetch(
    `${API_URL}/faqs?filters[website_id][tahun][$eq]=${year}&populate=*`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    }
  );

  const data = await res.json();
  return data;
};

export const fetchHeroes = async (year: string): Promise<HeroData[]> => {
  const res = await fetch(
    `${API_URL}/heroes?filters[website_id][tahun][$eq]=${year}&populate=*`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    }
  );

  const response = (await res.json()) as HeroResponse;

  return response.data || [];
};

export const fetchSeminarPanel = async (
  year: string
): Promise<SeminarPanelResponse> => {
  const response = await fetch(
    `${API_URL}/seminar-panels?filters[website_id][$eq]=${year}&populate[susunan_acara]=*&populate[pedoman_peserta]=*`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    }
  );

  const data: SeminarPanelResponse = await response.json();
  return data;
};

export const fetchJadwalKegiatan = async (
  year: string
): Promise<JadwalKegiatan[]> => {
  const res = await fetch(
    `${API_URL}/jadwal-presentasis??filters[website_id][$eq]=${year}&populate[artikel][populate]=penulis`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    }
  );

  const data = await res.json();
  return data.data;
};

export const fetchSpeakers = async (year: string): Promise<SpeakersData> => {
  const res = await fetch(
    `${API_URL}/speakers?filters[website][tahun][$eq]=${year}&populate[keynote_speaker][populate]=gambar&populate[invited_speaker][populate]=gambar&populate[moderator][populate]=gambar`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    }
  );

  const data = await res.json();
  return data.data[0];
};

export const fetchDokumentasi = async (
  year: string
): Promise<DokumentasiData> => {
  const res = await fetch(
    `${API_URL}/dokumentasis?filters[website][tahun][$eq]=${year}&populate[best_paper][populate]=artikel&populate[video][populate]=video`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    }
  );

  const data = await res.json();
  return data.data[0];
};

export const fetchEvents = async (year: string): Promise<EventData> => {
  const res = await fetch(
    `${API_URL}/events?filters[website][tahun][$eq]=${year}&populate[kegiatan][populate]=gambar`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    }
  );

  const data = await res.json();

  return data.data[0];
};
