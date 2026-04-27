import Navbar from "@/components/ui/Navbar";
import Image from "next/image";
import Link from "next/link";
import React from "react";

function Footer() {
  type Social = {
    name: string;
    href: string;
    icon: React.ReactNode;
  };

  const socials: Social[] = [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com",
      icon: (
        <Image
          src="/icons/linkedin.svg"
          alt="LinkedIn"
          width={40}
          height={40}
        />
      ),
    },
    {
      name: "Twitter",
      href: "https://www.twitter.com",
      icon: (
        <Image src="/icons/twitter.svg" alt="Twitter" width={40} height={40} />
      ),
    },
    {
      name: "Mail",
      href: "https://www.gmail.com",
      icon: <Image src="/icons/mail.svg" alt="Mail" width={40} height={40} />,
    },
  ];

  type Platform = {
    name: string;
    href: string;
  };

  const platforms: Platform[] = [
    { name: "For Patients", href: "/" },
    { name: "For Providers", href: "/" },
    { name: "Public Health", href: "/" },
    { name: "Security", href: "/" },
  ];

  type Company = {
    name: string;
    href: string;
  };

  const company: Company[] = [
    { name: "About", href: "/" },
    { name: "Careers", href: "/" },
    { name: "Blog", href: "/" },
    { name: "Contact", href: "/" },
  ];

  type Legal = {
    name: string;
    href: string;
  };

  const legal: Legal[] = [
    { name: "Privacy policy", href: "/" },
    { name: "Terms of Service", href: "/" },
    { name: "Data Governance", href: "/" },
  ];

  return (
    <div className="bg-[#080D30]">
      <div className="max-w-304 mx-auto">
        <footer className="footer sm:footer-horizontal text-base-content px-4 py-10">
          <aside className="flex flex-col gap-5">
            <Image
              src="/cehr-logo-footer.svg"
              alt="Logo"
              width={76}
              height={27.48}
              style={{ width: "auto", height: "auto" }}
            />
            <p className="leading-[22.75px] text-[#94A3B8]">
              Nigeria&apos;s National Digital Health
              <br /> Platform — connecting care,
              <br /> empowering lives.
            </p>
            <ul className="flex gap-3">
              {socials.map((social) => (
                <li key={social.name}>
                  <Link
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {social.icon}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
          <nav>
            <h6 className="footer-title opacity-100 leading-[22.75px]">
              Platform
            </h6>
            {platforms.map((platform) => (
              <Link
                key={platform.name}
                href={platform.href}
                className="link link-hover leading-[22.75px] text-[#94A3B8]"
              >
                {platform.name}
              </Link>
            ))}
          </nav>
          <nav>
            <h6 className="footer-title opacity-100 leading-[22.75px]">
              Company
            </h6>
            {company.map((companyItem) => (
              <Link
                key={companyItem.name}
                href={companyItem.href}
                className="link link-hover leading-[22.75px] text-[#94A3B8]"
              >
                {companyItem.name}
              </Link>
            ))}
          </nav>
          <nav>
            <h6 className="footer-title opacity-100 leading-[22.75px]">
              Legal
            </h6>
            {legal.map((legalItem) => (
              <Link
                key={legalItem.name}
                href={legalItem.href}
                className="link link-hover leading-[22.75px] text-[#94A3B8]"
              >
                {legalItem.name}
              </Link>
            ))}
          </nav>
        </footer>
        <footer className="footer border-t border-[#94A3B8]/20 px-4 py-10 sm:footer-horizontal text-base-content">
          <aside>
            <p className="leading-[22.75px] text-[#94A3B8] mb-4">
              © {new Date().getFullYear()} CEHR. All rights reserved. Built for
              <span className="ml-1 inline-flex">
                Nigeria.
                <Image
                  src="/icons/ng.png"
                  alt="none"
                  width={24}
                  height={24}
                  className="inline-block ml-2"
                />
              </span>
            </p>
          </aside>
          <div className="flex gap-6 max-w-304 mx-auto justify-between">
            <Link
              href="/"
              className="link link-hover leading-[22.75px] text-[#94A3B8]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/"
              className="link link-hover leading-[22.75px] text-[#94A3B8]"
            >
              Terms of Service
            </Link>
            <Link
              href="/"
              className="link link-hover leading-[22.75px] text-[#94A3B8]"
            >
              Data Governance
            </Link>
          </div>
        </footer>
      </div>
    </div>
  );
}

function layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}

export default layout;
