import React from "react";

const BannerSection = () => {
  return (
    <section className='bg-[url("https://www.luxuryroof.in/_next/image?url=%2Fimags%2FEmbassy-Lake-Terraces-Elevation-Hebbal-Kempapura-Bangalore.webp&w=2048&q=75")] bg-center bg-cover h-screen w-full'>
      <div className="mx-w-[1280px] mx-auto h-full flex flex-col items-center">
        <h1 className="text-2xl text-white text-center">
          Gated apartment communities and furnished short-stay rentals cluster
          <br />
          Brookefield, Bengaluru.
        </h1>
        <p className="text-center mt-3">
          Balcony units with pool, gym, library, basketball court, and two kids'
          play areas; some unshaded parking.
        </p>
        <button className="bg-amber-950 p-3 cursor-pointer">Enquire Now</button>
      </div>
    </section>
  );
};

export default BannerSection;
