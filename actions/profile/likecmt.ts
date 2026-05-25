"use server";

import { auth } from "@/auth";

/**
 * Like/Unlike một comment theo studentCode, postId, commentId.
 * Yêu cầu BE có route: POST /api/profile/{profileId}/comments/{commentId}/like
 */
export const LikeComment = async (
  studentCode: string,
  postId: string,
  commentId: string,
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
      return { error: "Không tìm thấy profile" };
    }

    const profileId = accountJson.data.profileId;

    const req = await fetch(
      `${process.env.API_URL}/api/profile/${profileId}/comments/${commentId}/like`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.user.accessToken}`,
        },
      },
    );

    const res = await req.json();

    if (res.statusCode >= 400) {
      return { error: res.message || "Thích bình luận thất bại" };
    }

    return { success: res.message || "Thao tác thành công" };
  } catch (error) {
    return { error: "Thích bình luận thất bại" };
  }
};
