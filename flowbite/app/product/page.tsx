"use client";
import React, { useEffect, useState } from "react";
import ProductCard from "../Components/homeComponents/ProductCard";
import axios from "axios";

const Product = () => {
  const [products, setProducts] = useState([]);

  const getProducts = () => {
    axios
      .get("https://dummyjson.com/products")
      .then((res) => setProducts(res.data.products));
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div>
      <h1 className="text-3xl text-center py-10">Product</h1>
      <div className="max-w-[1320px] mx-auto mt-10">
        <div className="grid grid-cols-4 gap-4">
          {products.map((product, index) => (
            <ProductCard key={index} data={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Product;
