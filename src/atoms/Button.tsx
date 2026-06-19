type ButtonProps =
    React.ButtonHTMLAttributes<HTMLButtonElement> & {
        variant?: "primary" | "secondary" | "danger";
        loading?: boolean;
        loadingText?: string;
    };

export default function Button({
    children,
    variant = "primary",
    loading,
    loadingText,
    className = "",
    ...props
}: ButtonProps) {
    const variants = {
        primary:
            "bg-black text-white",

        secondary:
            "border bg-white text-black",
        danger:
            "border bg-red-500 text-white hover:bg-red-600",
    };

    return (
        <button
            {...props}
            disabled={
                loading || props.disabled
            }
            className={`
        rounded-xl px-4 py-3
        transition
        disabled:opacity-50
        disabled:cursor-not-allowed
        ${variants[variant]}
        ${className}
      `}
        >
            {loading
                ? loadingText || "Loading..."
                : children}
        </button>
    );
}