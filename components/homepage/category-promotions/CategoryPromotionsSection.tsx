import CategoryPromotionCard from "./CategoryPromotionCard";

const categoryPromotions = [
  {
    title: "Audio & Cameras",
    description: "Sound, photography and accessories",
    bannerImage: "/images/category-promotions/audio-banner.jpg",
    bannerHref: "/shop/audio-cameras",
    accent: "orange" as const,
    products: [
      {
        name: "Wireless Headphones",
        image: "/images/category-promotions/headphones.jpg",
        href: "/shop/headphones",
      },
      {
        name: "Digital Camera",
        image: "/images/category-promotions/camera.jpg",
        href: "/shop/cameras",
      },
      {
        name: "Bluetooth Speaker",
        image: "/images/category-promotions/speaker.jpg",
        href: "/shop/speakers",
      },
      {
        name: "Camera Accessories",
        image: "/images/category-promotions/camera-accessories.jpg",
        href: "/shop/camera-accessories",
      },
    ],
  },
  {
    title: "Gaming",
    description: "Level up your gaming experience",
    bannerImage: "/images/category-promotions/gaming-banner.jpg",
    bannerHref: "/shop/gaming",
    accent: "blue" as const,
    products: [
      {
        name: "Gaming Console",
        image: "/images/category-promotions/console.jpg",
        href: "/shop/consoles",
      },
      {
        name: "Gaming Controller",
        image: "/images/category-promotions/controller.jpg",
        href: "/shop/controllers",
      },
      {
        name: "Gaming Headset",
        image: "/images/category-promotions/gaming-headset.jpg",
        href: "/shop/gaming-headsets",
      },
      {
        name: "Gaming Keyboard",
        image: "/images/category-promotions/gaming-keyboard.jpg",
        href: "/shop/gaming-keyboards",
      },
    ],
  },
  {
    title: "Office Equipment",
    description: "Everything you need for your workspace",
    bannerImage: "/images/category-promotions/office-banner.jpg",
    bannerHref: "/shop/office-equipment",
    accent: "green" as const,
    products: [
      {
        name: "Office Printer",
        image: "/images/category-promotions/printer.jpg",
        href: "/shop/printers",
      },
      {
        name: "Office Monitor",
        image: "/images/category-promotions/monitor.jpg",
        href: "/shop/monitors",
      },
      {
        name: "Office Keyboard",
        image: "/images/category-promotions/office-keyboard.jpg",
        href: "/shop/keyboards",
      },
      {
        name: "Office Chair",
        image: "/images/category-promotions/chair.jpg",
        href: "/shop/office-chairs",
      },
    ],
  },
];

export default function CategoryPromotionsSection() {
  return (
    <section className="mt-12">
      <div className="mb-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-green-600">
          Shop by interest
        </p>

        <h2 className="mt-1 text-2xl font-bold text-gray-900">
          Explore more categories
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {categoryPromotions.map((category) => (
          <CategoryPromotionCard
            key={category.title}
            {...category}
          />
        ))}
      </div>
    </section>
  );
}