"use server";

import { auth } from "@/auth";
import { CommentSchema } from "@/schemas";
import { z } from "zod";

/**
 * Tạo comment mới cho bài viết.
 * Yêu cầu BE có route: POST /api/profile/{profileId}/posts/{postId}/comments
 * Body: { content, image?, parentCommentId? }
 */
export const Comment = async (
  values: z.infer<typeof CommentSchema>,
  postId: string,
  parentCommentId?: string,
) => {
  try {
    const validatedFields = CommentSchema.safeParse(values);
    if (!validatedFields.success) {
      return { error: "Invalid comment values" };
    }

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
      return { error: "Profile not found" };
    }

    const profileId = accountJson.data.profileId;

    const req = await fetch(
      `${process.env.API_URL}/api/profile/${profileId}/posts/${postId}/comments`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.user.accessToken}`,
        },
        body: JSON.stringify({
          ...validatedFields.data,
          parentCommentId,
        }),
      },
    );

    const res = await req.json();

    if (res.statusCode >= 400) {
      return { error: res.message || "Đăng bình luận thất bại" };
    }

    return { success: "Bình luận thành công" };
  } catch (error) {
    return { error: "Error while posting comment" };
  }
};

/**
 * Lấy danh sách comment con theo parentCommentId.
 * Yêu cầu BE có route: GET /api/profile/{profileId}/posts/{postId}/comments?parentId={parentId}
 */
export const GetCommentsByParentId = async (
  postId: string,
  parentId: string,
) => {
  try {
    const session = await auth();

    if (!session?.user.accessToken) {
      throw new Error("Không tìm thấy token xác thực");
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
      throw new Error("Không tìm thấy profile");
    }

    const profileId = accountJson.data.profileId;

    const res = await fetch(
      `${process.env.API_URL}/api/profile/${profileId}/posts/${postId}/comments?parentId=${parentId}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.user.accessToken}`,
        },
      },
    );

    const json = await res.json();

    if (json.statusCode >= 400 || !json.data) {
      throw new Error("Không lấy được bình luận");
    }

    return json.data;
  } catch (error) {
    throw new Error("Không bình luận được");
  }
};

/**
 * Xóa comment theo commentId.
 * Yêu cầu BE có route: DELETE /api/profile/{profileId}/comments/{commentId}
 */
export const DeleteComment = async (commentId: string) => {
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
      `${process.env.API_URL}/api/profile/${profileId}/comments/${commentId}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.user.accessToken}`,
        },
      },
    );

    const res = await req.json();

    if (res.statusCode >= 400) {
      return { error: res.message || "Xóa bình luận thất bại" };
    }

    return { success: "Xóa bình luận thành công" };
  } catch (error) {
    return { error: "Lỗi khi xóa bình luận" };
  }
};

/**
 * Like/Unlike một comment.
 * Yêu cầu BE có route: POST /api/profile/{profileId}/comments/{commentId}/like
 */
export const LikeCmt = async (commentId: string) => {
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
      return { error: "Không tìm thấy thông tin sinh viên" };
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
