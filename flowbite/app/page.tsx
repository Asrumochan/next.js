import Image from "next/image";
import BannerSection from "./Components/homeComponents/BannerSection";
import LatestProduct from "./Components/homeComponents/LatestProduct";

export default function Home() {
  return (
    <>
      <BannerSection />
      <LatestProduct />
    </>
  );
}
