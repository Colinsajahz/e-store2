import FeaturedBrands from "./FeaturedBrands";
import TopCategories from "./TopCategories";

export default function BrandsCategoriesSection() {
  return (
    <section className="space-y-4">
      <div className="grid lg:grid-cols-2 gap-4">
        <FeaturedBrands />
        <TopCategories />
      </div>
    </section>
  );
}