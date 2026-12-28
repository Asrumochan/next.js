import React from "react";

const ProductCard = () => {
  return (
    <figure className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center">
      <img className="h-[500px]"
        src="https://lh3.googleusercontent.com/gps-cs-s/ALf8eb58QY9Msx2xrOvVOdTD2-hSSQ5oNIUtavzRCFdJ5Rg_P6vPxriFqUfcVoJy_LYL_ROPnlajUs83WnrfcQFqkWaHhO9qqoTo_3vv_SblMcN_6-q0w4jAYGY-cOkoDpDaCNYmaWaT=s1360-w1360-h1020-rw"
        alt=""
      />
      <h3 className="text-black text-2xl">Product1</h3>
      <p className="text-black">
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Amet a at
        sequi deleniti voluptas assumenda temporibus veritatis sed doloremque
        fugit.
      </p>
      <button className="bg-brand text-white px-4 py-2 rounded">
        Read More
      </button>
    </figure>
  );
};

export default ProductCard;
