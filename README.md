<div align="center">

**Nền tảng Web hỗ trợ du học toàn diện — Khóa luận tốt nghiệp**

[![Next.js](https://img.shields.io/badge/Next.js-14-000000?logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

</div>

---

**StudyAbroad CEMC Web Portal** là nền tảng web toàn diện hỗ trợ học sinh, sinh viên tìm kiếm và đăng ký các chương trình du học quốc tế. Ứng dụng cung cấp trải nghiệm hiện đại, hiệu suất cao với các tính năng như tìm kiếm thông minh, tư vấn AI và quản lý hồ sơ cá nhân.

- 🔍 Tra cứu chi tiết trường học, ngành học, tin tức và học bổng.
- 📋 Đăng ký du học, theo dõi trạng thái hồ sơ cá nhân.
- 🤖 Hỗ trợ tư vấn trực tuyến qua AI Chatbot (OpenAI/Gemini).
- 💬 Trò chuyện trực tiếp (Real-time Chat) qua Ably WebSockets.
- 🌍 Giao diện đa ngôn ngữ (i18n): Hỗ trợ Tiếng Việt, Tiếng Anh, v.v.

---

## 📂 Cấu trúc dự án (App Router)

Dự án sử dụng Next.js App Router (`app/`) với kiến trúc thư mục rõ ràng:

```
app/
├── (chatbot)/           # Giao diện & logic của AI Chatbot
├── (locales)/           # Xử lý đa ngôn ngữ (i18n)
├── (protected)/         # Các route yêu cầu đăng nhập
│   └── student/         # Dashboard cho học sinh (Profile, Settings, Support...)
├── (public)/            # Các route công khai
│   ├── about/           # Giới thiệu
│   ├── contact/         # Liên hệ
│   ├── news/            # Tin tức du học
│   ├── schools/         # Danh sách trường học
│   └── ...
├── api/                 # Các API Routes (Backend logic)
│   ├── ably/            # Auth & Webhooks cho Ably
│   ├── ai/              # Endpoint cho Vercel AI SDK
│   ├── auth/            # NextAuth.js endpoints
│   └── edgestore/       # Upload file qua EdgeStore
└── auth/                # Giao diện Đăng nhập / Đăng ký
```

---

## 🚀 Tính năng nổi bật

| Feature | Mô tả |
|---|---|
| 🔐 **Authentication** | Đăng nhập/Đăng ký an toàn với NextAuth.js (v5), phân quyền người dùng. |
| 🏫 **Schools & News** | Danh sách trường, chi tiết khóa học, học bổng và bài viết tin tức. |
| 🤖 **AI Chatbot** | Trợ lý ảo tư vấn du học sử dụng Vercel AI SDK & OpenAI. |
| 💬 **Real-time Chat** | Hỗ trợ trò chuyện trực tuyến thời gian thực với Ably. |
| 🔎 **Advanced Search** | Tìm kiếm nội dung nhanh chóng, chính xác nhờ Algolia Search. |
| 👤 **Student Dashboard**| Quản lý hồ sơ cá nhân, tiến độ nộp đơn, chứng chỉ và thiết lập. |
| 🌗 **Theming & UI** | Giao diện chuẩn mực, hỗ trợ Dark/Light mode với Tailwind, Radix UI & Framer Motion. |
| 🌐 **Localization** | Đa ngôn ngữ (i18n) bằng `next-intl`. |

---

## 💻 Công nghệ sử dụng

### Frontend & Core
| Công nghệ | Mục đích |
|---|---|
| **Next.js 14** | React Framework (App Router, Server Components) |
| **TypeScript** | Ngôn ngữ lập trình chính (Type Safety) |
| **Zustand** | Quản lý State nhẹ và linh hoạt |
| **Tailwind CSS** | Utility-first CSS Framework |
| **Radix UI / Shadcn UI** | Component Library không style, dễ tùy biến |
| **Framer Motion** | Hiệu ứng chuyển động (Animations) |
| **React Hook Form & Zod** | Quản lý form và validate dữ liệu |

### Backend & Database
| Công nghệ | Mục đích |
|---|---|
| **PostgreSQL** | Hệ quản trị cơ sở dữ liệu quan hệ chính |
| **Drizzle ORM / Prisma** | Object-Relational Mapping để tương tác với DB |
| **NextAuth.js (v5)** | Giải pháp xác thực người dùng toàn diện |

### Dịch vụ bên thứ ba (Third-party Services)
| Công nghệ | Mục đích |
|---|---|
| **Ably / Socket.io** | WebSockets cho Real-time Chat |
| **Vercel AI SDK & OpenAI** | Tích hợp AI Chatbot thông minh |
| **Algolia Search** | Hệ thống tìm kiếm (Full-text Search) mạnh mẽ |
| **EdgeStore** | Giải pháp lưu trữ file và hình ảnh đám mây |
| **Crisp SDK** | Hỗ trợ trực tuyến cho khách truy cập |

---

## 🛠 Hướng dẫn cài đặt

### Yêu cầu hệ thống
- Node.js (phiên bản LTS khuyến nghị, ví dụ: 20.x)
- Trình quản lý package: `npm`, `yarn`, `pnpm`, hoặc `bun`

### Các bước chạy cục bộ

1. **Clone repository:**
   ```bash
   git clone <repository_url>
   cd StudyAbroad_User_Web_V2
   ```

2. **Cài đặt dependencies:**
   ```bash
   npm install
   ```

3. **Cấu hình biến môi trường:**
   Tạo file `.env` tại thư mục gốc và cung cấp các cấu hình cần thiết (Database URL, NextAuth Secret, API Keys cho AI, Ably, Algolia, v.v.).

4. **Khởi tạo Database:**
   Sinh Prisma/Drizzle client và đồng bộ schema:
   ```bash
   npm run postinstall
   # hoặc các lệnh db scripts: db:generate, db:push
   ```

5. **Chạy ứng dụng:**
   ```bash
   npm run dev
   ```
   Truy cập [http://localhost:3000](http://localhost:3000) để xem ứng dụng.
