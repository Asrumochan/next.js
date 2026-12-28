import React from "react";
import Image from "next/image";
import propertyImage from "../../../assets/asd.webp";

const ProductCard = () => {
  return (
    <figure className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center">
      <Image
        className="h-[500px] w-[500px] object-cover"
        src={propertyImage}
        alt="Modern apartment building surrounded by greenery"
      />
      <h3 className="text-black text-2xl">Product1</h3>
      <p className="text-black">
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Amet a at
        sequi deleniti voluptas assumenda temporibus veritatis sed doloremque
        fugit.
      </p>
      <button className="bg-amber-500 text-black px-4 py-2 rounded">
        Read More
      </button>
    </figure>
  );
};

export default ProductCard;
