"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Star, Check } from "lucide-react";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [hovered, setHovered] = useState(false);
  const [added, setAdded] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent, size: string) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, size, selectedColor, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  // Badge Color Style
  const getBadgeStyle = (badge: string) => {
    switch (badge.toUpperCase()) {
      case "LIMITED RELEASE":
        return "bg-brand-red text-white";
      case "BEST SELLER":
        return "bg-white text-brand-black";
      case "NEW ARRIVAL":
        return "bg-neutral-800 text-white border border-brand-border";
      default:
        return "bg-brand-red text-white";
    }
  };

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative flex flex-col bg-brand-black border border-brand-border/60 hover:border-brand-red/40 transition-all duration-300 h-full overflow-hidden"
    >
      {/* Product Image Panel */}
      <div className="relative aspect-square w-full bg-brand-black-light border-b border-brand-border/40 overflow-hidden flex items-center justify-center">
        {/* Badges */}
        {product.badge && (
          <span className={`absolute top-4 left-4 z-10 text-[9px] font-black uppercase tracking-widest px-2.5 py-1 ${getBadgeStyle(product.badge)}`}>
            {product.badge}
          </span>
        )}

        {/* Stock Status Badge */}
        {!product.inStock && (
          <span className="absolute top-4 right-4 z-10 text-[9px] font-black uppercase tracking-widest px-2.5 py-1 bg-black text-brand-gray border border-brand-border">
            Hết Hàng
          </span>
        )}

        {/* Main image */}
        <Link href={`/products/${product.id}`} className="relative w-full h-full p-4 flex items-center justify-center">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-contain p-4 transition-transform duration-500 ease-out group-hover:scale-108"
            priority={product.featured}
          />
        </Link>

        {/* Hover Quick Size Selector Overlay */}
        <AnimatePresence>
          {hovered && product.inStock && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.2 }}
              className="absolute bottom-0 left-0 right-0 p-3 bg-black/85 backdrop-blur-sm border-t border-brand-border/60 z-10 hidden sm:block"
            >
              <p className="text-[10px] font-black text-brand-gray uppercase tracking-widest mb-2 text-center">
                Chọn size để mua nhanh
              </p>
              <div className="flex flex-wrap gap-1.5 justify-center">
                {product.sizes.slice(0, 5).map((size) => (
                  <button
                    key={size}
                    onClick={(e) => handleQuickAdd(e, size)}
                    className="h-8 px-2 min-w-[32px] text-[10px] font-black uppercase tracking-widest border border-brand-border bg-brand-black hover:bg-brand-red hover:text-white hover:border-transparent transition-colors cursor-pointer"
                  >
                    {size}
                  </button>
                ))}
                {product.sizes.length > 5 && (
                  <Link
                    href={`/products/${product.id}`}
                    className="h-8 px-2 flex items-center justify-center text-[10px] font-black uppercase tracking-widest border border-brand-border bg-brand-black-light text-brand-gray hover:text-white transition-colors"
                  >
                    +{product.sizes.length - 5}
                  </Link>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Product Content Details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Category Discipline Tag */}
          <div className="flex justify-between items-center mb-1">
            <span className="text-[10px] font-black text-brand-red uppercase tracking-widest">
              {product.category}
            </span>
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 fill-brand-red text-brand-red" />
              <span className="text-[10px] font-bold text-white">{product.rating}</span>
            </div>
          </div>

          {/* Title */}
          <Link href={`/products/${product.id}`} className="block group-hover:text-brand-red transition-colors">
            <h3 className="text-sm font-black uppercase tracking-wide line-clamp-1 leading-snug text-white">
              {product.name}
            </h3>
          </Link>

          {/* Colors selection indicators */}
          {product.colors.length > 1 && (
            <div className="flex gap-1.5 mt-2.5">
              {product.colors.map((color) => (
                <button
                  key={color.name}
                  onClick={(e) => {
                    e.preventDefault();
                    setSelectedColor(color);
                  }}
                  className={`w-3.5 h-3.5 rounded-full border cursor-pointer transition-transform ${
                    selectedColor.name === color.name
                      ? "border-brand-red scale-110"
                      : "border-transparent hover:scale-105"
                  }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
            </div>
          )}
        </div>

        {/* Pricing & Add Trigger */}
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-brand-border/40">
          <span className="text-base font-black text-white">${product.price}</span>

          {/* Quick Buy Mobile Button */}
          <Link href={`/products/${product.id}`}>
            <button className="sm:hidden p-2 bg-brand-black-light border border-brand-border text-foreground hover:bg-brand-red hover:text-white hover:border-transparent transition-colors cursor-pointer">
              <ShoppingCart className="w-4 h-4" />
            </button>
          </Link>

          {/* Desktop Buy Button if not hovered */}
          <button
            onClick={(e) => {
              e.preventDefault();
              handleQuickAdd(e, product.sizes[0]);
            }}
            disabled={!product.inStock}
            className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-white hover:text-brand-red cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {added ? (
              <span className="flex items-center gap-1 text-green-500">
                <Check className="w-3.5 h-3.5" />
                ĐÃ THÊM
              </span>
            ) : (
              <span className="flex items-center gap-1">
                Mua Ngay
              </span>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
};
export default ProductCard;
