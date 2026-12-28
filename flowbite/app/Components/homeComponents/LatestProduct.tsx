import React from "react";
import ProductCard from "./ProductCard";

const LatestProduct = () => {
  return (
    <section className="bg-lime-200 py-10">
      <h1 className="text-center font-bold text-black">Latest Product</h1>
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 gap-6 mt-10">
        <ProductCard />
      </div>
    </section>
  );
};

export default LatestProduct;
