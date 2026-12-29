import HeroSection from "@/components/public/home/HeroSection";
import AboutSection from "@/components/public/home/AboutSection";
import FeaturedProductsSection from "@/components/public/home/FeaturedProductsSection";
import StatisticsSection from "@/components/public/home/StatisticsSection";
import SolutionsSwiper from "@/components/public/home/SolutionsSwiper";
import ProcessSection from "@/components/public/home/ProcessSection";
import IndustriesSection from "@/components/public/home/IndustriesSection";


export default function HomePage() {
  return (
    <>
      <SolutionsSwiper/>
      <section className="mx-auto max-w-7xl px-4 pt-6 pb-2 sm:px-6 lg:px-8">
        <h1 className="text-center text-2xl font-bold tracking-tight text-[#0F2747] sm:text-3xl lg:text-4xl">
          Automatic Gates, Industrial Doors &amp; Entrance Automation Systems in Pune
        </h1>
      </section>
      {/* <HeroSection /> */}
      <FeaturedProductsSection />
      <AboutSection />
      <IndustriesSection />

      <ProcessSection />
      {/* <StatisticsSection /> */}
    </>
  );
}