import React from "react";
import Link from "next/link";
import Image from "next/image";
import dbconnect from "@/lib/dbconnect";
import ReUsableButton from "./ui/ReUsableButton";

const ProductHighlight = async () => {
  const productsCollection = dbconnect("products");
  const highlights = await productsCollection.find({}).limit(4).toArray();
  
  return (
    <section className="py-16 bg-background">
      <div className=" text-center">
        <h2 className="text-3xl font-bold text-foreground mb-4">
          Product Highlights
        </h2>
        <p className="text-muted-foreground mb-10 max-w-2xl mx-auto">
          Discover our best-selling beauty essentials, crafted to enhance your
          natural glow.
        </p>

        {/* Highlight Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item) => (
            <div
              key={item._id}
              className="bg-card border border-ring/50 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col h-full"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={400}
                  height={300}
                  className="w-full h-60 object-cover"
                />
              </div>
              
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {item.name}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-3 flex-grow">
                  {item.description}
                </p>
                
                <div className="mt-2">
                  <Link href={`/products/${item._id}`}                       className="flex justify-center"
>
                    <ReUsableButton 
                      variant="secondary" 
                      withIcon
                    >
                      Shop Now
                    </ReUsableButton>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductHighlight;