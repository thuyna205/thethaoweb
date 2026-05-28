"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, User, Menu, X, LogOut, ChevronDown } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

interface NavbarProps {
  onCartOpen: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onCartOpen }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const pathname = usePathname();
  const { cartCount } = useCart();
  const { user, logout } = useAuth();

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Shop All", href: "/products" },
    { label: "Shoes", href: "/products?category=shoes" },
    { label: "Apparel", href: "/products?category=apparel" },
    { label: "Gear", href: "/products?category=accessories" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-brand-border/40 bg-brand-black/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-1 group">
            <span className="text-2xl font-black italic tracking-tighter text-white group-hover:text-brand-red transition-colors">
              APEX
            </span>
            <span className="w-1.5 h-1.5 bg-brand-red rounded-full self-end mb-1"></span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-xs font-bold uppercase tracking-widest transition-colors duration-200 py-2 relative ${
                    isActive ? "text-brand-red" : "text-brand-gray hover:text-white"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-red"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* User & Actions Controls */}
          <div className="flex items-center space-x-6">
            {/* User Dropdown */}
            <div className="relative">
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                    className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-gray hover:text-white cursor-pointer select-none"
                  >
                    <User className="w-4 h-4 text-brand-red" />
                    <span className="hidden sm:inline-block max-w-[80px] truncate">{user.name}</span>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>

                  <AnimatePresence>
                    {isUserDropdownOpen && (
                      <>
                        {/* Invisible click backdrop to close dropdown */}
                        <div
                          className="fixed inset-0 z-10"
                          onClick={() => setIsUserDropdownOpen(false)}
                        />
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute right-0 mt-3 w-48 bg-brand-black border border-brand-border py-2 shadow-2xl z-20"
                        >
                          <div className="px-4 py-2 border-b border-brand-border/60">
                            <p className="text-[10px] text-brand-gray uppercase tracking-widest">Active Account</p>
                            <p className="text-xs font-bold truncate text-white">{user.email}</p>
                          </div>
                          <button
                            onClick={() => {
                              logout();
                              setIsUserDropdownOpen(false);
                            }}
                            className="w-full text-left px-4 py-3 text-xs font-bold uppercase tracking-wider text-red-500 hover:bg-brand-black-light flex items-center gap-2 cursor-pointer transition-colors"
                          >
                            <LogOut className="w-4.5 h-4.5" />
                            Sign Out
                          </button>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  href="/login"
                  className="flex items-center gap-1.5 text-brand-gray hover:text-white text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <User className="w-4.5 h-4.5" />
                  <span className="hidden sm:inline-block">Sign In</span>
                </Link>
              )}
            </div>

            {/* Shopping Cart Button */}
            <button
              onClick={onCartOpen}
              className="relative p-2.5 text-brand-gray hover:text-white cursor-pointer transition-transform duration-200 active:scale-95 shrink-0"
              aria-label="Open Shopping Bag"
            >
              <ShoppingBag className="w-5 h-5 text-white" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-brand-red text-[10px] font-black text-white ring-2 ring-brand-black"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-brand-gray hover:text-white md:hidden cursor-pointer outline-none"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-black border-t border-brand-border/60 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block text-sm font-bold uppercase tracking-widest px-3 py-2 border-l-2 ${
                      isActive
                        ? "border-brand-red text-brand-red bg-brand-black-light"
                        : "border-transparent text-brand-gray hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
export default Navbar;
