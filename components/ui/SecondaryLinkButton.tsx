import React from "react";
import IconLinkButton from "./IconLinkButton";

function SecondaryLinkButton({
  children,
  href,
  icon,
  IconPosition = "left",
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
      className={`btn btn-outline text-white hover:bg-white hover:text-[#535353] py-6 rounded-[14px] ${className}`}
      onClick={onClick}
    >
      {children}
    </IconLinkButton>
  );
}

export default SecondaryLinkButton;
