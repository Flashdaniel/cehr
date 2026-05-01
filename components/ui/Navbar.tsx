"use client";

import Image from "next/image";
import Link from "next/link";
import PrimaryLinkButton from "./PrimaryLinkButton";
import SecondaryLinkButton from "./SecondaryLinkButton";
import { usePathname } from "next/navigation";

type Pages = {
  name: string;
  href: string;
};

const pages: Pages[] = [
  { name: "Platform", href: "/platform" },
  { name: "For Providers", href: "/" },
  { name: "For Patients", href: "/patients" },
  { name: "Public Health", href: "/public-health" },
  { name: "About", href: "/about-us" },
];

function Navbar() {
  const pathname = usePathname();

  const hasPathname = ["/platform", "/about-us"].includes(pathname);

  // Function to close drawer when a link is clicked
  const closeDrawer = () => {
    const checkbox = document.getElementById(
      "mobile-drawer",
    ) as HTMLInputElement;
    if (checkbox) checkbox.checked = false;
  };

  return (
    <>
      {/* Navbar - Sticky, positioned outside drawer */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 ${hasPathname ? "bg-[#F8F6FF]" : "bg-[#0D1140]"} w-full`}
      >
        <div className="mx-auto max-w-304 px-4">
          <div className="navbar justify-between px-0">
            <div className="flex">
              {/* 2. Menu Button (Hidden on Desktop) */}
              <label
                htmlFor="mobile-drawer"
                className={`btn btn-ghost hover:bg-transparent lg:hidden ${hasPathname ? "text-[#535353]" : "text-white"} px-0 mr-4`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-7 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {" "}
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h7"
                  />{" "}
                </svg>
              </label>

              <Link href="/">
                <Image
                  src={`${hasPathname ? "/cehr-logo-2.svg" : "/cehr-logo.svg"}`}
                  alt="CEHR Logo"
                  width={103}
                  height={37}
                />
              </Link>
            </div>

            <div className="hidden lg:flex">
              <ul
                className={`menu menu-horizontal px-1 ${hasPathname ? "text-[#535353]" : "text-white"}`}
              >
                {pages.map((page) => (
                  <li key={page.name}>
                    <Link
                      className={`text-[16px] rounded-lg transition-colors duration-200 ${
                        hasPathname
                          ? "hover:bg-[#535353]/10"
                          : "hover:bg-white/10"
                      }`}
                      href={page.href}
                    >
                      {page.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-3">
              <SecondaryLinkButton
                href="/"
                variant={hasPathname}
                className="flex"
              >
                Request Demo
              </SecondaryLinkButton>
              <PrimaryLinkButton href="/" className="hidden sm:flex">
                Get Started
              </PrimaryLinkButton>
            </div>
          </div>
        </div>
      </nav>

      {/* 1. drawer-end makes it slide from the right */}
      <div className="drawer drawer-end">
        <input id="mobile-drawer" type="checkbox" className="drawer-toggle" />

        <div className="drawer-content flex flex-col pt-16">
          {/* Content goes here - pt-16 accounts for fixed navbar */}
        </div>

        {/* 3. The Sidebar Side */}
        <div className="drawer-side z-50">
          <label
            htmlFor="mobile-drawer"
            aria-label="close sidebar"
            className="drawer-overlay"
          ></label>

          {/* min-h-full ensures it spans the whole height */}
          <ul
            className={`menu p-4 sm:p-6 w-64 sm:w-80 min-h-full ${hasPathname ? "bg-[#F8F6FF] text-[#535353]" : "bg-[#0D1140] text-white"} text-sm sm:text-lg`}
          >
            {/* Close button inside menu */}
            <div className="flex justify-end mb-8">
              <label
                htmlFor="mobile-drawer"
                className={`btn btn-ghost ${hasPathname ? "border-0 hover:bg-[#535353]/30 text-[#535353]" : "hover:bg-white/30 text-white"} btn-circle`}
              >
                ✕
              </label>
            </div>

            {pages.map((page) => (
              <li key={page.name} className="border-b border-white/10">
                <Link
                  className={`py-4 rounded-lg transition-colors duration-200 ${
                    hasPathname ? "hover:bg-[#535353]/10" : "hover:bg-white/10"
                  }`}
                  href={page.href}
                  onClick={closeDrawer}
                >
                  {page.name}
                </Link>
              </li>
            ))}

            {/* Action buttons inside mobile menu */}
            <div className="mt-8 flex flex-col gap-4">
              <SecondaryLinkButton
                variant={hasPathname}
                href="/"
                onClick={closeDrawer}
              >
                Request Demo
              </SecondaryLinkButton>
              <PrimaryLinkButton href="/" onClick={closeDrawer}>
                Get Started
              </PrimaryLinkButton>
            </div>
          </ul>
        </div>
      </div>
    </>
  );
}

export default Navbar;
