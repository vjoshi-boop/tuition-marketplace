"use client";

import React from "react";

type InputProps =
  React.InputHTMLAttributes<HTMLInputElement>;

export default function FormInput ({
  className = "",
  ...props
}: InputProps) {
  return (
    <input
      {...props}
      className={`
        w-full rounded-xl border border-slate-300
        px-4 py-3 outline-none transition
        focus:border-black
        disabled:cursor-not-allowed
        disabled:opacity-50
        ${className}
      `}
    />
  );
}