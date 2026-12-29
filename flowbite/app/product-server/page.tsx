import { Suspense } from "react";
import { getProducts } from "../services/productApi";
import ProductCard from "../Components/homeComponents/ProductCard";

async function ProductList() {
  const data = await getProducts();

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {data.map((product: any) => (
        <ProductCard key={product.id} data={product} />
      ))}
    </div>
  );
}

export default function ProductServer() {
  return (
    <div>
      <h1 className="text-3xl text-center py-10">Product</h1>
      <div className="max-w-[1320px] mx-auto mt-10">
        <Suspense
          fallback={
            <p className="col-span-4 text-center" role="status">
              Loading products...
            </p>
          }
        >
          <ProductList />
        </Suspense>
      </div>
    </div>
  );
}
