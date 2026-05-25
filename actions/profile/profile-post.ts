"use server";

import { auth } from "@/auth";
import { PostSchema } from "@/schemas";
import { z } from "zod";

/**
 * Tạo bài viết mới thông qua API.
 * Yêu cầu BE có route: POST /api/profile/{profileId}/posts
 */
export const CreateNewProfilePost = async (
  values: z.infer<typeof PostSchema>,
) => {
  try {
    const validatedFields = PostSchema.safeParse(values);

    if (!validatedFields.success) {
      return { error: "Invalid post values" };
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
      `${process.env.API_URL}/api/profile/${profileId}/posts`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.user.accessToken}`,
        },
        body: JSON.stringify(validatedFields.data),
      },
    );

    const res = await req.json();

    if (res.statusCode >= 400) {
      return { error: res.message || "Tạo bài viết thất bại" };
    }

    return { success: "Tạo bài viết thành công" };
  } catch (error) {
    return { error: "Error occurred while creating new post" };
  }
};
