import NextAuth, { DefaultSession } from "next-auth";
import Credentials from "next-auth/providers/credentials";

import { LoginSchema } from "./schemas";

declare module "@auth/core/jwt" {
  interface JWT {
    accessToken: string;
    student: {
      studentCode: string;
      status: string;
    };
    id: string;
    isTwoFactorEnabled?: boolean;
  }
}

declare module "@auth/core/types" {
  interface User {
    accessToken: string;
    student: {
      studentCode: string;
      status: string;
    };
    isTwoFactorEnabled?: boolean;
  }
  interface Session {
    user: ExtendedUser;
    expires: string;
  }
}

export type ExtendedUser = DefaultSession["user"] & {
  accessToken: string;
  student: {
    studentCode: string;
    status: string;
  };
  // isTwoFactorEnabled: BE hiện chưa trả về field này từ /api/auth/me
  // giữ lại optional để tương thích với AccountForm
  isTwoFactorEnabled?: boolean;
};

export const {
  handlers: { GET, POST },
  auth,
  signIn,
  signOut,
} = NextAuth({
  secret: process.env.AUTH_SECRET,
  trustHost: true,
  pages: {
    signIn: "/auth/login",
    error: "/auth/error",
  },
  // Không dùng PrismaAdapter — User được quản lý hoàn toàn bởi BE
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Mật khẩu", type: "password" },
      },
      async authorize(credentials) {
        const validatedFields = LoginSchema.safeParse(credentials);

        if (!validatedFields.success) {
          return null;
        }

        // Bước 1: Login để lấy token
        const loginReq = await fetch(
          `${process.env.API_URL}/api/auth/login`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(validatedFields.data),
          },
        );

        const loginRes = await loginReq.json();

        // loginRes = { statusCode: 201, message: "...", data: { token, refreshToken } }
        if (loginRes.statusCode >= 400 || !loginRes.data?.token) {
          return null;
        }

        const { token } = loginRes.data;

        // Bước 2: Dùng token gọi /api/auth/me để lấy thông tin user
        const meReq = await fetch(`${process.env.API_URL}/api/auth/me`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        const meRes = await meReq.json();

        // meRes = { statusCode: 200, message: "...", data: { id, email, name, student } }
        if (meRes.statusCode >= 400 || !meRes.data) {
          return null;
        }

        const user = meRes.data;
        console.log("DEBUG: meRes.data from BE =", user);

        // Bước 3: Trả về combined user với accessToken
        return {
          id: user.id || user.accountId,
          email: user.email,
          name: user.name,
          image: user.image ?? null,
          accessToken: token,
          student: {
            studentCode: user.student?.studentCode ?? "",
            status: user.student?.status ?? "",
          },
        };
      },
    }),
  ],
  callbacks: {
    // @ts-ignore
    async jwt({ token, user }) {
      // Lần đầu login: user có data → lưu vào token
      if (user) {
        return {
          ...token,
          id: user.id,
          name: user.name,
          email: user.email,
          picture: user.image,
          accessToken: user.accessToken,
          student: user.student,
        };
      }

      // Các lần sau: trả token đã lưu (NextAuth tự quản lý expiry)
      return token;
    },

    async session({ token, session }) {
      session.user.id = token.id as string;
      session.user.name = token.name as string;
      session.user.email = token.email as string;
      session.user.image = token.picture as string;
      session.user.accessToken = token.accessToken as string;
      session.user.student = token.student as {
        studentCode: string;
        status: string;
      };

      return session;
    },
  },
  session: { strategy: "jwt", maxAge: 60 * 60 * 24 * 7 }, // 7 ngày
});
