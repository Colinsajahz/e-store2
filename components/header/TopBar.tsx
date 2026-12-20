import Link from "next/link";

export default function TopBar() {
  return (
    <div className="hidden bg-gray-100 px-4 py-2 text-xs text-gray-600 md:block">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between">
        <p>Welcome to SWOO Tech Mart</p>

        <div className="flex items-center gap-5">
          <Link href="/about" className="hover:text-green-600">
            About Us
          </Link>

          <Link href="/contact" className="hover:text-green-600">
            Contact Us
          </Link>

          <Link href="/help" className="hover:text-green-600">
            Help Center
          </Link>
        </div>
      </div>
    </div>
  );
}