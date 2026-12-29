import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductDetails } from "@/app/services/productApi";

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProductDetails(id);

  if (!product?.id) notFound();

  const originalPrice = product.price / (1 - product.discountPercentage / 100);
  const images = product.images?.length ? product.images : [product.thumbnail];

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/product-server"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-amber-700"
        >
          <span aria-hidden="true">←</span> Back to products
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <section aria-label="Product images">
            <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 sm:aspect-[5/4]">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="h-full w-full object-contain"
              />
              <span className="absolute left-4 top-4 rounded-full bg-rose-600 px-3 py-1.5 text-sm font-bold text-white">
                Save {Math.round(product.discountPercentage)}%
              </span>
            </div>
            {images.length > 1 && (
              <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5">
                {images.slice(0, 5).map((image: string, index: number) => (
                  <div
                    key={`${image}-${index}`}
                    className="flex aspect-square items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-2"
                  >
                    <img
                      src={image}
                      alt={`${product.title} view ${index + 1}`}
                      className="h-full w-full object-contain"
                    />
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold capitalize text-amber-900">
                {product.category}
              </span>
              <span className="text-sm font-medium text-amber-600">
                ★ {product.rating} rating
              </span>
              <span className="text-sm text-slate-500">· SKU {product.sku}</span>
            </div>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {product.title}
            </h1>
            {product.brand && (
              <p className="mt-2 text-slate-500">by {product.brand}</p>
            )}

            <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="text-3xl font-bold text-slate-900">
                ${product.price.toFixed(2)}
              </span>
              <span className="text-lg text-slate-400 line-through">
                ${originalPrice.toFixed(2)}
              </span>
              <span className="text-sm font-semibold text-emerald-700">
                {product.availabilityStatus} ({product.stock} available)
              </span>
            </div>

            <p className="mt-6 leading-7 text-slate-600">{product.description}</p>

            <div className="mt-7 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  Shipping
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  {product.shippingInformation}
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  Returns
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  {product.returnPolicy}
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  Warranty
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  {product.warrantyInformation}
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  Minimum order
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  {product.minimumOrderQuantity} items
                </p>
              </div>
            </div>

            {product.tags?.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {product.tags.map((tag: string) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-200 px-3 py-1 text-xs capitalize text-slate-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </section>
        </div>

        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-slate-900">Customer reviews</h2>
          {product.reviews?.length ? (
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {product.reviews.map((review: any, index: number) => (
                <article
                  key={`${review.reviewerName}-${index}`}
                  className="rounded-2xl bg-slate-50 p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold text-slate-900">
                      {review.reviewerName}
                    </p>
                    <p className="shrink-0 text-sm font-medium text-amber-600">
                      ★ {review.rating}/5
                    </p>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {review.comment}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <p className="mt-3 text-slate-600">No reviews yet.</p>
          )}
        </section>
      </div>
    </main>
  );
}
