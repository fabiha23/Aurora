import Image from "next/image";
import React from "react";
import banner from "../../public/banner.jpg"; 

const Banner = () => {
  return (
    <div className="relative w-full h-[50vh] overflow-hidden">
      {/* Background Image */}
      <Image
        src={banner}
        alt="Banner Background"
        fill
        priority
        className="object-cover"
      />

      {/* Overlay content */}
      <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold text-popover">
          Welcome to Aurora
        </h1>
        <p className="mt-4 text-lg md:text-2xl text-popover max-w-2xl">
          Discover timeless beauty with our exclusive collection of makeup essentials.
        </p>
      </div>
    </div>
  );
};

export default Banner;
