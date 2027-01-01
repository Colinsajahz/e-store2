import Link from "next/link";
import { Menu } from "lucide-react";

import SearchBar from "./SearchBar";
import HeaderActions from "./HeaderActions";
import Image from "next/image";
import MainNavigation from "./MainNavigation";


export default function MainHeader() {
  return (
    <div className="border-b border-gray-100 bg-white">
      <div className="mx-auto flex max-w-[1440px] items-center gap-3 px-3 py-4 sm:gap-6 sm:px-5 lg:px-8">
        <button
          aria-label="Open categories"
          className="text-gray-700 lg:hidden"
        >
          {/* <Menu size={25} /> */}
        <MainNavigation />
        </button>

        <Link
          href="/"
          // className="shrink-0 text-2xl font-extrabold tracking-tight text-green-600 sm:text-3xl"
        >
         <Image
         src="/logo.png"
         width={161}
         height={50}
         alt="logo.png"
         />
        </Link>

        <div className="hidden flex-1 md:block">
          {/* <SearchBar /> */}
        </div>

        <HeaderActions />
      </div>

      <div className="px-3 pb-3 md:hidden">
        <SearchBar />
      </div>
    </div>
  );
}