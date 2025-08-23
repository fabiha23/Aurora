import React from "react";
import Image from "next/image";

const PromoSection = () => {
  return (
    <section className="bg-gradient-to-r from-pink-100 to-purple-100 py-16 px-6 md:px-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
        
        {/* Image */}
        <div className="md:w-1/2 w-full">
          {/* <Image
            src={promoImage}
            alt="Special Makeup Collection"
            className="rounded-2xl shadow-lg w-full h-auto object-cover"
          /> */}
        </div>

        {/* Text / CTA */}
        <div className="md:w-1/2 w-full flex flex-col gap-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Unleash Your Inner Glow
          </h2>
          <p className="text-muted-foreground text-base md:text-lg">
            Explore our newest makeup collection designed to enhance your natural beauty. From vibrant eyeshadow palettes to luxurious lipsticks, we have everything to make you shine!
          </p>
          <button className="mt-4 bg-primary text-secondary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition">
            Shop the Collection
          </button>
        </div>
      </div>
    </section>
  );
};

export default PromoSection;
