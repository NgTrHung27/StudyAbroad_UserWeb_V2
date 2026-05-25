"use server";

import { auth } from "@/auth";
import { DeleteFormValues, DeleteSchema } from "@/schemas";

export const deleteAccount = async (values: DeleteFormValues) => {
  try {
    const validatedFields = DeleteSchema.safeParse(values);

    if (!validatedFields.success) {
      return { error: "Invalid fields." };
    }

    const session = await auth();
    const data = validatedFields.data;

    const req = await fetch(`${process.env.NEXT_PUBLIC_API}/api/auth/delete`, {
      method: "DELETE",
      cache: "no-cache",
      headers: {
        "Content-Type": "application/json",
        ...(session?.user.accessToken && {
          Authorization: `Bearer ${session.user.accessToken}`,
        }),
      },
      body: JSON.stringify(data),
    });

    const res = await req.json();

    if (res.statusCode >= 400) {
      return { error: res.message || "Đã xảy ra lỗi khi xóa tài khoản." };
    }

    return { success: res.message || "Gửi email xác nhận thành công" };
  } catch (error) {
    console.log("DELETE ACCOUNT ERROR: ", error);

    return {
      error:
        "An error occurred while deleting your account. Please try again later.",
    };
  }
};

export const confirmDelete = async (token?: string) => {
  try {
    const req = await fetch(
      `${process.env.NEXT_PUBLIC_API}/api/auth/delete/${token}`,
      {
        method: "POST",
        cache: "no-store",
        headers: {
          "Content-Type": "application/json",
        },
      },
    );

    const res = await req.json();

    if (res.statusCode >= 400) {
      return { error: res.message || "Xác nhận xóa tài khoản thất bại." };
    }

    return { success: res.message || "Xóa tài khoản thành công" };
  } catch (error) {
    console.log("CONFIRM DELETE ERROR: ", error);

    return {
      error:
        "An error occurred while confirming the deletion of your account. Please try again later.",
    };
  }
};
