import React from "react";
import Image from "next/image";
import propertyImage from "../assets/asd.webp";

const NotFound = () => {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-5xl flex-col items-center justify-center gap-6 px-6 py-12 text-center">
      <Image
        className="h-72 w-full max-w-xl rounded-2xl object-cover"
        src={propertyImage}
        alt="Modern apartment building surrounded by greenery"
        priority
      />
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-amber-700">
          404
        </p>
        <h1 className="mt-2 text-3xl font-bold text-white">
          Page not found
        </h1>
        <p className="mt-3 text-gray-600">
          The page you are looking for may have moved or no longer exists.
        </p>
        <a
          className="mt-6 inline-block rounded-lg bg-amber-600 px-5 py-3 font-medium text-white hover:bg-amber-700"
          href="/"
        >
          Back to home
        </a>
      </div>
    </main>
  );
};

export default NotFound;
