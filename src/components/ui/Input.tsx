"use client";

import React, { forwardRef } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = "", id, type = "text", ...props }, ref) => {
    return (
      <div className="w-full mb-4">
        {label && (
          <label
            htmlFor={id}
            className="block text-xs font-bold uppercase tracking-wider text-brand-gray mb-1.5"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={id}
          type={type}
          className={`w-full bg-brand-black-light border ${
            error ? "border-red-500 focus:ring-red-500/50" : "border-brand-border focus:ring-brand-red/50"
          } text-foreground px-4 py-3.5 text-sm font-medium tracking-wide outline-none transition-all duration-200 focus:ring-2 focus:border-transparent ${className}`}
          {...props}
        />
        {error && (
          <p className="mt-1 text-xs text-red-500 font-bold uppercase tracking-wide">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
export default Input;
