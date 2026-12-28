import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import propertyImage from "../../../assets/asd.webp";

const product = {
  id: "1",
  name: "Brookefield Garden Residence",
  location: "Brookefield, Bengaluru",
  price: "Price on request",
  description:
    "A bright apartment in a gated community, with a private balcony and shared spaces for relaxing, working out, and spending time with family.",
  details: [
    ["Home type", "Apartment"],
    ["Bedrooms", "3 bedrooms"],
    ["Bathrooms", "2 bathrooms"],
    ["Outdoor space", "Private balcony"],
  ],
  amenities: ["Swimming pool", "Fitness center", "Library", "Kids’ play area"],
};

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (id !== product.id) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-stone-50 px-5 py-10 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/product"
          className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 transition hover:text-amber-700"
        >
          <span aria-hidden="true">←</span> All properties
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div className="overflow-hidden rounded-3xl bg-stone-200 shadow-sm">
            <Image
              className="h-full min-h-[360px] w-full object-cover sm:min-h-[560px]"
              src={propertyImage}
              alt="Modern apartment building surrounded by greenery"
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
          </div>

          <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-amber-700">
              Featured property
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-3 flex items-center gap-2 text-stone-600">
              <span aria-hidden="true">⌖</span> {product.location}
            </p>

            <div className="mt-7 rounded-2xl bg-stone-50 p-5">
              <p className="text-sm text-stone-500">Price</p>
              <p className="mt-1 text-2xl font-semibold text-stone-900">
                {product.price}
              </p>
            </div>

            <div className="mt-7">
              <h2 className="text-lg font-semibold text-stone-900">Details</h2>
              <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-5">
                {product.details.map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-sm text-stone-500">{label}</dt>
                    <dd className="mt-1 font-medium text-stone-800">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-7 border-t border-stone-200 pt-6">
              <h2 className="text-lg font-semibold text-stone-900">
                About this home
              </h2>
              <p className="mt-3 leading-7 text-stone-600">
                {product.description}
              </p>
            </div>

            <div className="mt-7 border-t border-stone-200 pt-6">
              <h2 className="text-lg font-semibold text-stone-900">
                Community amenities
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {product.amenities.map((amenity) => (
                  <li
                    key={amenity}
                    className="rounded-full bg-amber-50 px-3 py-2 text-sm text-amber-900"
                  >
                    {amenity}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
