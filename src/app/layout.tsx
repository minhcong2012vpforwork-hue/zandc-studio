import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Z&C Studio — Nội Thất Montessori Gỗ Bạch Dương",
  description:
    "Lấy cảm hứng từ Zack & Cody — Không gian trưởng thành cùng bé: Tháp học tập 4-in-1 Z&C Tower, Thang leo Pikler, Bàn ghế công thái học và Kệ sách Montessori gỗ Bạch Dương chuẩn EN71.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className="bg-[#FAF8F5] text-[#1C1917] antialiased selection:bg-[#B47B44]/20 selection:text-[#1C1917]">
        {children}
      </body>
    </html>
  );
}
