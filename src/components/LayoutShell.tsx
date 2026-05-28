"use client";

import React, { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CartDrawer from "./CartDrawer";

interface LayoutShellProps {
  children: React.ReactNode;
}

export const LayoutShell: React.FC<LayoutShellProps> = ({ children }) => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-brand-black dark-theme selection:bg-brand-red selection:text-white">
      {/* Sticky Header */}
      <Navbar onCartOpen={() => setIsCartOpen(true)} />

      {/* Slide-out Cart Panel */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* Main Content Area */}
      <main className="flex-1 w-full">{children}</main>

      {/* Footer Block */}
      <Footer />
    </div>
  );
};
export default LayoutShell;
