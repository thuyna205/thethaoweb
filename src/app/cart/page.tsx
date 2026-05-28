"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Plus, Minus, CreditCard, ShoppingBag, Truck, Check, HelpCircle, Lock } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import Image from "next/image";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

function CartPageContent() {
  const searchParams = useSearchParams();
  const { cartItems, updateQuantity, removeFromCart, subtotal, shipping, tax, total, clearCart } = useCart();

  // Coupon promo code states
  const [couponCode, setCouponCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0); // in percentage
  const [promoError, setPromoError] = useState("");
  const [promoSuccess, setPromoSuccess] = useState("");

  // Checkout modal sequence states
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(1); // 1: Shipping, 2: Payment, 3: Processing, 4: Success

  // Form Fields
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");
  
  // Field errors
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Auto-open checkout if redirect param is true
  useEffect(() => {
    if (searchParams.get("checkout") === "true" && cartItems.length > 0) {
      setIsCheckoutOpen(true);
    }
  }, [searchParams, cartItems]);

  // Apply Coupon promo code
  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError("");
    setPromoSuccess("");

    if (couponCode.toUpperCase() === "APEX15") {
      setAppliedDiscount(15);
      setPromoSuccess("MÃ ƯU ĐÃI ĐÃ ĐƯỢC ÁP DỤNG: GIẢM 15%!");
    } else if (couponCode === "") {
      setPromoError("VUI LÒNG NHẬP MÃ ƯU ĐÃI.");
    } else {
      setPromoError("MÃ ƯU ĐÃI KHÔNG HỢP LỆ.");
    }
  };

  // Calculations adjusted for dynamic promo discounts
  const discountAmount = useMemo(() => {
    return Math.round(subtotal * (appliedDiscount / 100));
  }, [subtotal, appliedDiscount]);

  const finalTotal = useMemo(() => {
    const calculated = subtotal - discountAmount + shipping + tax;
    return calculated < 0 ? 0 : calculated;
  }, [subtotal, discountAmount, shipping, tax]);

  // Validation routines
  const validateShipping = () => {
    const errors: Record<string, string> = {};
    if (!fullName) errors.fullName = "Vui lòng nhập họ tên.";
    if (!phone) errors.phone = "Vui lòng nhập số điện thoại.";
    if (!address) errors.address = "Vui lòng nhập địa chỉ nhận hàng.";
    if (!email) errors.email = "Vui lòng nhập địa chỉ email.";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validatePayment = () => {
    const errors: Record<string, string> = {};
    if (!cardNumber || cardNumber.length < 16) errors.cardNumber = "Mã số thẻ không hợp lệ (16 số).";
    if (!cardExpiry) errors.cardExpiry = "Vui lòng nhập hạn dùng.";
    if (!cardCvc || cardCvc.length < 3) errors.cardCvc = "Mã bảo mật CVC/CVV không hợp lệ (3 số).";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Simulated processing sequence
  const startPaymentProcessing = () => {
    setCheckoutStep(3);
    setTimeout(() => {
      setCheckoutStep(4);
      clearCart();
    }, 3000);
  };

  return (
    <div className="bg-brand-black text-white min-h-screen py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <h1 className="text-3xl sm:text-5xl font-black italic tracking-tighter uppercase mb-10 border-b border-brand-border/40 pb-6">
          GIỎ HÀNG CỦA BẠN
        </h1>

        <AnimatePresence mode="wait">
          {cartItems.length === 0 && checkoutStep !== 4 ? (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="py-24 border border-brand-border bg-brand-black-light text-center flex flex-col items-center justify-center p-6 space-y-4"
            >
              <div className="p-4 bg-brand-black border border-brand-border rounded-full">
                <ShoppingBag className="w-10 h-10 text-brand-gray" />
              </div>
              <h2 className="text-lg font-black uppercase tracking-wider text-white">Giỏ hàng của bạn đang trống</h2>
              <p className="text-xs text-brand-gray uppercase tracking-widest max-w-[320px]">
                Hãy khám phá các bộ sưu tập giày thể thao và thời trang đỉnh cao của APEX để lấp đầy giỏ hàng.
              </p>
              <Link href="/products">
                <Button variant="primary" size="md" className="mt-2">Quay lại mua sắm</Button>
              </Link>
            </motion.div>
          ) : (
            /* Split Cart and Summary Board */
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-start"
            >
              {/* Left Column: Cart items table list */}
              <div className="lg:col-span-2 space-y-6">
                {cartItems.map((item) => (
                  <motion.div
                    key={`${item.product.id}-${item.size}-${item.color.name}`}
                    layout
                    className="flex flex-col sm:flex-row items-stretch gap-6 p-6 bg-brand-black-light border border-brand-border/60 hover:border-brand-border transition-colors"
                  >
                    {/* Image */}
                    <div className="relative w-full sm:w-32 aspect-square bg-brand-black border border-brand-border/40 shrink-0 flex items-center justify-center overflow-hidden">
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, 128px"
                        className="object-contain p-2"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 flex flex-col justify-between space-y-4 sm:space-y-0">
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <span className="text-[10px] font-black text-brand-red uppercase tracking-widest">
                            {item.product.category}
                          </span>
                          <h3 className="text-base font-black uppercase tracking-wide text-white mt-0.5">
                            {item.product.name}
                          </h3>
                          <p className="text-xs text-brand-gray uppercase tracking-wider mt-1">
                            Size: {item.size} | Màu sắc: {item.color.name}
                          </p>
                        </div>
                        <span className="text-base font-black text-white shrink-0">
                          ${item.product.price}
                        </span>
                      </div>

                      {/* Controls and adjustments */}
                      <div className="flex items-center justify-between border-t border-brand-border/40 pt-4 mt-2">
                        {/* Quantity Counter */}
                        <div className="flex items-center border border-brand-border bg-brand-black">
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.size, item.color.name, item.quantity - 1)
                            }
                            className="p-2 hover:text-brand-red transition-colors cursor-pointer"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="px-4 text-xs font-black min-w-[32px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.size, item.color.name, item.quantity + 1)
                            }
                            className="p-2 hover:text-brand-red transition-colors cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Trash Delete button */}
                        <button
                          onClick={() => removeFromCart(item.product.id, item.size, item.color.name)}
                          className="text-brand-gray hover:text-red-500 transition-colors p-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider cursor-pointer"
                        >
                          <Trash2 className="w-4.5 h-4.5" />
                          <span className="hidden sm:inline-block">Xóa khỏi giỏ</span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Right Column: Order summary and checkout CTAs */}
              <div className="space-y-6">
                
                {/* 1. Summary card panel */}
                <div className="bg-brand-black-light border border-brand-border p-6 space-y-6">
                  <h3 className="text-xs font-black uppercase tracking-widest text-white border-b border-brand-border pb-3.5">
                    TÓM TẮT ĐƠN HÀNG
                  </h3>

                  <div className="space-y-3.5 text-xs font-bold uppercase tracking-wider text-brand-gray">
                    <div className="flex justify-between">
                      <span>Tạm tính</span>
                      <span className="text-white">${subtotal}</span>
                    </div>
                    {appliedDiscount > 0 && (
                      <div className="flex justify-between text-green-500">
                        <span>Ưu đãi giảm ({appliedDiscount}%)</span>
                        <span>-${discountAmount}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Phí vận chuyển</span>
                      <span className="text-white">
                        {shipping === 0 ? "MIỄN PHÍ" : `$${shipping}`}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Thuế ước tính (10%)</span>
                      <span className="text-white">${tax}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-xs font-black uppercase tracking-widest text-white pt-4 border-t border-brand-border">
                    <span>TỔNG THÀNH TIỀN</span>
                    <span className="text-xl font-black text-brand-red">${finalTotal}</span>
                  </div>

                  <Button
                    onClick={() => setIsCheckoutOpen(true)}
                    variant="primary"
                    size="lg"
                    className="w-full py-4 text-xs tracking-widest"
                  >
                    TIẾN HÀNH THANH TOÁN
                  </Button>
                </div>

                {/* 2. Promo input field */}
                <div className="bg-brand-black-light border border-brand-border p-6">
                  <h4 className="text-xs font-black uppercase tracking-widest text-white mb-3">
                    MÃ KHUYẾN MÃI / MÃ GIẢM GIÁ
                  </h4>
                  <form onSubmit={handleApplyPromo} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="MÃ GIẢM GIÁ (VD: APEX15)"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="flex-1 bg-brand-black border border-brand-border text-foreground px-4 py-3 text-xs font-bold uppercase tracking-wide outline-none focus:ring-2 focus:ring-brand-red/50"
                    />
                    <Button variant="outline" size="sm" type="submit" className="py-3 text-[10px]">
                      ÁP DỤNG
                    </Button>
                  </form>
                  {promoError && (
                    <p className="mt-2 text-[10px] text-red-500 font-bold uppercase tracking-wide">{promoError}</p>
                  )}
                  {promoSuccess && (
                    <p className="mt-2 text-[10px] text-green-500 font-black uppercase tracking-wide">{promoSuccess}</p>
                  )}
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Checkout step-by-step modal wizard */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              exit={{ opacity: 0 }}
              onClick={() => checkoutStep !== 3 && checkoutStep !== 4 && setIsCheckoutOpen(false)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />

            {/* Modal Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-brand-black border border-brand-border text-white z-50 p-8 shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              
              {/* Wizard Content by Steps */}
              {checkoutStep === 1 && (
                <div className="space-y-6">
                  {/* Step Header */}
                  <div className="border-b border-brand-border pb-4 flex justify-between items-center">
                    <div>
                      <span className="text-[10px] font-black text-brand-red uppercase tracking-widest">BƯỚC 1 TRÊN 2</span>
                      <h3 className="text-lg font-black uppercase tracking-wider text-white">THÔNG TIN GIAO HÀNG</h3>
                    </div>
                    <button
                      onClick={() => setIsCheckoutOpen(false)}
                      className="text-brand-gray hover:text-white transition-colors cursor-pointer"
                    >
                      Đóng
                    </button>
                  </div>

                  {/* Form fields */}
                  <div className="space-y-4">
                    <Input
                      label="Họ và tên khách hàng *"
                      id="fullName"
                      placeholder="NGUYỄN VĂN A"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      error={formErrors.fullName}
                    />
                    <Input
                      label="Số điện thoại di động *"
                      id="phone"
                      type="tel"
                      placeholder="0901234567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      error={formErrors.phone}
                    />
                    <Input
                      label="Địa chỉ email liên lạc *"
                      id="email"
                      type="email"
                      placeholder="CUSTOMER@APEX.COM"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      error={formErrors.email}
                    />
                    <Input
                      label="Địa chỉ nhận hàng chi tiết *"
                      id="address"
                      placeholder="123 ĐƯỜNG LÊ LỢI, QUẬN 1, TP. HỒ CHÍ MINH"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      error={formErrors.address}
                    />
                  </div>

                  {/* Buttons */}
                  <div className="pt-4 border-t border-brand-border flex gap-4">
                    <Button
                      variant="outline"
                      size="md"
                      onClick={() => setIsCheckoutOpen(false)}
                      className="flex-1 py-3 text-xs"
                    >
                      HỦY BỎ
                    </Button>
                    <Button
                      variant="primary"
                      size="md"
                      onClick={() => validateShipping() && setCheckoutStep(2)}
                      className="flex-1 py-3 text-xs"
                    >
                      TIẾP TỤC
                    </Button>
                  </div>
                </div>
              )}

              {checkoutStep === 2 && (
                <div className="space-y-6">
                  {/* Step Header */}
                  <div className="border-b border-brand-border pb-4 flex justify-between items-center">
                    <div>
                      <span className="text-[10px] font-black text-brand-red uppercase tracking-widest">BƯỚC 2 TRÊN 2</span>
                      <h3 className="text-lg font-black uppercase tracking-wider text-white">PHƯƠNG THỨC THANH TOÁN</h3>
                    </div>
                    <button
                      onClick={() => setCheckoutStep(1)}
                      className="text-brand-gray hover:text-white transition-colors cursor-pointer text-xs font-bold uppercase tracking-wider"
                    >
                      Quay lại
                    </button>
                  </div>

                  {/* Mock Credit card display widget */}
                  <div className="relative h-44 w-full bg-gradient-to-br from-neutral-800 to-neutral-950 border border-white/10 rounded-xl p-5 overflow-hidden flex flex-col justify-between shadow-lg">
                    <div className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-brand-red/10 blur-xl pointer-events-none" />
                    
                    <div className="flex justify-between items-start">
                      <CreditCard className="w-10 h-10 text-brand-red" />
                      <span className="text-xs font-black italic tracking-tighter text-white/50">APEX PLATINUM</span>
                    </div>

                    <div className="space-y-2">
                      <span className="block text-sm font-black tracking-widest text-white/95">
                        {cardNumber ? cardNumber.replace(/(\d{4})/g, "$1 ").trim() : "•••• •••• •••• ••••"}
                      </span>
                      <div className="flex justify-between text-[10px] font-bold text-white/40 uppercase tracking-widest">
                        <div>
                          <span>Cardholder</span>
                          <span className="block text-white/80 font-black truncate max-w-[150px]">{fullName ? fullName.toUpperCase() : "N/A"}</span>
                        </div>
                        <div>
                          <span>Expiry</span>
                          <span className="block text-white/80 font-black">{cardExpiry || "MM/YY"}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Fields input */}
                  <div className="space-y-4">
                    <Input
                      label="Mã số thẻ thanh toán (Credit Card Number) *"
                      id="cardNumber"
                      placeholder="1234567812345678"
                      maxLength={16}
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, ""))}
                      error={formErrors.cardNumber}
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        label="Hạn sử dụng *"
                        id="cardExpiry"
                        placeholder="MM/YY"
                        maxLength={5}
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        error={formErrors.cardExpiry}
                      />
                      <Input
                        label="Mã CVC/CVV *"
                        id="cardCvc"
                        type="password"
                        placeholder="•••"
                        maxLength={3}
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, ""))}
                        error={formErrors.cardCvc}
                      />
                    </div>
                  </div>

                  {/* Secure note */}
                  <div className="flex items-center gap-2 p-3.5 bg-brand-black-light border border-brand-border/40 text-[10px] font-bold text-brand-gray uppercase tracking-wider">
                    <Lock className="w-4.5 h-4.5 text-brand-red shrink-0" />
                    <span>Cổng mã hóa bảo mật SSL/TLS 256-bit. Giao dịch an toàn 100%.</span>
                  </div>

                  {/* Buttons */}
                  <div className="pt-4 border-t border-brand-border flex gap-4">
                    <Button
                      variant="outline"
                      size="md"
                      onClick={() => setCheckoutStep(1)}
                      className="flex-1 py-3 text-xs"
                    >
                      BỎ QUA
                    </Button>
                    <Button
                      variant="primary"
                      size="md"
                      onClick={() => validatePayment() && startPaymentProcessing()}
                      className="flex-1 py-3 text-xs"
                    >
                      XÁC NHẬN MUA (${finalTotal})
                    </Button>
                  </div>
                </div>
              )}

              {checkoutStep === 3 && (
                <div className="py-12 flex flex-col items-center justify-center text-center space-y-6">
                  <div className="relative w-16 h-16">
                    <div className="absolute inset-0 border-4 border-brand-border rounded-full" />
                    <div className="absolute inset-0 border-4 border-brand-red border-t-transparent rounded-full animate-spin" />
                  </div>
                  <div>
                    <h3 className="text-base font-black uppercase tracking-wider text-white">Đang xử lý giao dịch...</h3>
                    <p className="text-[10px] text-brand-gray font-bold uppercase tracking-widest mt-1.5 leading-relaxed max-w-xs">
                      Vui lòng không tắt trình duyệt hoặc tải lại trang. Hệ thống đang xác thực thông tin tài khoản ngân hàng và mã hóa bảo mật giao dịch của bạn.
                    </p>
                  </div>
                </div>
              )}

              {checkoutStep === 4 && (
                <div className="py-6 flex flex-col items-center justify-center text-center space-y-6 animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-500 shadow-lg shadow-green-500/10">
                    <Check className="w-8 h-8 animate-bounce" />
                  </div>

                  <div>
                    <h3 className="text-xl font-black uppercase tracking-wider text-white">THANH TOÁN THÀNH CÔNG</h3>
                    <p className="text-xs text-green-400 font-bold uppercase tracking-widest mt-1">ĐƠN HÀNG CỦA BẠN ĐÃ ĐƯỢC THIẾT LẬP!</p>
                  </div>

                  <div className="w-full bg-brand-black-light border border-brand-border/60 p-4.5 text-left text-xs uppercase space-y-2 text-brand-gray tracking-wider">
                    <div className="flex justify-between border-b border-brand-border/30 pb-2">
                      <span className="font-bold">Mã vận đơn:</span>
                      <span className="font-black text-white">APX-9538428</span>
                    </div>
                    <div className="flex justify-between border-b border-brand-border/30 pb-2 pt-1">
                      <span className="font-bold">Phương thức:</span>
                      <span className="font-black text-white">Card (APEX PLATINUM)</span>
                    </div>
                    <div className="flex justify-between pt-1">
                      <span className="font-bold">Địa chỉ giao:</span>
                      <span className="font-black text-white truncate max-w-[180px]">{address}</span>
                    </div>
                  </div>

                  <p className="text-[10px] text-brand-gray font-bold uppercase tracking-wide leading-relaxed max-w-xs">
                    Chi tiết hóa đơn và hành trình mã vận đơn giao hàng đã được gửi trực tiếp tới email của bạn. Xin chân thành cảm ơn bạn đã lựa chọn sản phẩm APEX.
                  </p>

                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => {
                      setIsCheckoutOpen(false);
                      setCheckoutStep(1);
                    }}
                    className="w-full py-3.5 text-xs"
                  >
                    HOÀN TẤT & QUAY LẠI TRANG CHỦ
                  </Button>
                </div>
              )}

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function CartPage() {
  return (
    <Suspense fallback={
      <div className="bg-brand-black text-white min-h-screen flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-brand-red border-t-transparent rounded-full animate-spin"></div>
          <span className="text-xs font-black uppercase tracking-widest text-brand-gray">Preparing checkout...</span>
        </div>
      </div>
    }>
      <CartPageContent />
    </Suspense>
  );
}
