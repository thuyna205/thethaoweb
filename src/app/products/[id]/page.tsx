"use client";

import React, { useState, use, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Star, Heart, Shield, RotateCcw, Truck, ChevronDown, Check } from "lucide-react";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/ProductCard";
import Button from "@/components/ui/Button";

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const resolvedParams = use(params);
  const { id } = resolvedParams;

  const { addToCart } = useCart();
  const [isDetailOpen, setIsDetailOpen] = useState(true);
  const [isShippingOpen, setIsShippingOpen] = useState(false);
  const [added, setAdded] = useState(false);

  // Fetch product from dataset
  const product = useMemo(() => {
    return products.find((p) => p.id === id);
  }, [id]);

  // States for purchase selection
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState(product ? product.colors[0] : { name: "", hex: "" });
  const [sizeError, setSizeError] = useState(false);

  // Zoom effect coordinate states for hover magnification
  const [zoomStyle, setZoomStyle] = useState({ transformOrigin: "center" });

  // Get related products (same category, excluding current product)
  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <div className="bg-brand-black text-white min-h-[60vh] flex flex-col items-center justify-center space-y-4">
        <h2 className="text-xl font-black uppercase tracking-wider">Không tìm thấy sản phẩm</h2>
        <p className="text-xs text-brand-gray uppercase tracking-widest">Sản phẩm bạn đang tìm kiếm không tồn tại hoặc đã hết hạn.</p>
        <Link href="/products">
          <Button variant="primary" size="sm">Quay lại cửa hàng</Button>
        </Link>
      </div>
    );
  }

  // Pre-fill size selector with first size if only one size (like One Size)
  if (product.sizes.length === 1 && !selectedSize) {
    setSelectedSize(product.sizes[0]);
  }

  // Handle addition to Cart
  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addToCart(product, selectedSize, selectedColor, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  // Magnify zoom handler
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({ transformOrigin: `${x}% ${y}%` });
  };

  return (
    <div className="bg-brand-black text-white min-h-screen py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb back arrow */}
        <div className="mb-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-gray hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-brand-red" />
            Quay lại cửa hàng
          </Link>
        </div>

        {/* Master Details Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Left Column: Premium Zoomable Image display */}
          <div className="space-y-6">
            <div
              onMouseMove={handleMouseMove}
              className="relative aspect-square w-full bg-brand-black-light border border-brand-border/60 overflow-hidden flex items-center justify-center group cursor-zoom-in"
            >
              {/* Product Badge overlay */}
              {product.badge && (
                <span className="absolute top-6 left-6 z-10 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 bg-brand-red text-white">
                  {product.badge}
                </span>
              )}

              {/* Magnified Image */}
              <div className="relative w-full h-full p-8 flex items-center justify-center">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain p-8 transition-transform duration-200 ease-out origin-center group-hover:scale-160"
                  style={zoomStyle}
                  priority
                />
              </div>
              
              {/* Tiny Hover Guide badge */}
              <span className="absolute bottom-4 right-4 z-10 text-[9px] font-black text-brand-gray uppercase tracking-widest bg-black/60 px-2.5 py-1 border border-brand-border/40 pointer-events-none group-hover:opacity-0 transition-opacity">
                RÊ CHUỘT ĐỂ PHÓNG TO
              </span>
            </div>
          </div>

          {/* Right Column: Checkout choices and features info */}
          <div className="flex flex-col justify-between space-y-8">
            
            {/* Upper deck: Product Core details */}
            <div className="space-y-4">
              <span className="text-xs font-black text-brand-red uppercase tracking-widest">
                {product.category}
              </span>
              <h1 className="text-3xl sm:text-4xl font-black italic tracking-tighter uppercase text-white leading-none">
                {product.name}
              </h1>
              
              {/* Reviews and Ratings */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating)
                          ? "fill-brand-red text-brand-red"
                          : "text-brand-border"
                      }`}
                    />
                  ))}
                  <span className="text-xs font-bold text-white ml-1.5">{product.rating}</span>
                </div>
                <span className="text-xs font-bold text-brand-gray uppercase tracking-wider">
                  | {product.reviewsCount} Đánh giá từ vận động viên
                </span>
              </div>

              {/* Price */}
              <div className="text-2xl font-black text-white pt-2">
                ${product.price}
              </div>

              {/* Description */}
              <p className="text-sm text-brand-gray leading-relaxed uppercase pt-2">
                {product.description}
              </p>
            </div>

            {/* Middle deck: Color and Size grids */}
            <div className="space-y-6 pt-4 border-t border-brand-border/60">
              
              {/* 1. Color options */}
              {product.colors.length > 1 && (
                <div className="space-y-3">
                  <span className="text-xs font-black uppercase tracking-widest text-brand-gray">
                    MÀU SẮC: <span className="text-white">{selectedColor.name}</span>
                  </span>
                  <div className="flex gap-3">
                    {product.colors.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color)}
                        className={`w-8 h-8 rounded-full border cursor-pointer flex items-center justify-center transition-all ${
                          selectedColor.name === color.name
                            ? "ring-2 ring-brand-red ring-offset-2 ring-offset-black scale-110"
                            : "border-brand-border hover:scale-105"
                        }`}
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                      >
                        {selectedColor.name === color.name && (
                          <div className="w-2.5 h-2.5 rounded-full bg-white mix-blend-difference" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* 2. Sizing option grid */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs font-black uppercase tracking-widest">
                  <span className={sizeError ? "text-red-500" : "text-brand-gray"}>
                    {sizeError ? "VUI LÒNG CHỌN KÍCH CỠ (SIZE) *" : "KÍCH CỠ (SIZE)"}
                  </span>
                  <button className="text-brand-gray hover:text-white underline text-[10px]">
                    Bảng size chi tiết
                  </button>
                </div>
                
                <div className="grid grid-cols-5 gap-2">
                  {product.sizes.map((size) => {
                    const isSelected = selectedSize === size;
                    return (
                      <button
                        key={size}
                        onClick={() => {
                          setSelectedSize(size);
                          setSizeError(false);
                        }}
                        className={`h-11 flex items-center justify-center text-xs font-black tracking-widest border transition-all cursor-pointer ${
                          isSelected
                            ? "bg-brand-red border-brand-red text-white"
                            : "bg-brand-black-light border-brand-border text-brand-gray hover:text-white"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Action buy and add to bag buttons */}
              <div className="flex gap-4 pt-4">
                <Button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  variant="primary"
                  size="lg"
                  className="flex-1 py-4.5 group"
                >
                  <AnimatePresence mode="wait">
                    {added ? (
                      <motion.span
                        key="added"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center justify-center gap-2 text-green-400"
                      >
                        <Check className="w-5 h-5" />
                        ĐÃ THÊM VÀO GIỎ HÀNG
                      </motion.span>
                    ) : (
                      <motion.span
                        key="normal"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="flex items-center justify-center gap-2"
                      >
                        {!product.inStock ? "HẾT HÀNG" : "THÊM VÀO GIỎ HÀNG"}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </Button>
                
                <button
                  className="p-4.5 bg-brand-black-light border border-brand-border hover:border-brand-red/60 text-brand-gray hover:text-brand-red cursor-pointer transition-colors"
                  aria-label="Add to Wishlist"
                >
                  <Heart className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Lower deck: Specs / Details accordions */}
            <div className="space-y-2 pt-6 border-t border-brand-border/60">
              
              {/* Accordion 1: Details */}
              <div className="border-b border-brand-border/30 pb-3.5">
                <button
                  onClick={() => setIsDetailOpen(!isDetailOpen)}
                  className="w-full flex justify-between items-center text-xs font-black uppercase tracking-widest text-white cursor-pointer"
                >
                  <span>CHI TIẾT SẢN PHẨM & HIỆU NĂNG</span>
                  <ChevronDown className={`w-4 h-4 text-brand-gray transition-transform duration-300 ${
                    isDetailOpen ? "rotate-180" : ""
                  }`} />
                </button>
                <AnimatePresence>
                  {isDetailOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden mt-3"
                    >
                      <ul className="list-disc pl-4 space-y-2.5 text-xs text-brand-gray uppercase tracking-wide leading-relaxed">
                        {product.details.map((detail, index) => (
                          <li key={index}>{detail}</li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Accordion 2: Shipping */}
              <div className="border-b border-brand-border/30 pb-3.5 pt-2">
                <button
                  onClick={() => setIsShippingOpen(!isShippingOpen)}
                  className="w-full flex justify-between items-center text-xs font-black uppercase tracking-widest text-white cursor-pointer"
                >
                  <span>CHÍNH SÁCH VẬN CHUYỂN & ĐỔI TRẢ</span>
                  <ChevronDown className={`w-4 h-4 text-brand-gray transition-transform duration-300 ${
                    isShippingOpen ? "rotate-180" : ""
                  }`} />
                </button>
                <AnimatePresence>
                  {isShippingOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden mt-3"
                    >
                      <div className="space-y-4 text-xs text-brand-gray uppercase tracking-wide leading-relaxed">
                        <div className="flex gap-2">
                          <Truck className="w-4 h-4 text-brand-red shrink-0" />
                          <p>Giao hàng siêu tốc miễn phí toàn quốc cho mọi đơn hàng từ $150 trở lên.</p>
                        </div>
                        <div className="flex gap-2">
                          <RotateCcw className="w-4 h-4 text-brand-red shrink-0" />
                          <p>Đổi trả sản phẩm dễ dàng trong vòng 30 ngày nếu không vừa size hoặc phát sinh lỗi sản xuất.</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

          </div>
        </div>

        {/* Dynamic Related Products carousel */}
        {relatedProducts.length > 0 && (
          <div className="mt-24 border-t border-brand-border/40 pt-16 space-y-8">
            <div>
              <p className="text-xs font-black text-brand-red uppercase tracking-widest">Gợi ý dành riêng cho bạn</p>
              <h2 className="text-2xl sm:text-4xl font-black italic tracking-tighter uppercase mt-1">SẢN PHẨM LIÊN QUAN</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((product) => (
                <div key={product.id} className="h-full">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
