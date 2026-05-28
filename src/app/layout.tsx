import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import LayoutShell from "@/components/LayoutShell";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "APEX Premium | Đồ Thể Thao Hiệu Năng Cao & Thiết Kế Tối Giản",
  description: "Cửa hàng đồ thể thao cao cấp APEX. Cung cấp giày carbon marathon, áo khoác techwear chống gió nước và phụ kiện training chuyên nghiệp theo tiêu chuẩn Nike & Adidas.",
  keywords: ["APEX", "đồ thể thao", "giày chạy bộ", "áo windbreaker", "Next.js e-commerce", "Nike phong cách", "Adidas phong cách"],
  authors: [{ name: "APEX Inc." }],
  openGraph: {
    title: "APEX Premium | Đồ Thể Thao Hiệu Năng Cao",
    description: "Khám phá dòng sản phẩm thể thao tối giản đẳng cấp từ APEX.",
    type: "website",
    locale: "vi_VN",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0B0B",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${inter.variable} ${outfit.variable} h-full antialiased font-sans`}
    >
      <body className="min-h-full flex flex-col bg-brand-black text-foreground">
        <AuthProvider>
          <CartProvider>
            <LayoutShell>{children}</LayoutShell>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
