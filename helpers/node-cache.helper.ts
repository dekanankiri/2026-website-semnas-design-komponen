import {
  fetchAllActivePathByYear,
  fetchAllActiveWebsites,
  fetchMainWebsite,
} from "@/libs/api";
import { Website } from "@/interfaces/data.type";
import NodeCache from "node-cache";

export const cache = new NodeCache({ stdTTL: 0 });
// inisiasi node cache dengan stdl 0, artinya tidak punya kadaluwarsa

export const updateActivePathData = async () => {
  const websites: Website[] = await fetchAllActiveWebsites();
  let result = [];
  websites.map(async (website) => {
    const websitePaths = await fetchAllActivePathByYear(
      website.attributes.tahun,
    );
    if (website.attributes.is_main) {
      const website = await fetchMainWebsite();
      if (website) {
        cache.set("website_main", website);
      }
      result = websitePaths
        .map((item) => item.attributes.href)
        .filter((href): href is string => typeof href === "string");
      result.push("/");
      result.length > 0 && cache.set(`active_paths_main`, result);
    } else {
      const websitePathsFilter = websitePaths.filter(
        (item) => item.attributes.href,
      );
      result = websitePathsFilter.map(
        (item) => "/" + website.attributes.tahun + item.attributes.href,
      );
      result.push("/" + website.attributes.tahun);
      result.length > 0 &&
        cache.set(`active_paths_${website.attributes.tahun}`, result);
    }
    cache.set("is_data_cached", true);
  });
};

export const tryToGetDataNodeCache = async () => {
  const data = await cache.get("active_paths_2023");
  return data;
};
