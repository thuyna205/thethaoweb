"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Truck, RotateCcw, ShieldCheck, Heart } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import HeroSection from "@/components/HeroSection";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import Button from "@/components/ui/Button";

export default function HomePage() {
  // Get featured products
  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);

  // Stagger entry configurations
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 80, damping: 20 },
    },
  } as const;

  const categories = [
    {
      title: "GIÀY THỂ THAO",
      tagline: "CARBON SPEED & COMFORT",
      href: "/products?category=shoes",
      image: "/images/sneaker_running.png",
      cols: "md:col-span-2",
    },
    {
      title: "QUẦN ÁO THỂ THAO",
      tagline: "TECHWEAR WEATHER SHIELD",
      href: "/products?category=apparel",
      image: "/images/apparel_windbreaker.png",
      cols: "md:col-span-1",
    },
    {
      title: "PHỤ KIỆN TRAINING",
      tagline: "HIGH DENSITY UTILITY GEAR",
      href: "/products?category=accessories",
      image: "/images/accessory_backpack.png",
      cols: "md:col-span-3",
    },
  ];

  return (
    <div className="bg-brand-black text-white space-y-24 pb-20">
      {/* 1. Dynamic Hero Banner */}
      <HeroSection />

      {/* 2. Interactive Product Category Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
          }}
          className="space-y-8"
        >
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-black text-brand-red uppercase tracking-widest">
                Bộ sưu tập đỉnh cao
              </p>
              <h2 className="text-2xl sm:text-4xl font-black italic tracking-tighter uppercase mt-1">
                DANH MỤC NỔI BẬT
              </h2>
            </div>
            <Link
              href="/products"
              className="text-xs font-black uppercase tracking-widest text-brand-gray hover:text-white flex items-center gap-2 group transition-colors"
            >
              Xem tất cả bộ sưu tập
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Grids */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.map((cat, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className={`relative group h-[300px] bg-brand-black-light border border-brand-border/60 overflow-hidden flex items-center justify-between p-8 ${cat.cols}`}
              >
                {/* Background Shadow Glow */}
                <div className="absolute inset-0 bg-radial-gradient from-brand-red/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Left Text details */}
                <div className="relative z-10 flex flex-col justify-between h-full max-w-[200px] sm:max-w-[280px]">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black italic uppercase tracking-tighter text-white leading-none">
                      {cat.title}
                    </h3>
                    <p className="text-[10px] font-bold text-brand-gray uppercase tracking-widest mt-2">
                      {cat.tagline}
                    </p>
                  </div>
                  <Link href={cat.href}>
                    <Button variant="outline" size="sm" className="w-fit py-2.5 px-4 text-[10px]">
                      Khám phá
                    </Button>
                  </Link>
                </div>

                {/* Right Product Image Preview */}
                <div className="relative w-48 h-48 sm:w-56 sm:h-56 select-none pointer-events-none transition-transform duration-500 group-hover:scale-108 group-hover:rotate-3">
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    sizes="224px"
                    className="object-contain"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 3. Top Sellers Grid segment */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-black text-brand-red uppercase tracking-widest">
                Được săn đón nhiều nhất
              </p>
              <h2 className="text-2xl sm:text-4xl font-black italic tracking-tighter uppercase mt-1">
                SẢN PHẨM BÁN CHẠY
              </h2>
            </div>
            <Link
              href="/products"
              className="text-xs font-black uppercase tracking-widest text-brand-gray hover:text-white flex items-center gap-2 group transition-colors"
            >
              Tất cả sản phẩm
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <div key={product.id} className="h-full">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Full-Bleed Editorial Campaign Banner */}
      <section className="relative w-full h-[55vh] bg-brand-black overflow-hidden flex items-center">
        {/* Background Action Graphic */}
        <div
          className="absolute inset-0 bg-cover bg-center select-none pointer-events-none opacity-40"
          style={{ backgroundImage: "url('/images/hero_sports_banner.png')" }}
        />
        {/* Extreme Red Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/90 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-red/15 via-transparent to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full z-10">
          <div className="max-w-xl space-y-6">
            <span className="text-xs font-black uppercase tracking-widest text-brand-red">
              CAMPAIGN 2026
            </span>
            <h2 className="text-3xl sm:text-5xl font-black italic tracking-tighter uppercase text-white leading-none">
              IMPOSSIBLE <br />IS NOTHING
            </h2>
            <p className="text-xs sm:text-sm text-brand-gray uppercase tracking-wider leading-relaxed">
              &ldquo;Không gì là không thể&rdquo;. Câu nói định nghĩa tinh thần của các nhà vô địch. Hãy trang bị dòng sản phẩm thể thao tối tân nhất để tự tạo nên huyền thoại của riêng bạn.
            </p>
            <Link href="/products" className="inline-block pt-2">
              <Button variant="primary" size="md">
                Gia nhập APEX Club
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Sleek Brands Benefits Highlight Strip */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-10 px-6 sm:px-12 bg-brand-black-light border border-brand-border/60">
          {/* Benefit 1 */}
          <div className="flex items-start gap-4">
            <div className="p-3 bg-brand-black border border-brand-border text-brand-red shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-black uppercase tracking-widest text-white">
                GIAO HÀNG SIÊU TỐC
              </h4>
              <p className="text-[10px] font-bold text-brand-gray uppercase tracking-wider mt-1.5 leading-normal">
                Miễn phí vận chuyển cho đơn hàng từ $150. Đóng gói bảo mật cao cấp.
              </p>
            </div>
          </div>

          {/* Benefit 2 */}
          <div className="flex items-start gap-4">
            <div className="p-3 bg-brand-black border border-brand-border text-brand-red shrink-0">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-black uppercase tracking-widest text-white">
                ĐỔI TRẢ DỄ DÀNG
              </h4>
              <p className="text-[10px] font-bold text-brand-gray uppercase tracking-wider mt-1.5 leading-normal">
                An tâm mua sắm với chính sách đổi trả sản phẩm miễn phí trong vòng 30 ngày.
              </p>
            </div>
          </div>

          {/* Benefit 3 */}
          <div className="flex items-start gap-4">
            <div className="p-3 bg-brand-black border border-brand-border text-brand-red shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-black uppercase tracking-widest text-white">
                CHẤT LƯỢNG CAO CẤP
              </h4>
              <p className="text-[10px] font-bold text-brand-gray uppercase tracking-wider mt-1.5 leading-normal">
                Cam kết sản phẩm hiệu năng cao, bền bỉ và tinh tế trong từng đường kim mũi chỉ.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
