"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Button from "./ui/Button";

export const HeroSection: React.FC = () => {
  // Container stagger configurations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 },
    },
  } as const;

  return (
    <div className="relative h-[85vh] w-full bg-brand-black overflow-hidden flex items-center">
      {/* Background Graphic Image (Generated Asset) with Stark Gradient Mask overlays */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-10000 ease-out hover:scale-105"
        style={{
          backgroundImage: "url('/images/hero_sports_banner.png')",
        }}
      />

      {/* Extreme Dark Vignette & Brand Gradients */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/75 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-brand-black/20" />

      {/* Hero Typography Content Board */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-xl space-y-6"
        >
          {/* Subheading Badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2">
            <span className="h-[2px] w-8 bg-brand-red animate-pulse"></span>
            <span className="text-xs font-black uppercase tracking-widest text-brand-red">
              APEX PERFORMANCE CLUB
            </span>
          </motion.div>

          {/* High-Impact Main Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-6xl font-black italic tracking-tighter text-white uppercase leading-none"
          >
            BỨT PHÁ <br />
            <span className="text-stroke text-stroke-hover text-white transition-colors duration-300">
              MỌI GIỚI HẠN
            </span>
          </motion.h1>

          {/* Slogan Description */}
          <motion.p
            variants={itemVariants}
            className="text-sm sm:text-base text-brand-gray font-medium uppercase tracking-wide leading-relaxed max-w-md"
          >
            Trang bị dòng sản phẩm giày carbon marathon, áo khoác techwear chống bão và phụ kiện training chuyên nghiệp bậc nhất. Kiến tạo bởi APEX.
          </motion.p>

          {/* Action CTAs */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-4">
            <Link href="/products">
              <Button variant="primary" size="lg" className="group flex items-center gap-2.5">
                Mua Ngay
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="/products?category=shoes">
              <Button variant="outline" size="lg">
                Xem Giày Chạy
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Animated Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 opacity-40">
        <span className="text-[9px] font-black uppercase tracking-widest text-white">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-1.5 h-3 bg-brand-red rounded-full"
        />
      </div>
    </div>
  );
};
export default HeroSection;
