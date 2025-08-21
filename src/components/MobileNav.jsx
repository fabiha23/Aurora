"use client";
import Link from "next/link";
import React, { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { ModeToggle } from "./ui/theme-toggle";

const MobileNav = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  return (
    <div>
      <div className="flex items-center gap-1 sm:hidden">
        <ModeToggle></ModeToggle>
        <button className=" text-popover dark:text-popover text-3xl z-50" onClick={toggleMenu}>
        {isOpen ? <HiX /> : <HiMenu />}
      </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`sm:hidden absolute w-[50vh] right-0 bg-secondary text-secondary-foreground flex flex-col gap-4 p-6 transition-all duration-300 ${
          isOpen
            ? "max-h-screen opacity-100"
            : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <Link
          href="/products"
          className="hover:text-accent transition-colors duration-200"
        >
          Products
        </Link>
        <Link
          href="/about"
          className="hover:text-accent transition-colors duration-200"
        >
          About Us
        </Link>
        <Link
          href="/login"
          className="hover:text-accent transition-colors duration-200"
        >
          Login
        </Link>
      </div>
    </div>
  );
};

export default MobileNav;
