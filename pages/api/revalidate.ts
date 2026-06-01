import { cache, updateActivePathData } from "@/helpers/node-cache.helper";
import { fetchAllWebsiteNonMain } from "@/libs/api";
import { Website } from "@/interfaces/data.type";
import type { NextApiRequest, NextApiResponse } from "next";

//  do: saat api di hit, update cache yang ada di server
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method === "POST") {
    try {
      cache.flushAll(); // menghapus semua data cache
      await updateActivePathData();
      const pathArray = [
        "/",
        "/panitia",
        "/call-for-paper",
        "/seminar-paralel",
        "/faq",
        "/dokumentasi",
      ];
      await Promise.all(pathArray.map((item) => res.revalidate(item)));
      const allPrevYear: Website[] = await fetchAllWebsiteNonMain();
      if (allPrevYear) {
        await Promise.all(
          allPrevYear.map(async (item: Website) => {
            await res.revalidate(`/${item.attributes.tahun}`);
            await Promise.all(
              pathArray
                .slice(1)
                .map((path) =>
                  res.revalidate(`/${item.attributes.tahun}${path}`),
                ),
            );
          }),
        );
      }
      return res.status(200).json({ revalidated: true });
    } catch (err) {
      console.error("Error revalidating:", err);
      return res.status(500).send("Error revalidating");
    }
  } else {
    return res.status(405).send("Method Not Allowed");
  }
}
