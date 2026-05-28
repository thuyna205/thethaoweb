"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, ArrowRight } from "lucide-react";
import Button from "./ui/Button";

export const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-brand-black border-t border-brand-border text-foreground pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Foot grids */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-1">
              <span className="text-2xl font-black italic tracking-tighter text-white">
                APEX
              </span>
              <span className="w-1.5 h-1.5 bg-brand-red rounded-full self-end mb-1"></span>
            </Link>
            <p className="text-xs text-brand-gray tracking-wide leading-relaxed uppercase">
              Thương hiệu đồ thể thao hiệu năng cao hàng đầu. Kiến tạo phong cách thể thao tối giản, đẳng cấp và bền bỉ theo chuẩn Nike & Adidas.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-white mb-4">
              Sản phẩm
            </h4>
            <ul className="space-y-2 text-xs font-bold uppercase tracking-wider text-brand-gray">
              <li>
                <Link href="/products?category=shoes" className="hover:text-brand-red transition-colors">
                  Giày Thể Thao
                </Link>
              </li>
              <li>
                <Link href="/products?category=apparel" className="hover:text-brand-red transition-colors">
                  Quần Áo Activewear
                </Link>
              </li>
              <li>
                <Link href="/products?category=accessories" className="hover:text-brand-red transition-colors">
                  Phụ Kiện Training
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-brand-red transition-colors">
                  Bộ Sưu Tập Mới
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-white mb-4">
              Hỗ trợ khách hàng
            </h4>
            <ul className="space-y-2 text-xs font-bold uppercase tracking-wider text-brand-gray">
              <li>
                <Link href="#" className="hover:text-brand-red transition-colors">
                  Tình trạng đơn hàng
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-brand-red transition-colors">
                  Giao hàng & Thanh toán
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-brand-red transition-colors">
                  Chính sách đổi trả 30 ngày
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-brand-red transition-colors">
                  Liên hệ chúng tôi
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-white">
              Đăng ký nhận ưu đãi
            </h4>
            <p className="text-xs text-brand-gray leading-relaxed uppercase">
              Nhận thông tin về các dòng sản phẩm giới hạn (Limited Drop) và mã ưu đãi đặc biệt 15%.
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-2">
              <div className="relative">
                <input
                  type="email"
                  placeholder="EMAIL CỦA BẠN"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-brand-black-light border border-brand-border text-foreground px-4 py-3.5 pr-12 text-xs font-bold uppercase tracking-wide outline-none transition-all duration-200 focus:ring-2 focus:ring-brand-red/50 focus:border-transparent"
                  required
                />
                <button
                  type="submit"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-gray hover:text-brand-red transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4.5 h-4.5" />
                </button>
              </div>
              {subscribed && (
                <p className="text-[10px] text-brand-red font-black uppercase tracking-widest animate-pulse">
                  ✓ Đăng ký thành công! Cảm ơn bạn.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Lower deck */}
        <div className="border-t border-brand-border/60 pt-8 mt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] text-brand-gray font-bold uppercase tracking-wider">
            © {new Date().getFullYear()} APEX Inc. All rights reserved.
          </p>
          <div className="flex space-x-6 text-[10px] text-brand-gray font-bold uppercase tracking-wider">
            <Link href="#" className="hover:text-white transition-colors">Điều khoản dịch vụ</Link>
            <Link href="#" className="hover:text-white transition-colors">Chính sách bảo mật</Link>
            <Link href="#" className="hover:text-white transition-colors">Cài đặt Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
