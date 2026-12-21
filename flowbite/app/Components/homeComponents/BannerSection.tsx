"use client";
import { useState } from "react";
import { IoIosCloseCircle } from "react-icons/io";
const BannerSection = () => {
  const [openModal, setOpenModal] = useState(false);

  const enquireHandler = () => {
    setOpenModal(true);
    alert("CLicked");
  };
  return (
    <>
      <div
        className={`w-[350px] fixed ${openModal ? "top-[40%]" : "top-[-1000px]"} left-[40%] transform translate-x-0.5 translate-y-0.5 bg-gray-500 px-10 py-10`}
      >
        <form className="max-w-sm mx-auto">
          <div className="flex items-center justify-between">
            <h3>Enquire Now</h3>

            <button onClick={() => setOpenModal(false)}>
              <IoIosCloseCircle size={24} />
            </button>
          </div>
          <br />
          <div className="mb-5">
            <label
              htmlFor="email"
              className="block mb-2.5 text-sm font-medium text-heading"
            >
              Your email
            </label>
            <input
              type="email"
              id="email"
              className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
              placeholder="name@flowbite.com"
            />
          </div>
          <div className="mb-5">
            <label
              htmlFor="password"
              className="block mb-2.5 text-sm font-medium text-heading"
            >
              Your password
            </label>
            <input
              type="password"
              id="password"
              className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
              placeholder="••••••••"
            />
          </div>
          <label htmlFor="remember" className="flex items-center mb-5">
            <input
              id="remember"
              type="checkbox"
              defaultValue=""
              className="w-4 h-4 border border-default-medium rounded-xs bg-neutral-secondary-medium focus:ring-4 focus:ring-brand-medium"
            />
            <p className="ms-2 text-sm font-medium text-heading select-none">
              I agree with the{" "}
              <a href="#" className="text-fg-brand hover:underline">
                terms and conditions
              </a>
              .
            </p>
          </label>
          <button
            type="submit"
            className="text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
          >
            Submit
          </button>
        </form>
      </div>
      <section className='bg-[url("https://www.luxuryroof.in/_next/image?url=%2Fimags%2FEmbassy-Lake-Terraces-Elevation-Hebbal-Kempapura-Bangalore.webp&w=2048&q=75")] bg-center bg-cover h-screen w-full'>
        <div className="mx-w-[1280px] mx-auto h-full flex flex-col items-center">
          <h1 className="text-2xl text-white text-center">
            Gated apartment communities and furnished short-stay rentals cluster
            <br />
            Brookefield, Bengaluru.
          </h1>
          <p className="text-center mt-3">
            Balcony units with pool, gym, library, basketball court, and two
            kids' play areas; some unshaded parking.
          </p>
          <button
            onClick={enquireHandler}
            className="bg-amber-950 p-3 cursor-pointer rounded-2xl"
          >
            Enquire Now
          </button>
        </div>
      </section>
    </>
  );
};

export default BannerSection;
