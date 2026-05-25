import { SchoolLib } from "@/types";

export const GetSchoolLib = async () => {
  try {
    const res = await fetch(`${process.env.API_URL}/api/auth/schools`, {
      method: "GET",
      cache: "no-cache",
    });

    const json = await res.json();

    // Response format: { statusCode: 200, message: "...", data: { schools: [...] } }
    if (json.statusCode >= 400 || !json.data?.schools) {
      return null;
    }

    return json.data.schools as SchoolLib;
  } catch (error) {
    return null;
  }
};
