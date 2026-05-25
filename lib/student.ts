export const GetStudentLibByStudentCode = async (studentCode: string) => {
  const req = await fetch(
    `${process.env.NEXT_PUBLIC_API}/api/accounts/students/profiles/${studentCode}`,
    {
      method: "GET",
      cache: "no-store",
    },
  );
  const json = await req.json();

  // Response format: { statusCode: 200, message: "...", data: { ... } }
  if (json.statusCode >= 400 || !json.data) {
    return null;
  }

  return json.data;
};
