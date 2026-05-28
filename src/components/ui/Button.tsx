"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "ref"> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  isLoading = false,
  className = "",
  disabled,
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center font-bold tracking-wider uppercase transition-colors duration-200 outline-none select-none disabled:opacity-50 disabled:cursor-not-allowed";
  
  const sizeStyles = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3.5 text-sm",
    lg: "px-8 py-4.5 text-base",
  };

  const variantStyles = {
    primary: "bg-brand-red text-white hover:bg-brand-red-dark border border-transparent focus:ring-2 focus:ring-brand-red/50",
    secondary: "bg-white text-brand-black hover:bg-brand-light-gray border border-transparent focus:ring-2 focus:ring-white/50",
    outline: "bg-transparent text-foreground border border-brand-border hover:bg-brand-black-light hover:border-transparent focus:ring-2 focus:ring-brand-gray/50",
    ghost: "bg-transparent text-foreground hover:bg-brand-black-light border border-transparent focus:ring-1 focus:ring-brand-border",
    danger: "bg-red-600 text-white hover:bg-red-700 border border-transparent focus:ring-2 focus:ring-red-600/50",
  };

  return (
    <motion.button
      whileHover={disabled || isLoading ? {} : { scale: 1.02 }}
      whileTap={disabled || isLoading ? {} : { scale: 0.98 }}
      disabled={disabled || isLoading}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {isLoading ? (
        <span className="flex items-center gap-2">
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          Processing...
        </span>
      ) : (
        children
      )}
    </motion.button>
  );
};
export default Button;
