import React, { ReactNode, MouseEvent, ElementType, ButtonHTMLAttributes } from "react";

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  children?: ReactNode;
  title?: string;
  className?: string;
  as?: ElementType;
  type?: "primary" | "secondary" | "danger" | "warning" | "success" | "info" | string; // allowing string for flexibility if needed, but stricter is better
  icon?: ReactNode;
  disabled?: boolean;
  htmlType?: "button" | "submit" | "reset";
  onClick?: (e: MouseEvent<HTMLElement>) => void;
}

export const Button: React.FC<ButtonProps> = ({
  onClick,
  children,
  title,
  className = "",
  as: Component = "div",
  type = "primary",
  icon,
  disabled = false,
  htmlType = "button",
  ...props
}) => {
  const baseClasses = "relative flex uppercase text-[11px] font-mono";

  const typeClasses =
    type === "secondary" ? "text-red-500/50" : "text-neutral-300";

  const disabledClasses = disabled
    ? "opacity-30 cursor-not-allowed"
    : "cursor-pointer";

  const handleClick = (e: MouseEvent<HTMLElement>) => {
    if (disabled) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    if (onClick) {
      onClick(e);
    }
  };

  return (
    <Component
      onClick={handleClick}
      className={`${baseClasses} ${typeClasses} ${disabledClasses} ${className}`}
      title={title}
      aria-disabled={disabled || undefined}
      disabled={Component === "button" ? disabled : undefined}
      type={Component === "button" ? htmlType : undefined}
      {...props}
    >
      {/* [ */}
      <span className="flex items-center gap-1.5">
        {icon && <span className="flex-shrink-0 opacity-75">{icon}</span>}
        {children && <span>{children}</span>}
      </span>
      {/* ] */}
    </Component>
  );
};