import type { HTMLAttributes } from "react";

export function Card({
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-2xl bg-slate-900/80 p-5 ring-1 ring-slate-700 ${className}`}
      {...props}
    />
  );
}
