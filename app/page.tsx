import HeroSection from "../components/homepage/hero/HeroSection";
import BrandsCategoriesSection from "../components/homepage/brands-categories/BrandsCategoriesSection";
import DealsSection from "../components/homepage/deals/DealsSection";
import MembershipBanner from "../components/homepage/membership/MembershipBanner";
import BestSellersSection from "../components/homepage/best-sellers/BestSellersSection";
import BrandPromotionsSection from "../components/homepage/brand-promotions/BrandPromotionsSection";
import CellphonesSection from "../components/homepage/cellphones/CellphonesSection";
import LaptopsSection from "../components/homepage/laptops/LaptopsSection";
import CategoryPromotionsSection from "../components/homepage/category-promotions/CategoryPromotionsSection";
import CategoryGrid from "../components/homepage/category-grid/CategoryGrid";
import BottomPromotionsSection from "../components/homepage/bottom-promotions/BottomPromotionsSection";
import RecentlyViewedSection from "../components/homepage/recently-viewed/RecentlyViewedSection";



export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-[1440px] px-3 sm:px-5 lg:px-8">
    <HeroSection />
       <BrandsCategoriesSection />
      <DealsSection />
      <MembershipBanner />
      <BestSellersSection />
      <BrandPromotionsSection />
      <CellphonesSection />
      <LaptopsSection />
      <CategoryPromotionsSection />
      <CategoryGrid />
        <BottomPromotionsSection />
       <RecentlyViewedSection />
    </main>
  );
}