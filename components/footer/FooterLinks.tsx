import Link from "next/link";

const footerColumns = [
  {
    title: "Customer Service",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "Help Center", href: "/help" },
      { label: "Track Your Order", href: "/track-order" },
      { label: "Returns & Refunds", href: "/returns" },
      { label: "Shipping Information", href: "/shipping" },
      { label: "FAQs", href: "/faqs" },
    ],
  },
  {
    title: "About SWOO",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Story", href: "/our-story" },
      { label: "Careers", href: "/careers" },
      { label: "Become a Seller", href: "/sell-with-us" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
  {
    title: "Shop Categories",
    links: [
      { label: "Cellphones & Tablets", href: "/shop/cellphones" },
      { label: "Laptops & Computers", href: "/shop/laptops" },
      { label: "Audio & Cameras", href: "/shop/audio-cameras" },
      { label: "Gaming", href: "/shop/gaming" },
      { label: "Office Equipment", href: "/shop/office-equipment" },
      { label: "Accessories", href: "/shop/accessories" },
    ],
  },
];

export default function FooterLinks() {
  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {footerColumns.map((column) => (
        <div key={column.title}>
          <h3 className="mb-5 text-sm font-bold text-white">
            {column.title}
          </h3>

          <ul className="space-y-3">
            {column.links.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm text-gray-400 transition hover:text-green-400"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}