"use server";

import { auth } from "@/auth";

/**
 * Cập nhật ảnh bìa (cover) cho profile sinh viên.
 * Yêu cầu BE có route: PUT /api/profile/{profileId}/cover
 */
export const getProfileByStudentCode = async (
  studentCode: string,
  url: string,
) => {
  try {
    const session = await auth();

    if (!session?.user.accessToken) {
      return { error: "Không tìm thấy token xác thực" };
    }

    // Bước 1: Lấy profileId từ accountId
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

    // Bước 2: Cập nhật ảnh bìa
    const req = await fetch(
      `${process.env.API_URL}/api/profile/${profileId}/cover`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.user.accessToken}`,
        },
        body: JSON.stringify({ cover: url }),
      },
    );

    const res = await req.json();

    if (res.statusCode >= 400) {
      return { error: "Lỗi khi update ảnh bìa" };
    }

    return { success: "Update ảnh bìa thành công" };
  } catch {
    return { error: "Lỗi api" };
  }
};

/**
 * Cập nhật avatar cho account.
 * Yêu cầu BE có route: PUT /api/accounts/{accountId}/avatar
 */
export const uploadAvatar = async (accountId: string, avatar: string) => {
  try {
    const session = await auth();

    if (!session?.user.accessToken) {
      return { error: "Không tìm thấy token xác thực" };
    }

    const req = await fetch(
      `${process.env.API_URL}/api/accounts/${accountId}/avatar`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.user.accessToken}`,
        },
        body: JSON.stringify({ image: avatar }),
      },
    );

    const res = await req.json();

    if (res.statusCode >= 400) {
      return { error: "Lỗi khi update ảnh avatar" };
    }

    return { success: "Update ảnh avatar thành công" };
  } catch (error) {
    return { error: "Lỗi" };
  }
};
