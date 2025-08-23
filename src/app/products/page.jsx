import products from "../../../data/products.json";

import React from "react";

const Products = () => {
  return (
    <div className="max-w-8xl xl:mx-auto xl:px-9 lg:px-6 mx-3 py-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <div key={p.id} className="border p-4 rounded-lg">
            <img
              src={p.image}
              alt={p.name}
              className="w-full h-48 object-cover rounded"
            />
            <h2 className="text-lg font-bold mt-2">{p.name}</h2>
            <p className="text-sm text-gray-500">{p.description}</p>
            <p className="font-semibold mt-2">${p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
