import Button from "@/atoms/Button";

type IconButtonProps = {
  children: React.ReactNode;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
} & React.ComponentProps<typeof Button>;

export default function IconButton({
  children,
  icon,
  iconPosition = "left",
  ...buttonProps
}: IconButtonProps) {
  return (
    <Button
      {...buttonProps}
      className={`flex items-center justify-center gap-2 ${
        buttonProps.className || ""
      }`}
    >
      {iconPosition === "left" && icon}

      <span>{children}</span>

      {iconPosition === "right" && icon}
    </Button>
  );
}