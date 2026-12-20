import {
  Headphones,
  ShieldCheck,
  Truck,
} from "lucide-react";

const benefits = [
  {
    title: "Fast Delivery",
    description: "Quick and reliable delivery",
    icon: Truck,
  },
  {
    title: "Secure Shopping",
    description: "Safe and secure payments",
    icon: ShieldCheck,
  },
  {
    title: "Customer Support",
    description: "We're here to help",
    icon: Headphones,
  },
];

export default function ShoppingBenefits() {
  return (
    <div className="hidden border-b border-gray-100 bg-white md:block">
      <div className="mx-auto grid max-w-[1440px] grid-cols-3 gap-4 px-8 py-3">
        {benefits.map(({ title, description, icon: Icon }) => (
          <div key={title} className="flex items-center gap-3">
            <Icon className="text-green-600" size={23} />

            <div>
              <p className="text-xs font-semibold text-gray-800">
                {title}
              </p>

              <p className="text-[11px] text-gray-500">
                {description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}