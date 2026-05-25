import { News } from "@/types";

export const GetNews = async () => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API}/api/news`, {
      method: "GET",
      cache: "no-cache",
    });

    const json = await res.json();

    // Response format: { statusCode: 200, message: "...", data: [...] }
    if (json.statusCode >= 400 || !json.data) {
      return null;
    }

    return json.data as News[];
  } catch (error) {
    return null;
  }
};
