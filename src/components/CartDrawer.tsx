"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import Image from "next/image";
import Button from "./ui/Button";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const { cartItems, updateQuantity, removeFromCart, subtotal, cartCount } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Dark Overlay Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-50 cursor-pointer"
          />

          {/* Sliding Drawer Container */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
            className="fixed top-0 right-0 bottom-0 w-full sm:w-[480px] bg-brand-black border-l border-brand-border text-foreground z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="p-6 border-b border-brand-border flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-brand-red" />
                <h3 className="text-lg font-black uppercase tracking-wider">
                  Your Bag ({cartCount})
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-1 hover:text-brand-red transition-colors outline-none cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Scrollable Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <AnimatePresence initial={false}>
                {cartItems.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="h-full flex flex-col items-center justify-center text-center space-y-4"
                  >
                    <div className="p-4 bg-brand-black-light border border-brand-border rounded-full">
                      <ShoppingBag className="w-10 h-10 text-brand-gray" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold uppercase tracking-wider">
                        Your bag is empty
                      </h4>
                      <p className="text-sm text-brand-gray mt-1 max-w-[280px]">
                        Fill your bag with premium performance gear and sports equipment.
                      </p>
                    </div>
                    <Button variant="outline" size="sm" onClick={onClose} className="mt-2">
                      Shop Now
                    </Button>
                  </motion.div>
                ) : (
                  cartItems.map((item) => (
                    <motion.div
                      key={`${item.product.id}-${item.size}-${item.color.name}`}
                      layout
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-stretch gap-4 pb-6 border-b border-brand-border/40 overflow-hidden"
                    >
                      {/* Product Thumbnail */}
                      <div className="relative w-24 h-24 bg-brand-black-light border border-brand-border/60 shrink-0 flex items-center justify-center overflow-hidden">
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          sizes="96px"
                          className="object-contain p-1.5 transition-transform duration-300 hover:scale-105"
                        />
                      </div>

                      {/* Item Details */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start gap-2">
                            <h4 className="text-sm font-bold uppercase tracking-wide line-clamp-1">
                              {item.product.name}
                            </h4>
                            <span className="text-sm font-black text-brand-red shrink-0">
                              ${item.product.price}
                            </span>
                          </div>
                          <p className="text-xs text-brand-gray uppercase tracking-wider mt-1">
                            Size: {item.size} | Color: {item.color.name}
                          </p>
                        </div>

                        {/* Quantity and Actions */}
                        <div className="flex items-center justify-between mt-3">
                          {/* Quantity Counter */}
                          <div className="flex items-center border border-brand-border bg-brand-black-light">
                            <button
                              onClick={() =>
                                updateQuantity(item.product.id, item.size, item.color.name, item.quantity - 1)
                              }
                              className="p-1.5 hover:text-brand-red transition-colors cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-3 text-xs font-black min-w-[24px] text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(item.product.id, item.size, item.color.name, item.quantity + 1)
                              }
                              className="p-1.5 hover:text-brand-red transition-colors cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {/* Trash button */}
                          <button
                            onClick={() => removeFromCart(item.product.id, item.size, item.color.name)}
                            className="text-brand-gray hover:text-red-500 transition-colors p-1.5 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            {/* Footer calculations & checkout actions */}
            {cartItems.length > 0 && (
              <div className="p-6 border-t border-brand-border bg-brand-black-light space-y-4">
                <div className="flex justify-between items-center text-sm font-bold uppercase tracking-wider">
                  <span className="text-brand-gray">Subtotal</span>
                  <span className="text-lg font-black">${subtotal}</span>
                </div>
                <p className="text-xs text-brand-gray">
                  Taxes and shipping are calculated at checkout. Free shipping on orders over $150.
                </p>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <Link href="/cart" onClick={onClose} className="w-full">
                    <Button variant="outline" size="sm" className="w-full h-full py-4 text-xs">
                      View Bag
                    </Button>
                  </Link>
                  <Link href="/cart?checkout=true" onClick={onClose} className="w-full">
                    <Button variant="primary" size="sm" className="w-full h-full py-4 text-xs">
                      Checkout
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
export default CartDrawer;
