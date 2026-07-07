import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "李巴山 | 个人网站",
  description:
    "李巴山的个人网站，整理程序员身份、公开表达、日常观察、小红书图文、图片与视频内容。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
