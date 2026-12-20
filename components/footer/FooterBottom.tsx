import Link from "next/link";
// import {
//   Facebook,
//   Instagram,
//   Twitter,
//   Youtube,
//   CreditCard,
// } from "lucide-react";

const socialLinks = [
  {
    name: "Facebook",
    href: "https://facebook.com",
    // icon: Facebook,
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    // icon: Instagram,
  },
  {
    name: "Twitter",
    href: "https://twitter.com",
    // icon: Twitter,
  },
  {
    name: "YouTube",
    href: "https://youtube.com",
    // icon: Youtube,
  },
];

export default function FooterBottom() {
  return (
    <div className="border-t border-gray-800">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p className="text-xs text-gray-400">
          © {new Date().getFullYear()} SWOO Tech Mart. All rights reserved.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs text-gray-400">
            Follow us:
          </span>

          {socialLinks.map((social) => {
            // const Icon = social.icon;

            return (
              <Link
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-800 text-gray-300 transition hover:bg-green-600 hover:text-white"
              >
                {/* <Icon size={16} /> */}
              </Link>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs text-gray-400">
            We accept:
          </span>

          <span className="flex items-center gap-1 rounded bg-white px-3 py-2 text-xs font-bold text-gray-800">
            {/* <CreditCard size={15} /> */}
            VISA
          </span>

          <span className="rounded bg-white px-3 py-2 text-xs font-bold text-gray-800">
            Mastercard
          </span>

          <span className="rounded bg-white px-3 py-2 text-xs font-bold text-gray-800">
            Verve
          </span>
        </div>
      </div>
    </div>
  );
}