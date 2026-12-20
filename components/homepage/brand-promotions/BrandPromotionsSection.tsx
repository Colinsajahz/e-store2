import BrandPromotionCard, {
  type BrandPromotion,
} from "./BrandPromotionCard";

const promotions: BrandPromotion[] = [
  {
    id: 1,
    brand: "Samsung",
    title: "Discover Something Amazing",
    description: "Explore innovative devices and smart technology.",
    image: "/images/brand-promotions/samsung-promo.jpg",
    href: "/brands/samsung",
    buttonText: "Shop Samsung",
  },
  {
    id: 2,
    brand: "Apple",
    title: "Technology That Inspires",
    description: "Explore premium devices and accessories.",
    image: "/images/brand-promotions/apple-promo.jpg",
    href: "/brands/apple",
    buttonText: "Shop Apple",
  },
  {
    id: 3,
    brand: "HP",
    title: "Power Your Productivity",
    description: "Find the right computer for your workflow.",
    image: "/images/brand-promotions/hp-promo.jpg",
    href: "/brands/hp",
    buttonText: "Shop HP",
  },
  {
    id: 4,
    brand: "Dell",
    title: "Performance Meets Innovation",
    description: "Discover computing solutions for every need.",
    image: "/images/brand-promotions/dell-promo.jpg",
    href: "/brands/dell",
    buttonText: "Shop Dell",
  },
];

export default function BrandPromotionsSection() {
  return (
    <section className="py-8">
      <div className="mb-5">
        <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
          Explore Our Brands
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Discover technology from leading brands.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {promotions.map((promotion) => (
          <BrandPromotionCard
            key={promotion.id}
            promotion={promotion}
          />
        ))}
      </div>
    </section>
  );
}