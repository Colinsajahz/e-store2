import Link from "next/link";
import LogoutButton from "@/components/auth/LogoutButton";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  // { label: "Smartphones", href: "/smartphones" },
  // { label: "Laptops", href: "/laptops" },
  { label: "Accessories", href: "/accessories" },
  { label: "Deals", href: "/deals" },
];

export default function MainNavigation() {
  return (
    <nav className="hidden text-black lg:block">
      <div className="mx-auto flex max-w-[1440px] items-center gap-8 px-8">
        {navigationLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className="py-3 text-sm font-medium transition hover:text-green-400"
          >
            {link.label}
          </Link>
        ))}
      
      </div>
      
    </nav>
  );
}