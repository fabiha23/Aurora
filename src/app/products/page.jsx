import ReUsableButton from "@/components/ui/ReUsableButton";
import dbconnect from "@/lib/dbconnect";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Products = async () => {
  const productsCollection = dbconnect("products");
  const products = await productsCollection.find({}).toArray();

  return (
    <div className="max-w-8xl xl:mx-auto xl:px-9 lg:px-6 mx-3 py-8">
      <h1 className="text-3xl font-bold text-foreground mb-8 text-center">
        Our Products
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <div
            key={p._id}
            className="border border-ring/40 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden flex flex-col"
          >
            {/* Full-width image */}
            <Image
              src={p.image}
              alt={p.name}
              width={600} 
              height={300}
              className="w-full h-60 object-cover"
            />

            {/* Content */}
            <div className="flex-grow p-5 flex flex-col">
              <h2 className="text-lg font-semibold">{p.name}</h2>
              <p className="text-sm text-foreground/80 mt-2 line-clamp-2">
                {p.description}
              </p>
              {/* This div will stick to the bottom */}
              <div className="mt-auto pt-4">
                <div className="flex justify-between items-center">
                  <p className="font-semibold text-lg">${p.price}</p>
                  {/* Button */}
                  <Link href={`/products/${p._id}`}>
                    <ReUsableButton variant="primary" withIcon>
                      View Details
                    </ReUsableButton>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;