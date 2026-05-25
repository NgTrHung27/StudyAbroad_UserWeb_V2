"use server";

import { SchoolAuth } from "@/types/school";

export const GetSchoolsAuth = async () => {
  const schools = await fetch(`${process.env.API_URL}/api/auth/schools`, {
    method: "GET",
    cache: "no-cache",
  });

  const res = await schools.json();

  // Response format: { statusCode: 200, message: "...", data: { schools: [...] } }
  if (res.statusCode >= 400 || !res.data?.schools) {
    return [];
  }

  return res.data.schools as SchoolAuth[];
};
