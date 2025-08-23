"use client";
import Link from "next/link";
import { ModeToggle } from "./ui/theme-toggle";
import logo from "../../public/logo.png";
import Image from "next/image";
import { useSession, signOut } from "next-auth/react";

const Navbar = () => {
  const { data: session, status } = useSession();
  console.log(status);

  return (
    <nav className="py-4 flex justify-between items-center bg-secondary">
      {/* Logo */}
      <Link href="/">
        <h2 className="text-2xl font-semibold flex items-center">
          <Image src={logo} alt="logo" className="w-7" />
          <span className="-ml-1 hidden sm:block text-secondary-foreground ">
            urora
          </span>
        </h2>
      </Link>

      {/* Desktop Menu */}
      <ul className="hidden sm:flex gap-6 items-center text-lg font-medium text-secondary-foreground ">
        <li>
          <Link
            href="/"
            className="hover:text-accent transition-colors duration-200"
          >
            Home
          </Link>
        </li>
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
            className="hover:text-accent  transition-colors duration-200"
          >
            About Us
          </Link>
        </li>

        {status === "authenticated" ? (
          <>
            <li>
              <Link
                href="/dashboard"
                className="hover:text-accent transition-colors duration-200"
              >
                Dashboard
              </Link>
            </li>
            <li>
              <button
                onClick={() => signOut()}
                className="border-secondary-foreground border-1 py-1.5 px-3 rounded-md hover:bg-accent transition-all duration-200"
              >
                Logout
              </button>
            </li>
          </>
        ) : (
          <li>
            <Link
              href="/login"
              className="border-secondary-foreground border-1 py-1.5 px-3 rounded-md hover:bg-accent transition-all duration-200"
            >
              Login
            </Link>
          </li>
        )}

        <li className="text-black">
          <ModeToggle />
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
