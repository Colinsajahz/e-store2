import Link from "next/link";
import {
  Heart,
  ShoppingCart,
  UserRound,
} from "lucide-react";
import LogoutButton from "../auth/LogoutButton";

const actions = [
  {
    label: "Account",
    href: "/account",
    icon: UserRound,
  },
  {
    label: "Wishlist",
    href: "/wishlist",
    icon: Heart,
  },
  {
    label: "Cart",
    href: "/cart",
    icon: ShoppingCart,
  },
];

export default function HeaderActions() {
  return (
    <div className="flex shrink-0 items-center gap-3 sm:gap-5">
      {actions.map(({ label, href, icon: Icon }) => (
        <Link
          key={label}
          href={href}
          className="flex flex-col items-center gap-1 text-gray-700 transition hover:text-green-600"
        >
          <Icon size={21} strokeWidth={1.7} />

          <span className="hidden text-[11px] sm:block">
            {label}
          </span>
        </Link>
      ))}
      <div className="mt-auto border-t border-gray-200 pt-4">
  <LogoutButton />
</div>
    </div>
  );
}