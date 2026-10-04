import React from "react";

export function Card({
  className = "",
  children
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`bg-surface border border-border rounded-2xl shadow-card
                  ${className}`}
    >
      {children}
    </div>
  );
}
