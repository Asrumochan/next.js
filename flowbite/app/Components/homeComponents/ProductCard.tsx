import React from "react";

const ProductCard = () => {
  return (
    <figure className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center">
      <img
        className="h-[500px] w-[500px]"
        src="https://www.architecturaldigest.com/story/buzzworthy-new-buildings-architecture-article"
        alt=""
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
