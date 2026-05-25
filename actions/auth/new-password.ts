"use server";

import { NewPasswordSchema } from "@/schemas";
import { z } from "zod";

export const newPassword = async (
  values: z.infer<typeof NewPasswordSchema>,
  token?: string | null,
) => {
  try {
    const req = await fetch(
      `${process.env.NEXT_PUBLIC_API}/api/auth/new-password/${token}`,
      {
        method: "POST",
        cache: "no-cache",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      },
    );

    const res = await req.json();

    // Response format: { statusCode: 200, message: "...", data: null }
    if (res.statusCode >= 400) {
      return { error: res.message || "Đổi mật khẩu thất bại" };
    }

    return { success: "Đổi mật khẩu thành công" };
  } catch (error) {
    return { error: "Failed to create new password" };
  }
};
