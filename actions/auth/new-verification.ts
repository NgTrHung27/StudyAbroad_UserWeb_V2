"use server";

export const newVerification = async (token?: string) => {
  try {
    const req = await fetch(
      `${process.env.API_URL}/api/auth/new-verification`,
      {
        method: "POST",
        cache: "no-store",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ token }),
      },
    );

    const res = await req.json();

    // Response format: { statusCode: 200, message: "...", data: null }
    if (res.statusCode >= 400) {
      return { error: res.message || "Xác thực email thất bại" };
    }

    return { success: "Xác thực email thành công" };
  } catch (error) {
    return { error: "Failed to verify email" };
  }
};
