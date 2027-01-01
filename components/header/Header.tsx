// import TopBar from "./TopBar";
// import MainHeader from "./MainHeader";
// import MainNavigation from "./MainNavigation";
// import ShoppingBenefits from "./ShoppingBenefits";

// export default function Header() {
//   return (
//     <header className="w-full bg-white">
//       {/* <TopBar /> */}
//       <MainHeader />
//       {/* <MainNavigation /> */}
//       <ShoppingBenefits />
//     </header>
//   );
// }



import TopBar from "./TopBar";
import MainHeader from "./MainHeader";
import MainNavigation from "./MainNavigation";
import ShoppingBenefits from "./ShoppingBenefits";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white">
      <TopBar />
      <MainHeader />
      {/* <MainNavigation /> */}
      <ShoppingBenefits />
    </header>
  );
}
