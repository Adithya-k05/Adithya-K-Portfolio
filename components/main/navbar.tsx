"use client";
import { type MouseEvent, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { LINKS, NAV_LINKS, SOCIALS } from "@/constants";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  const handleHashClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith("#")) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    event.preventDefault();
    setIsMobileMenuOpen(false);

    const target = document.getElementById(href.slice(1));
    if (target) {
      const reduceMotion =
        prefersReducedMotion ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    }

    window.history.replaceState(null, "", href);
  };

  return (
    <div className="w-full h-[65px] fixed top-0 shadow-lg shadow-[#2A0E61]/50 bg-[#03001427] backdrop-blur-md z-50 px-4 sm:px-10">
      {/* Navbar Container */}
      <div className="w-full h-full flex items-center justify-between m-auto px-[6px] sm:px-[10px]">
        {/* Logo + Name */}
        <a
          href="#about-me"
          onClick={(event) => handleHashClick(event, "#about-me")}
          className="flex items-center gap-2.5 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400"
        >
          <Image
            src="/ak-logo.svg"
            alt="Adithya K monogram logo"
            width={40}
            height={40}
            draggable={false}
            priority
            className="h-10 w-10 cursor-pointer select-none"
          />
          <span className="hidden md:inline-block font-semibold tracking-tight text-gray-200 whitespace-nowrap">
            Adithya K
          </span>
        </a>

        {/* Web Navbar */}
        <div className="hidden md:flex w-auto max-w-[580px] h-full flex-row items-center justify-center md:mx-4">
          <div className="flex items-center justify-between gap-5 lg:gap-7 w-full h-auto border border-[rgba(112,66,248,0.38)] bg-[rgba(3,0,20,0.37)] px-6 py-[10px] rounded-full text-gray-200 text-sm lg:text-base whitespace-nowrap">
            {NAV_LINKS.map((link) => (
              <a
                key={link.title}
                href={link.link}
                onClick={(event) => handleHashClick(event, link.link)}
                className="cursor-pointer hover:text-[rgb(112,66,248)] transition"
              >
                {link.title}
              </a>
            ))}

            {/* My GitHub */}
            <Link
              href={LINKS.sourceCode}
              target="_blank"
              rel="noreferrer noopener"
              className="cursor-pointer hover:text-[rgb(112,66,248)] transition"
            >
              My GitHub
            </Link>
          </div>
        </div>

        {/* Social Icons (Web) */}
        <div className="hidden md:flex flex-row gap-5">
          {SOCIALS.map(({ link, name, icon: Icon }) => (
            <Link
              href={link}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={name}
              key={name}
            >
              <Icon className="h-6 w-6 text-white hover:text-purple-400 transition" />
            </Link>
          ))}
        </div>

        {/* Hamburger Menu */}
        <button
          type="button"
          className="md:hidden text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400 rounded-md p-1 text-3xl leading-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-nav-menu"
        >
          {isMobileMenuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          id="mobile-nav-menu"
          className="absolute top-[65px] left-0 w-full bg-[#030014]/95 backdrop-blur-md border-b border-[#2A0E61] p-5 flex flex-col items-center text-gray-300 md:hidden"
        >
          {/* Links */}
          <div className="flex flex-col items-center gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.title}
                href={link.link}
                className="cursor-pointer hover:text-[rgb(112,66,248)] transition text-center"
                onClick={(event) => handleHashClick(event, link.link)}
              >
                {link.title}
              </a>
            ))}
            <Link
              href={LINKS.sourceCode}
              target="_blank"
              rel="noreferrer noopener"
              className="cursor-pointer hover:text-[rgb(112,66,248)] transition text-center"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              My GitHub
            </Link>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center gap-6 mt-6">
            {SOCIALS.map(({ link, name, icon: Icon }) => (
              <Link
                href={link}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={name}
                key={name}
              >
                <Icon className="h-8 w-8 text-white" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
