import Link from "next/link";

type Product = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  shippingInformation: string;
  availabilityStatus: string;
  thumbnail: string;
};

const ProductCard = ({ data }: { data: Product }) => {
  const originalPrice = data.price / (1 - data.discountPercentage / 100);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
      <Link
        href={`/product/${data.id}`}
        className="relative block aspect-[4/3] overflow-hidden bg-slate-50"
        aria-label={`View ${data.title}`}
      >
        <img
          className="h-full w-full object-contain p-5 transition duration-300 group-hover:scale-105"
          src={data.thumbnail}
          alt={data.title}
        />
        <span className="absolute left-3 top-3 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold capitalize text-amber-800">
          {data.category}
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-rose-600 px-2.5 py-1 text-xs font-bold text-white">
          -{Math.round(data.discountPercentage)}%
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-amber-600">★ {data.rating.toFixed(1)}</p>
          <p className="text-right text-xs text-slate-500">{data.availabilityStatus}</p>
        </div>
        <h2 className="mt-2 line-clamp-1 text-lg font-semibold text-slate-900">
          {data.title}
        </h2>
        <p className="mt-1 line-clamp-2 min-h-10 text-sm leading-5 text-slate-600">
          {data.description}
        </p>

        <div className="mt-4 flex items-baseline gap-2">
          <span className="text-xl font-bold text-slate-900">${data.price.toFixed(2)}</span>
          <span className="text-sm text-slate-400 line-through">
            ${originalPrice.toFixed(2)}
          </span>
        </div>
        <p className="mt-1 text-xs text-slate-500">
          {data.stock} in stock · {data.shippingInformation}
        </p>

        <Link
          href={`/product/${data.id}`}
          className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
        >
          View details
        </Link>
      </div>
    </article>
  );
};

export default ProductCard;
