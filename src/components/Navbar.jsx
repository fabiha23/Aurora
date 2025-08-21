"use client";
import Link from "next/link";
import { ModeToggle } from "./ui/theme-toggle";
import logo from "../../public/logo.png";
import Image from "next/image";
import MobileNav from "./MobileNav";

const Navbar = () => {
  return (
    <nav className="py-4 px-6 flex justify-between items-center relative bg-secondary z-50">
      {/* Logo */}
      <h2 className="text-xl font-semibold flex items-end">
        <Image src={logo} alt="logo" className="w-7" />
        <span className="-ml-1 hidden sm:block text-popover dark:text-popover">
          urora
        </span>
      </h2>
      <MobileNav></MobileNav>

      {/* Desktop Menu */}
      <ul className="hidden sm:flex gap-6 items-center text-lg font-medium text-popover dark:text-popover">
        <li>
          <Link
            href="/products"
            className="hover:text-accent transition-colors duration-200"
          >
            Products
          </Link>
        </li>
        <li>
          <Link
            href="/about"
            className="hover:text-accent transition-colors duration-200"
          >
            About Us
          </Link>
        </li>
        <li>
          <Link
            href="/login"
            className="hover:text-accent transition-colors duration-200"
          >
            Login
          </Link>
        </li>
        <li className="text-black">
          <ModeToggle />
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
