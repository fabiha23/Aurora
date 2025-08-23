import React from "react";
import Link from "next/link";
import { InputWithButton } from "./Newsletter";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import Image from "next/image";
import logo from "../../public/logo.png";


const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground py-10 px-6 md:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div>
          <Link href="/">
            <h2 className="text-2xl font-semibold flex items-center">
              <Image src={logo} alt="logo" className="w-7" />
              <span className="-ml-1 hidden sm:block">
                urora
              </span>
            </h2>
          </Link>
          <p className="mt-3 text-sm text-secondary-foreground/80 max-w-sm">
            Elevating beauty through artistry — explore our exclusive makeup
            collection and find your timeless glow.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-secondary-foreground">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/products" className="hover:text-accent transition">
                Products
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-accent transition">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/login" className="hover:text-accent transition">
                Login
              </Link>
            </li>
          </ul>
        </div>

        {/* Newsletter / Socials */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-secondary-foreground">
            Stay Connected
          </h3>
          <form>
            <InputWithButton />
          </form>
          <div className="flex gap-4 mt-4 text-secondary-foreground">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent text-xl"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent text-xl"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.twitter.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent text-xl"
            >
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Note */}
      <div className="border-t border-sidebar-border mt-10 pt-6 text-center text-xs text-secondary-foreground/70">
        © {new Date().getFullYear()} Aurora Makeup Store. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
