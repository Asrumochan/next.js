import Image from "next/image";
import Link from "next/link";

const ProductCard = ({ data }: { data: any }) => {
  const { title, description, price, thumbnail } = data;
  return (
    <>
      {data ? (
        <figure className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center">
          <Image
            className="h-[200px] w-[500px] object-cover"
            src={thumbnail}
            alt="Modern apartment building surrounded by greenery"
          />
          <h3 className="mt-4 text-2xl text-black">
            {title} {price}
          </h3>
          <p className="mt-2 text-center text-black">{description}</p>
          <Link
            href="/product/1"
            className="mt-5 rounded-lg bg-amber-500 px-4 py-2 font-medium text-black transition hover:bg-amber-400"
          >
            View details
          </Link>
        </figure>
      ) : (
        <figure></figure>
      )}
    </>
  );
};

export default ProductCard;
