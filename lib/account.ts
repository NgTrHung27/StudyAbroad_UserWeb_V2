import { auth } from "@/auth";

export const currentAccount = async () => {
  const session = await auth();

  if (!session?.user.email) {
    return null;
  }

  return session?.user;
};

/**
 * Lấy thông tin account theo ID từ BE API.
 * Response format: { statusCode, message, data: { accountId, email, name, studentId, studentCode, profileId, schoolId } }
 */
export const GetAccountIdLib = async (id: string) => {
  try {
    const session = await currentAccount();
    if (!session?.accessToken) return null;

    const req = await fetch(`${process.env.API_URL}/api/accounts/${id}`, {
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
    });

    const res = await req.json();
    console.log(`DEBUG: GetAccountIdLib(${id}) response =`, res);

    if (res.statusCode >= 400 || !res.data) {
      return null;
    }

    // Trả về cấu trúc flat từ BE mới:
    // { accountId, email, name, studentId, studentCode, profileId, schoolId }
    return res.data;
  } catch (error) {
    return null;
  }
};
