"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="relative h-12 w-32 md:h-16 md:w-40 shrink-0">
          <Image
            src="/logo.png"
            alt="Itaewon Cafe Logo"
            fill
            className="object-contain"
            priority
          />
        </Link>

        {/* Navigation & Button */}
        <div className="flex items-center gap-6 md:gap-8">
          <div className="hidden md:flex items-center gap-6">
            {["About", "Menu", "Gallery", "Visit", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`transition-colors font-medium ${
                  isScrolled
                    ? "text-gray-800 hover:text-[#a89968]"
                    : "text-white text-shadow-lg"
                }`}
              >
                {item}
              </a>
            ))}
          </div>

          <a
            href="#visit"
            className="bg-[#a89968] hover:bg-[#99885c] text-white font-semibold px-5 py-2 rounded-md shadow-sm transition-all"
          >
            Visit Us
          </a>
        </div>
      </div>
    </nav>
  );
}
