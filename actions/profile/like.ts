"use server";

import { auth } from "@/auth";

export const Like = async (postId: string) => {
  try {
    const session = await auth();

    if (!session?.user.accessToken) {
      return { error: "Không tìm thấy token xác thực" };
    }

    const studentCode = session.user.student?.studentCode;
    const Url = `${process.env.NEXT_PUBLIC_API}/api/accounts/students/profiles/${studentCode}/posts/${postId}/like`;

    const res = await fetch(Url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.user.accessToken}`,
      },
    });

    const json = await res.json();

    if (json.statusCode >= 400) {
      return { error: json.message || "Thích bài viết thất bại" };
    }

    return json.data;
  } catch (error) {
    return { error: "Thích bài viết thất bại" };
  }
};

export const onDeleteListLike = async (likeId: string) => {
  try {
    const session = await auth();

    if (!session?.user.accessToken) {
      return { error: "Không tìm thấy token xác thực" };
    }

    const requestUrl = `${process.env.NEXT_PUBLIC_API}/api/accounts/students/profiles/${session.user.student?.studentCode}/like/${likeId}`;

    const res = await fetch(requestUrl, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.user.accessToken}`,
      },
    });

    const json = await res.json();

    if (json.statusCode >= 400) {
      return { error: json.message || "Xóa lượt thích thất bại" };
    }

    return { success: "Xóa lượt thích thành công" };
  } catch (error) {
    return { error: "Xóa lượt thích thất bại" };
  }
};
