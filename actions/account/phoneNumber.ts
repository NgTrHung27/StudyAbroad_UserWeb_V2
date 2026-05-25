"use server";

import { auth } from "@/auth";

export const updatePhoneNumber = async (
  accountId: string,
  phoneNumber: string,
) => {
  try {
    const session = await auth();

    if (!session?.user.accessToken) {
      return { error: "Không tìm thấy token xác thực" };
    }

    const Url = `${process.env.NEXT_PUBLIC_API}/api/accounts/${accountId}/phoneNumber`;
    const res = await fetch(Url, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.user.accessToken}`,
      },
      body: JSON.stringify({ phoneNumber }),
    });

    const json = await res.json();

    if (json.statusCode >= 400) {
      return { error: json.message || "Lỗi khi cập nhật số điện thoại" };
    }

    return { success: "Cập nhật số điện thoại thành công" };
  } catch (error) {
    return { error: "Lỗi" };
  }
};
