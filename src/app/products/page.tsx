"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, ArrowUpDown, X } from "lucide-react";
import { products, Product } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import Button from "@/components/ui/Button";

function ProductCatalogContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // State Filters
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<number>(300);
  const [sortBy, setSortBy] = useState<string>("featured");
  
  // Mobile Filter Drawer Toggle State
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Sync category filter with search query parameter (e.g. from navbar link)
  useEffect(() => {
    const categoryParam = searchParams.get("category");
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    } else {
      setSelectedCategory("all");
    }
  }, [searchParams]);

  // Extract all unique sizes and colors across database for listing in filter panels
  const allSizes = useMemo(() => {
    const sizesSet = new Set<string>();
    products.forEach((p) => p.sizes.forEach((s) => sizesSet.add(s)));
    return Array.from(sizesSet).sort((a, b) => {
      // Sort alphabetically/numerically
      const numA = parseFloat(a);
      const numB = parseFloat(b);
      if (!isNaN(numA) && !isNaN(numB)) return numA - numB;
      return a.localeCompare(b);
    });
  }, []);

  const allColors = useMemo(() => {
    const colorMap = new Map<string, string>(); // name -> hex
    products.forEach((p) => p.colors.forEach((c) => colorMap.set(c.name, c.hex)));
    return Array.from(colorMap.entries()).map(([name, hex]) => ({ name, hex }));
  }, []);

  // Filter Actions
  const handleSizeToggle = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const handleColorToggle = (colorName: string) => {
    setSelectedColors((prev) =>
      prev.includes(colorName) ? prev.filter((c) => c !== colorName) : [...prev, colorName]
    );
  };

  const clearFilters = () => {
    setSelectedSizes([]);
    setSelectedColors([]);
    setPriceRange(300);
    setSelectedCategory("all");
    router.push("/products"); // Reset query params
  };

  // Filter & Sort Logic
  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];

    // 1. Category Filter
    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // 2. Sizes Filter
    if (selectedSizes.length > 0) {
      result = result.filter((p) =>
        p.sizes.some((size) => selectedSizes.includes(size))
      );
    }

    // 3. Colors Filter
    if (selectedColors.length > 0) {
      result = result.filter((p) =>
        p.colors.some((color) => selectedColors.includes(color.name))
      );
    }

    // 4. Price Filter
    result = result.filter((p) => p.price <= priceRange);

    // 5. Sorting
    switch (sortBy) {
      case "price-low-to-high":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high-to-low":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      default: // 'featured'
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    return result;
  }, [selectedCategory, selectedSizes, selectedColors, priceRange, sortBy]);

  return (
    <div className="bg-brand-black text-white min-h-screen py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Catalog Banner Header */}
        <div className="border-b border-brand-border/40 pb-6 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-5xl font-black italic tracking-tighter uppercase">
              BỘ SƯU TẬP SẢN PHẨM
            </h1>
            <p className="text-xs font-bold text-brand-gray uppercase tracking-widest mt-2">
              Hiển thị {filteredAndSortedProducts.length} trên {products.length} sản phẩm APEX
            </p>
          </div>

          {/* Sorters and Mobile Filter Toggles */}
          <div className="flex items-center gap-3 self-start md:self-auto w-full md:w-auto">
            {/* Mobile Filters Toggle Button */}
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="md:hidden flex-1 flex items-center justify-center gap-2 border border-brand-border bg-brand-black-light py-3 px-4 text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4 text-brand-red" />
              Bộ lọc
            </button>

            {/* Sorting Combobox */}
            <div className="relative flex items-center border border-brand-border bg-brand-black-light py-1 px-3 w-full md:w-[220px]">
              <ArrowUpDown className="w-4 h-4 text-brand-gray mr-2 shrink-0" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-transparent text-xs font-bold uppercase tracking-wider text-white border-none py-2.5 outline-none cursor-pointer"
              >
                <option value="featured" className="bg-brand-black text-white">NỔI BẬT</option>
                <option value="price-low-to-high" className="bg-brand-black text-white">GIÁ: DẦN TĂNG</option>
                <option value="price-high-to-low" className="bg-brand-black text-white">GIÁ: DẦN GIẢM</option>
                <option value="rating" className="bg-brand-black text-white">ĐÁNH GIÁ CAO</option>
              </select>
            </div>
          </div>
        </div>

        {/* Master Catalog Body */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* A. Sticky Left Filter Side-Panel (Desktop only) */}
          <aside className="hidden md:block space-y-8 sticky top-24 self-start">
            
            {/* Category selection */}
            <div className="space-y-3">
              <h3 className="text-xs font-black uppercase tracking-widest text-white">DANH MỤC</h3>
              <div className="flex flex-col gap-2.5">
                {[
                  { id: "all", label: "TẤT CẢ" },
                  { id: "shoes", label: "GIÀY THỂ THAO" },
                  { id: "apparel", label: "QUẦN ÁO THỂ THAO" },
                  { id: "accessories", label: "PHỤ KIỆN TRAINING" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setSelectedCategory(item.id);
                      if (item.id === "all") {
                        router.push("/products");
                      } else {
                        router.push(`/products?category=${item.id}`);
                      }
                    }}
                    className={`text-left text-xs font-bold uppercase tracking-wider py-1 hover:text-brand-red transition-colors ${
                      selectedCategory === item.id ? "text-brand-red border-l-2 border-brand-red pl-2.5" : "text-brand-gray pl-2.5"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Size filters */}
            <div className="space-y-3">
              <h3 className="text-xs font-black uppercase tracking-widest text-white">KÍCH CỠ (SIZE)</h3>
              <div className="grid grid-cols-4 gap-1.5">
                {allSizes.map((size) => {
                  const isSelected = selectedSizes.includes(size);
                  return (
                    <button
                      key={size}
                      onClick={() => handleSizeToggle(size)}
                      className={`h-9 flex items-center justify-center text-xs font-black tracking-widest border transition-colors cursor-pointer ${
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

            {/* Color Swatches */}
            <div className="space-y-3">
              <h3 className="text-xs font-black uppercase tracking-widest text-white">MÀU SẮC</h3>
              <div className="flex flex-wrap gap-2">
                {allColors.map((color) => {
                  const isSelected = selectedColors.includes(color.name);
                  return (
                    <button
                      key={color.name}
                      onClick={() => handleColorToggle(color.name)}
                      className={`w-6 h-6 rounded-full border cursor-pointer flex items-center justify-center transition-all ${
                        isSelected ? "ring-2 ring-brand-red ring-offset-2 ring-offset-black scale-110" : "border-brand-border hover:scale-105"
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    >
                      {isSelected && (
                        <div
                          className={`w-1.5 h-1.5 rounded-full ${
                            color.name.toLowerCase().includes("white") ? "bg-black" : "bg-white"
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs font-black uppercase tracking-widest text-white">
                <span>MỨC GIÁ TỐI ĐA</span>
                <span className="text-brand-red font-black">${priceRange}</span>
              </div>
              <input
                type="range"
                min="40"
                max="300"
                step="5"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full accent-brand-red bg-brand-border h-1 cursor-pointer"
              />
              <div className="flex justify-between text-[9px] font-bold text-brand-gray uppercase">
                <span>$40</span>
                <span>$300</span>
              </div>
            </div>

            {/* Clear button */}
            <Button
              variant="outline"
              size="sm"
              onClick={clearFilters}
              className="w-full text-xs py-3"
            >
              Thiết lập lại bộ lọc
            </Button>
          </aside>

          {/* B. Dynamic Right Product Grid Display */}
          <main className="md:col-span-3">
            <AnimatePresence mode="popLayout">
              {filteredAndSortedProducts.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="py-24 border border-brand-border bg-brand-black-light text-center flex flex-col items-center justify-center p-6 space-y-4"
                >
                  <h3 className="text-lg font-black uppercase tracking-wider text-white">
                    Không tìm thấy sản phẩm
                  </h3>
                  <p className="text-xs text-brand-gray uppercase tracking-widest max-w-sm">
                    Rất tiếc, các tiêu chí bộ lọc của bạn không khớp với bất kỳ sản phẩm APEX nào trong kho.
                  </p>
                  <Button variant="primary" size="sm" onClick={clearFilters}>
                    Xóa toàn bộ bộ lọc
                  </Button>
                </motion.div>
              ) : (
                <motion.div
                  layout
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {filteredAndSortedProducts.map((product) => (
                    <motion.div
                      layout
                      key={product.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.25 }}
                      className="h-full"
                    >
                      <ProductCard product={product} />
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </div>
      </div>

      {/* C. Mobile Filter slide-up drawer Overlay */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFilterOpen(false)}
              className="fixed inset-0 bg-black z-50 cursor-pointer md:hidden"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "tween", duration: 0.35, ease: "easeOut" }}
              className="fixed bottom-0 left-0 right-0 max-h-[85vh] bg-brand-black border-t border-brand-border text-foreground z-50 flex flex-col shadow-2xl p-6 overflow-y-auto md:hidden"
            >
              {/* Header */}
              <div className="flex justify-between items-center border-b border-brand-border pb-4 mb-6">
                <h3 className="text-sm font-black uppercase tracking-wider text-white">
                  Bộ lọc sản phẩm
                </h3>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="p-1 hover:text-brand-red transition-colors outline-none cursor-pointer"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              {/* Mobile Fields Content */}
              <div className="space-y-8 flex-1">
                {/* Category selection */}
                <div className="space-y-3">
                  <h4 className="text-xs font-black uppercase tracking-widest text-brand-gray">DANH MỤC</h4>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: "all", label: "TẤT CẢ" },
                      { id: "shoes", label: "GIÀY" },
                      { id: "apparel", label: "QUẦN ÁO" },
                      { id: "accessories", label: "PHỤ KIỆN" },
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setSelectedCategory(item.id)}
                        className={`h-9 px-4 text-xs font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                          selectedCategory === item.id
                            ? "bg-brand-red border-brand-red text-white"
                            : "bg-brand-black-light border-brand-border text-brand-gray hover:text-white"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Size filters */}
                <div className="space-y-3">
                  <h4 className="text-xs font-black uppercase tracking-widest text-brand-gray">KÍCH CỠ (SIZE)</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {allSizes.map((size) => {
                      const isSelected = selectedSizes.includes(size);
                      return (
                        <button
                          key={size}
                          onClick={() => handleSizeToggle(size)}
                          className={`h-9 px-3 min-w-[42px] flex items-center justify-center text-xs font-black tracking-widest border transition-colors cursor-pointer ${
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

                {/* Color swatches */}
                <div className="space-y-3">
                  <h4 className="text-xs font-black uppercase tracking-widest text-brand-gray">MÀU SẮC</h4>
                  <div className="flex flex-wrap gap-3">
                    {allColors.map((color) => {
                      const isSelected = selectedColors.includes(color.name);
                      return (
                        <button
                          key={color.name}
                          onClick={() => handleColorToggle(color.name)}
                          className={`w-7 h-7 rounded-full border cursor-pointer flex items-center justify-center transition-all ${
                            isSelected ? "ring-2 ring-brand-red ring-offset-2 ring-offset-black scale-110" : "border-brand-border hover:scale-105"
                          }`}
                          style={{ backgroundColor: color.hex }}
                          title={color.name}
                        >
                          {isSelected && (
                            <div className="w-1.5 h-1.5 rounded-full bg-white mix-blend-difference" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Price range */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs font-black uppercase tracking-widest text-brand-gray">
                    <span>MỨC GIÁ TỐI ĐA</span>
                    <span className="text-brand-red font-black">${priceRange}</span>
                  </div>
                  <input
                    type="range"
                    min="40"
                    max="300"
                    step="5"
                    value={priceRange}
                    onChange={(e) => setPriceRange(Number(e.target.value))}
                    className="w-full accent-brand-red bg-brand-border h-1 cursor-pointer"
                  />
                </div>

                {/* Action buttons */}
                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-brand-border">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={clearFilters}
                    className="w-full py-4 text-xs"
                  >
                    XÓA BỘ LỌC
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => setIsMobileFilterOpen(false)}
                    className="w-full py-4 text-xs"
                  >
                    ÁP DỤNG
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

// Next.js 15 requires useSearchParams to be wrapped inside Suspense when used in a client component in the main bundle.
export default function ProductCatalog() {
  return (
    <Suspense fallback={
      <div className="bg-brand-black text-white min-h-screen flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-brand-red border-t-transparent rounded-full animate-spin"></div>
          <span className="text-xs font-black uppercase tracking-widest text-brand-gray">Loading APEX Gear...</span>
        </div>
      </div>
    }>
      <ProductCatalogContent />
    </Suspense>
  );
}
