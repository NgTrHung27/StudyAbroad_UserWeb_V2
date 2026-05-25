"use server";

import { auth } from "@/auth";

export const Save = async (postId: string) => {
  try {
    const session = await auth();

    if (!session?.user.accessToken) {
      return { error: "Không tìm thấy token xác thực" };
    }

    const studentCode = session.user.student?.studentCode;
    const Url = `${process.env.NEXT_PUBLIC_API}/api/accounts/students/profiles/${studentCode}/posts/${postId}/save`;

    const res = await fetch(Url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.user.accessToken}`,
      },
    });

    const json = await res.json();

    if (json.statusCode >= 400) {
      return { error: json.message || "Lưu bài viết thất bại" };
    }

    return json.data;
  } catch (error) {
    return { error: "Lưu bài viết thất bại" };
  }
};

export const onDeleteListSave = async (saveId: string) => {
  try {
    const session = await auth();

    if (!session?.user.accessToken) {
      return { error: "Không tìm thấy token xác thực" };
    }

    const requestUrl = `${process.env.NEXT_PUBLIC_API}/api/accounts/students/profiles/${session.user.student?.studentCode}/save/${saveId}`;

    const res = await fetch(requestUrl, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.user.accessToken}`,
      },
    });

    const json = await res.json();

    if (json.statusCode >= 400) {
      return { error: json.message || "Xóa bài lưu thất bại" };
    }

    return { success: "Xóa bài lưu thành công" };
  } catch (error) {
    return { error: "Xóa bài lưu thất bại" };
  }
};
