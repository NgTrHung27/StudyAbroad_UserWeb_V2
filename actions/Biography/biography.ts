"use server";

import { auth } from "@/auth";

/**
 * Cập nhật biography qua bioId trực tiếp.
 * Yêu cầu BE có route: PUT /api/profile/Bio/{bioId}
 */
export const updateBiography = async (bioId: string, content: string) => {
  try {
    const session = await auth();

    if (!session?.user.accessToken) {
      return { error: "Không tìm thấy token xác thực" };
    }

    const Url = `${process.env.NEXT_PUBLIC_API}/api/profile/Bio/${bioId}`;
    const res = await fetch(Url, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.user.accessToken}`,
      },
      body: JSON.stringify({ content }),
    });

    const json = await res.json();

    if (json.statusCode >= 400) {
      return { error: json.message || "Lỗi khi cập nhật Bio" };
    }

    return { success: "Cập nhật Bio thành công" };
  } catch (error) {
    return { error: "Lỗi khi update Bio" };
  }
};
