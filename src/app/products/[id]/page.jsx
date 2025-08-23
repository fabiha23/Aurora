import React from "react";
import Image from "next/image";
import { getSingleProduct } from "@/lib/getSingleProduct";

const SingleProduct = async({params}) => {
    const {id}=await params;
    const product = await getSingleProduct(id);
    console.log(product);
  return (
    <div className=" bg-background py-12">
      <div className="  max-w-8xl mx-auto border-ring/40 xl:mx-9 border-1 overflow-hidden rounded-xl shadow-md flex flex-col bg-muted md:flex-row gap-8">
        
        {/* Product Image */}
        <div className="md:w-1/2 flex justify-center items-center bg-gray-100">
          <Image
            src={product.image}
            alt={product.name}
            width={500}
            height={500}
            className="rounded-xl object-cover w-full h-full"
          />
        </div>

        {/* Product Details */}
        <div className="md:w-1/2 p-6 flex flex-col justify-between ">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-4">
              {product?.name}
            </h1>
            <p className="text-foreground/80  mb-2"><strong>Brand:</strong> {product.brand}</p>
            <p className="text-foreground/80 mb-2"><strong>SKU:</strong> {product.sku}</p>
            <p className="text-foreground/80 mb-6"><strong>Stock:</strong> {product.stock}</p>
            <p className="text-foreground/60 mb-6">{product.description}</p>
            <p className="text-2xl font-semibold text-foreground mb-6">
              ${product.price}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SingleProduct;
