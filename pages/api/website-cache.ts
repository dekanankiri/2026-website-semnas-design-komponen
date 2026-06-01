import { cache, updateActivePathData } from "@/helpers/node-cache.helper";
import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method === "POST") {
    try {
      const { slug } = req.body;
      if (!slug) {
        return res.status(400).json({ error: "Slug is required" });
      }
      const isDataCached = cache.get("is_data_cached");
      if (!isDataCached) {
        await updateActivePathData();
      }
      if (slug == "main") {
        const websiteMain = await cache.get("website_main");
        const activePathsMain = await cache.get("active_paths_main");
        if (!websiteMain || !activePathsMain) {
          return res.status(404).json({ error: "Data not found" });
        }
        return res.status(200).json({ websiteMain, activePathsMain });
      } else {
        const data = cache.get(slug);
        if (!data) {
          return res.status(404).json({ error: "Data not found" });
        }
        return res.status(200).json({ data });
      }
    } catch (error) {
      console.error("Error fetching cached data:", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  } else {
    return res.status(405).json({ error: "Method Not Allowed" });
  }
}
