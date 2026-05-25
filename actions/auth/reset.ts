"use server";

import { ResetSchema } from "@/schemas";
import * as z from "zod";

export const reset = async (values: z.infer<typeof ResetSchema>) => {
  try {
    const req = await fetch(
      `${process.env.NEXT_PUBLIC_API}/api/auth/reset-password`,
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
      return { error: res.message || "Gửi email khôi phục mật khẩu thất bại" };
    }

    return { success: "Email khôi phục mật khẩu đã được gửi" };
  } catch (error) {
    return { error: "Failed to reset password" };
  }
};
