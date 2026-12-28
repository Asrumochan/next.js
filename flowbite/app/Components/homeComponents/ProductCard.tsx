import Image from "next/image";
import Link from "next/link";
import propertyImage from "../../../assets/asd.webp";

const ProductCard = () => {
  return (
    <figure className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center">
      <Image
        className="h-[500px] w-[500px] object-cover"
        src={propertyImage}
        alt="Modern apartment building surrounded by greenery"
      />
      <h3 className="mt-4 text-2xl text-black">Brookefield Garden Residence</h3>
      <p className="mt-2 text-center text-black">
        A bright apartment in a gated community in Brookefield, Bengaluru.
      </p>
      <Link
        href="/product/1"
        className="mt-5 rounded-lg bg-amber-500 px-4 py-2 font-medium text-black transition hover:bg-amber-400"
      >
        View details
      </Link>
    </figure>
  );
};

export default ProductCard;
