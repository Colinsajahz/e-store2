import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

import FooterTop from "./FooterTop";
import FooterLinks from "./FooterLinks";
import FooterNewsletter from "./FooterNewsletter";
import FooterBottom from "./FooterBottom";

export default function Footer() {
  return (
    <footer className="mt-16 bg-gray-950">
      <FooterTop />

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_2fr_1.2fr] lg:px-8">
        <div>
          <Link href="/" className="inline-flex items-center">
            <span className="text-3xl font-black tracking-tight text-white">
              SWOO
            </span>

            <span className="ml-2 rounded bg-green-600 px-2 py-1 text-xs font-bold text-white">
              TECH MART
            </span>
          </Link>

          <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
            Your destination for smartphones, computers, electronics,
            accessories and everyday technology.
          </p>

          <div className="mt-6 space-y-4">
            <div className="flex items-start gap-3 text-sm text-gray-400">
              <MapPin size={18} className="mt-0.5 shrink-0 text-green-500" />
              <span>Nigeria</span>
            </div>

            <a
              href="tel:+2340000000000"
              className="flex items-center gap-3 text-sm text-gray-400 transition hover:text-green-400"
            >
              <Phone size={17} className="text-green-500" />
              +234 XXX XXX XXXX
            </a>

            <a
              href="mailto:support@example.com"
              className="flex items-center gap-3 text-sm text-gray-400 transition hover:text-green-400"
            >
              <Mail size={17} className="text-green-500" />
              support@example.com
            </a>
          </div>
        </div>

        <FooterLinks />

        <FooterNewsletter />
      </div>

      <FooterBottom />
    </footer>
  );
}