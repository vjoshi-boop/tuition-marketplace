import React from "react";

type SelectProps =
  React.SelectHTMLAttributes<HTMLSelectElement> & {
    error?: string;
  };

export default function FormSelect({
  children,
  error,
  className = "",
  ...props
}: SelectProps) {
  return (
    <>
      <select
        {...props}
        className={`
          w-full rounded-xl border border-slate-300
          px-4 py-3 outline-none
          transition focus:border-black
          disabled:bg-slate-100
          ${className}
        `}
      >
        {children}
      </select>

      {error && (
        <p className="mt-1 text-sm text-red-500">
          {error}
        </p>
      )}
    </>
  );
}