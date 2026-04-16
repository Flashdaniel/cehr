import React from "react";
import IconLinkButton from "./IconLinkButton";

function SecondaryLinkButton({
  children,
  href,
  icon,
  IconPosition = "left",
  variant,
  className = "",
  onClick,
}: {
  children: React.ReactNode;
  href: string;
  icon?: React.ReactNode;
  IconPosition?: "left" | "right";
  variant?: true | false;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <IconLinkButton
      href={href}
      icon={icon}
      iconPosition={IconPosition}
      className={`btn btn-outline ${variant ? "text-black hover:bg-black hover:text-white" : "text-white hover:bg-white hover:text-[#535353]"} py-6 rounded-[14px] ${className}`}
      onClick={onClick}
    >
      {children}
    </IconLinkButton>
  );
}

export default SecondaryLinkButton;
