import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  return (
    <nav className="bg-black text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="Next Cushion Works Logo"
            width={50}
            height={50}
            className="h-12 w-auto"
          />
        </Link>
        <div className="flex gap-8">
          <Link href="/" className="hover:text-gray-300 transition font-semibold">Home</Link>
          <Link href="/products" className="hover:text-gray-300 transition font-semibold">Products</Link>
          <Link href="/about" className="hover:text-gray-300 transition font-semibold">About</Link>
          <Link href="/booking" className="hover:text-gray-300 transition font-semibold">Book</Link>
        </div>
      </div>
    </nav>
  );
}