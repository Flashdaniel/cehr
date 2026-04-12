import React from "react";
import IconLinkButton from "./IconLinkButton";

function PrimaryLinkButton({
  children,
  href,
  icon,
  IconPosition = "right",
  className = "",
  onClick,
}: {
  children: React.ReactNode;
  href: string;
  icon?: React.ReactNode;
  IconPosition?: "left" | "right";
  className?: string;
  onClick?: () => void;
}) {
  return (
    <IconLinkButton
      href={href}
      icon={icon}
      iconPosition={IconPosition}
      className={`btn bg-[#1A56FF] text-[14px] lg:text-[16px] text-white border-none py-6 hover:bg-[#1A56FF]/80 rounded-[14px] flex ${className}`}
      onClick={onClick}
    >
      {children}
    </IconLinkButton>
  );
}

export default PrimaryLinkButton;
