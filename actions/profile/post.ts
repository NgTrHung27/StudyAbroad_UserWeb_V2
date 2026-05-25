"use server";

import { auth } from "@/auth";
import { PostSchema } from "@/schemas";
import { z } from "zod";

export const CreatePost = async (values: z.infer<typeof PostSchema>) => {
  try {
    const session = await auth();

    if (!session?.user.accessToken) {
      return { error: "Không tìm thấy token xác thực" };
    }

    const studentCode = session.user.student?.studentCode;

    const req = await fetch(
      `${process.env.NEXT_PUBLIC_API}/api/accounts/students/profiles/${studentCode}/posts`,
      {
        method: "POST",
        cache: "no-store",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.user.accessToken}`,
        },
        body: JSON.stringify(values),
      },
    );

    const res = await req.json();

    if (res.statusCode >= 400) {
      return { error: res.message || "Tạo bài viết thất bại" };
    }

    return { success: "Tạo bài viết thành công" };
  } catch (error) {
    return { error: "Error creating new post" };
  }
};

export const deletePost = async (postId: string) => {
  try {
    const session = await auth();

    if (!session?.user.accessToken) {
      return { error: "Không tìm thấy token xác thực" };
    }

    const studentCode = session.user.student?.studentCode;
    const reqUrl = `${process.env.NEXT_PUBLIC_API}/api/accounts/students/profiles/${studentCode}/posts/${postId}`;

    const req = await fetch(reqUrl, {
      method: "DELETE",
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.user.accessToken}`,
      },
    });

    const res = await req.json();

    if (res.statusCode >= 400) {
      return { error: res.message || "Xóa bài viết thất bại" };
    }

    return { success: "Xóa bài viết thành công" };
  } catch (error) {
    return { error: "Xóa bài viết thất bại" };
  }
};
