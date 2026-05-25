"use server";

import { auth } from "@/auth";

export const updateAddress = async (accountId: string, address: string) => {
  try {
    const session = await auth();

    if (!session?.user.accessToken) {
      return { error: "Không tìm thấy token xác thực" };
    }

    const Url = `${process.env.NEXT_PUBLIC_API}/api/accounts/${accountId}`;
    const res = await fetch(Url, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.user.accessToken}`,
      },
      body: JSON.stringify({ address }),
    });

    const json = await res.json();

    if (json.statusCode >= 400) {
      return { error: json.message || "Lỗi khi cập nhật địa chỉ" };
    }

    return { success: "Cập nhật địa chỉ thành công" };
  } catch (error) {
    return { error: "Lỗi khi update address" };
  }
};
