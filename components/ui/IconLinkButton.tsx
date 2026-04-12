"use client";

import Link from "next/link";
import { ReactNode } from "react";

type IconLinkButtonProps = {
  href: string;
  children: ReactNode;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  className?: string;
  onClick?: () => void;
};

export default function IconLinkButton({
  href,
  children,
  icon,
  iconPosition = "left",
  className = "",
  onClick,
}: IconLinkButtonProps) {
  return (
    <Link
      href={href}
      className={`items-center gap-2 ${className}`}
      onClick={onClick}
    >
      {icon && iconPosition === "left" ? <span>{icon}</span> : null}
      <span>{children}</span>
      {icon && iconPosition === "right" ? <span>{icon}</span> : null}
    </Link>
  );
}
