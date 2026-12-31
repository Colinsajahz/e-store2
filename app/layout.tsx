// import type { Metadata } from "next";
// import "./globals.css";

// import Header from "../components/header/Header";
// import Footer from "../components/layout/Footer";
// import Providers from "./providers";
// import QueryProvider from "@/providers/QueryProvider";

// export const metadata: Metadata = {
//   title: "SWOO Tech Mart",
//   description:
//     "Shop smartphones, laptops, electronics, accessories and more at SWOO Tech Mart.",
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en">
//       <body className="min-h-screen bg-gray-300 text-gray-900 antialiased">
//         <Header />
//         <main>
//           <Providers>
//             <QueryProvider>
//           {children}
//             </QueryProvider>
//           </Providers>
//           </main>
//         <Footer />
//       </body>
//     </html>
//   );
// }



import type { Metadata } from "next";

import QueryProvider from "@/providers/QueryProvider";
import { AuthProvider } from "@/contexts/AuthContext";
import Header from "@/components/header/Header";

import "./globals.css";

export const metadata: Metadata = {
  title: "Swoo | Online Shopping",
  description: "Shop electronics and accessories online.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>
          <AuthProvider>
            <Header />
            {children}
          </AuthProvider>
        </QueryProvider>
      </body>
    </html>
  );
}