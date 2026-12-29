import React from "react";
import { getProducts } from "../services/productApi";
import ProductCard from "../Components/homeComponents/ProductCard";

const ProductServer = async () => {
  const data = await getProducts();
  console.log(data);
  return (
    <div>
      <h1 className="text-3xl text-center py-10">Product</h1>
      <div className="max-w-[1320px] mx-auto mt-10">
        <div className="grid grid-cols-4 gap-4">
          {data.map((product: any, index: number) => (
            <ProductCard key={index} data={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductServer;
