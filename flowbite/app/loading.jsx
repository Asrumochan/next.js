import React from "react";
import Image from "next/image";
import propertyImage from "../assets/asd.webp";

const Loading = () => {
  return (
    <main
      className="flex min-h-[70vh] items-center justify-center bg-stone-50 px-5 py-14"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <section className="w-full max-w-3xl overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xl shadow-stone-900/5 sm:grid sm:grid-cols-2">
        <div className="relative min-h-64 sm:min-h-[390px]">
          <Image
            className="object-cover"
            src={propertyImage}
            alt=""
            fill
            priority
            sizes="(max-width: 640px) 100vw, 384px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/55 via-transparent to-transparent" />
          <p className="absolute bottom-6 left-6 rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-xs font-medium tracking-wide text-white backdrop-blur-md">
            FIND YOUR PLACE
          </p>
        </div>

        <div className="flex flex-col justify-center p-8 sm:p-10">
          <div className="flex items-center gap-3">
            <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-amber-100">
              <span className="absolute h-6 w-6 animate-ping rounded-full bg-amber-500/30" />
              <span className="relative h-3 w-3 rounded-full bg-amber-600" />
            </span>
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-700">
              One moment
            </span>
          </div>

          <h1 className="mt-6 text-3xl font-semibold tracking-tight text-stone-900">
            Getting things ready
          </h1>
          <p className="mt-3 leading-7 text-stone-600">
            We’re preparing the details for you. This should only take a moment.
          </p>

          <div className="mt-8 space-y-3" aria-hidden="true">
            <div className="h-2.5 w-full animate-pulse rounded-full bg-stone-100" />
            <div className="h-2.5 w-4/5 animate-pulse rounded-full bg-stone-100 [animation-delay:150ms]" />
            <div className="h-2.5 w-2/3 animate-pulse rounded-full bg-stone-100 [animation-delay:300ms]" />
          </div>
        </div>
      </section>
    </main>
  );
};

export default Loading;
