"use server";

import { auth } from "@/auth";

/**
 * Cập nhật nội dung biography theo bioId.
 * Yêu cầu BE có route: PUT /api/profile/Bio/{bioId} với body { content }
 */
export const updateBiography = async (
  studentCode: string,
  contentBio: string,
) => {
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
      return { error: "Không tìm thấy sinh viên" };
    }

    const profileId = accountJson.data.profileId;

    // Lấy bioId từ profile
    const bioRes = await fetch(
      `${process.env.API_URL}/api/profile/Bio?profileId=${profileId}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.user.accessToken}`,
        },
      },
    );

    const bioJson = await bioRes.json();

    if (bioJson.statusCode >= 400 || !bioJson.data?.biography?.id) {
      return { error: "Không tìm thấy tiểu sử" };
    }

    const bioId = bioJson.data.biography.id;

    // Cập nhật biography
    const req = await fetch(`${process.env.API_URL}/api/profile/Bio/${bioId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.user.accessToken}`,
      },
      body: JSON.stringify({ content: contentBio }),
    });

    const res = await req.json();

    if (res.statusCode >= 400) {
      return { error: res.message || "Cập nhật biography thất bại" };
    }

    return { success: "Cập nhật biography thành công" };
  } catch (error) {
    return { error: "Update bio thất bại" };
  }
};
