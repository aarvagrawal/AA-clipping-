"use client";

import React from "react";

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
  hint?: string;
};

export function Input({
  label,
  error,
  hint,
  className = "",
  id,
  ...rest
}: Props) {
  const inputId = id || rest.name;

  return (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-text"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`w-full bg-white border rounded-xl px-4 py-2.5 text-sm
          text-text placeholder:text-text-soft/60 transition-colors
          ${
            error
              ? "border-danger focus:border-danger"
              : "border-border focus:border-primary"
          } ${className}`}
        {...rest}
      />
      {hint && !error && <p className="text-xs text-text-soft">{hint}</p>}
      {error && <p className="text-xs text-danger">{error}</p>}
    </div>
  );
}
