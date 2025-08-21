import Link from "next/link";
import { ModeToggle } from "./ui/theme-toggle";
import logo from "../../public/capital-a-removebg-preview.png"
import Image from "next/image";

const Navbar = () => {
  return (
    <nav className="  py-4 px-6 flex justify-between items-center">
      {/* Logo / Brand */}
      <h2 className="text-xl font-semibold flex items-end"><Image src={logo} alt="logo"></Image><span className="-ml-1 text-accent">urora Gallery</span></h2>

      {/* Navigation Links */}
      <ul className="flex gap-4 items-center text-lg font-semibold">
        <li>
          <Link
            href="/products"
            className="text-primary hover:text-accent transition-colors duration-200"
          >
            Products
          </Link>
        </li>
        <li>
          <Link
            href="/login"
            className="text-secondary hover:text-accent transition-colors duration-200"
          >
            Login
          </Link>
        </li>
        <ModeToggle></ModeToggle>
      </ul>
    </nav>
  );
};

{/* <a href="https://www.flaticon.com/free-icons/letter-a" title="letter a icons">Letter a icons created by NajmunNahar - Flaticon</a> */}

export default Navbar;
