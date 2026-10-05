"use client";

import React from "react";
import { motion } from "framer-motion";

type Variant = "primary" | "accent" | "outline" | "ghost" | "danger" | "success";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  loading?: boolean;
  loadingText?: string;
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
};

export function Button({
  variant = "primary",
  loading,
  loadingText = "Please wait…",
  size = "md",
  icon,
  className = "",
  children,
  disabled,
  ...rest
}: Props) {
  const sizes = {
    sm: "px-3.5 py-2 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-6 py-3 text-base"
  }[size];

  const variants: Record<Variant, string> = {
    primary:
      "bg-primary hover:bg-primary-dark text-white shadow-[0_4px_14px_rgba(77,166,255,0.35)]",
    accent:
      "bg-accent hover:brightness-95 text-text shadow-[0_4px_14px_rgba(255,201,60,0.35)]",
    outline: "border border-border bg-white hover:bg-primary-soft text-text",
    ghost: "text-text-soft hover:bg-primary-soft",
    danger: "bg-danger hover:brightness-95 text-white",
    success: "bg-success hover:brightness-95 text-white"
  };

  return (
    <motion.button
      whileHover={disabled || loading ? undefined : { y: -1 }}
      whileTap={disabled || loading ? undefined : { scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 rounded-xl
        font-medium transition-colors disabled:opacity-60
        disabled:cursor-not-allowed ${sizes} ${variants[variant]} ${className}`}
      {...(rest as any)}
    >
      {loading ? (
        <>
          <span
            className="inline-block w-3.5 h-3.5 rounded-full border-2
                       border-current border-r-transparent animate-spin"
          />
          {loadingText}
        </>
      ) : (
        <>
          {icon}
          {children}
        </>
      )}
    </motion.button>
  );
}
