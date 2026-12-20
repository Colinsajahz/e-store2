import DealsHeader from "./DealsHeader";
import FeaturedDeal from "./FeaturedDeal";
import DealBanners from "./DealBanners";

export default function DealsSection() {
  return (
    <section className="py-8">
      <DealsHeader />

      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(260px,0.8fr)]">
        <FeaturedDeal />
        <DealBanners />
      </div>
    </section>
  );
}