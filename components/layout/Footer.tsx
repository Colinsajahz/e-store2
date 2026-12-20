import Link from "next/link";

const Footer = () => {
  return (
    <footer className=" text-gray-900 mt-20">

      <div className="max-w-7xl mx-auto px-5 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">

        <div>
          <h2 className="text-2xl font-bold">
            SHOPZONE
          </h2>

          <p className="text-gray-600 mt-4">
            Discover quality products at affordable prices.
            Shop your favourite products with us.
          </p>
        </div>

        <div>
          <h3 className="font-bold mb-4">Quick Links</h3>
          <ul className="space-y-3 text-gray-600">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/products">Shop</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-4">Customer Service</h3>
          <ul className="space-y-3 text-gray-600">
            <li>My Account</li>
            <li>Shopping Cart</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-4">Contact</h3>
          <p className="text-gray-400">Email: support@shopzone.com</p>
          <p className="text-gray-600 mt-2">Phone: +234 000 000 0000</p>
        </div>

      </div>

      <div className="border-t border-gray-800 text-center py-5 text-gray-700">
        © 2026 ShopZone. All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;