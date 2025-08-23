import React from "react";
import Link from "next/link";
import Image from "next/image";

const highlights = [
  {
    id: 1,
    name: "Eyeshadow Palette",
    description: "Blend vibrant shades for a bold and flawless look.",
    image: "/images/eyeshadow.jpg", // put your own image in public/images
  },
  {
    id: 2,
    name: "Matte Lipstick",
    description: "Long-lasting color that defines your perfect pout.",
    image: "/images/lipstick.jpg",
  },
  {
    id: 3,
    name: "Glow Highlighter",
    description: "Radiance in every stroke for your timeless glow.",
    image: "/images/highlighter.jpg",
  },
];

const ProductHighlight = () => {
  return (
    <section className="py-16 px-6 md:px-20 bg-background">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-foreground mb-4">
          Featured Products
        </h2>
        <p className="text-muted-foreground mb-10">
          Discover our best-selling beauty essentials, crafted to enhance your
          natural glow.
        </p>

        {/* Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlights.map((item) => (
            <div
              key={item.id}
              className="bg-card shadow-lg rounded-2xl overflow-hidden hover:shadow-xl transition"
            >
              <div className="relative h-52 w-full">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-foreground">
                  {item.name}
                </h3>
                <p className="text-sm text-muted-foreground mt-2">
                  {item.description}
                </p>
                <Link
                  href="/products"
                  className="inline-block mt-4 text-accent font-medium hover:underline"
                >
                  Shop Now →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductHighlight;
