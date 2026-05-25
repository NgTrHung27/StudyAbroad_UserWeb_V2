"use server";

import { auth } from "@/auth";

/**
 * Tạo biography mới cho profile.
 * Yêu cầu BE có route: POST /api/profile/Bio với body { profileId, content }
 */
export const BiographyAdd = async (studentCode: string, content: string) => {
  try {
    const session = await auth();

    if (!session?.user.accessToken) {
      return { error: "Không tìm thấy token xác thực" };
    }

    // Lấy profileId từ accountId
    const accountRes = await fetch(
      `${process.env.API_URL}/api/accounts/${session.user.id}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.user.accessToken}`,
        },
      },
    );

    const accountJson = await accountRes.json();

    if (accountJson.statusCode >= 400 || !accountJson.data?.profileId) {
      return { error: "Không tìm thấy profile" };
    }

    const profileId = accountJson.data.profileId;

    const req = await fetch(`${process.env.API_URL}/api/profile/Bio`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.user.accessToken}`,
      },
      body: JSON.stringify({ profileId, content }),
    });

    const res = await req.json();

    if (res.statusCode >= 400) {
      return { error: res.message || "Tạo biography thất bại" };
    }

    return { success: "Tạo biography thành công" };
  } catch (error) {
    return { error: "Tạo biography thất bại" };
  }
};
