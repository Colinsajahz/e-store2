import HeroSidebar from "./HeroSidebar";
import HeroSlider from "./HeroSlider";
import HeroSmallBanners from "./HeroSmallBanners";
import HeroRightBanners from "./HeroRightBanners";

export default function HeroSection() {
  return (
    <section className="py-5 sm:py-7">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[230px_minmax(0,1fr)_250px]">
        <HeroSidebar />

        <div className="flex min-w-0 flex-col gap-3">
          <HeroSlider />
          <HeroSmallBanners />
        </div>

        <HeroRightBanners />
      </div>
    </section>
  );
}