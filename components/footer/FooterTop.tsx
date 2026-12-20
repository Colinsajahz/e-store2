import { Truck, ShieldCheck, Headphones, RefreshCcw } from "lucide-react";

const benefits = [
  {
    title: "Fast Delivery",
    description: "Reliable delivery to your doorstep",
    icon: Truck,
  },
  {
    title: "Secure Payments",
    description: "Safe and secure checkout",
    icon: ShieldCheck,
  },
  {
    title: "Customer Support",
    description: "Here to help when you need us",
    icon: Headphones,
  },
  {
    title: "Easy Returns",
    description: "Hassle-free return process",
    icon: RefreshCcw,
  },
];

export default function FooterTop() {
  return (
    <div className="border-b border-gray-200 bg-gray-50">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4 lg:px-8">
        {benefits.map((benefit) => {
          const Icon = benefit.icon;

          return (
            <div
              key={benefit.title}
              className="flex items-center gap-3"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
                <Icon size={21} />
              </div>

              <div>
                <h3 className="text-sm font-bold text-gray-900">
                  {benefit.title}
                </h3>

                <p className="mt-1 text-xs leading-5 text-gray-500">
                  {benefit.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}