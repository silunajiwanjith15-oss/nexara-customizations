import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { products } from '@/data/dummyData';
import Image from 'next/image';
import Link from 'next/link';

export default function Products() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="bg-black text-white py-16 px-6">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-5xl font-bold">Premium Seat Covers</h1>
            <p className="text-gray-300 mt-4">Luxury and comfort for your vehicle</p>
          </div>
        </section>

        {/* Products Grid */}
        <section className="max-w-6xl mx-auto py-16 px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-lg overflow-hidden hover:shadow-2xl transition border border-gray-200"
              >
                {/* Product Image with White Background */}
                <div className="bg-white h-80 flex items-center justify-center overflow-hidden relative">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={400}
                    height={320}
                    className="object-contain h-full w-full"
                  />
                </div>

                {/* Product Info */}
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-3 text-black">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 mb-6 text-base">
                    {product.description}
                  </p>


                  {/* Book Button */}
                  <Link
                    href="/booking"
                    className="w-full block bg-black hover:bg-gray-900 text-white py-4 rounded-lg text-center font-bold transition text-lg"
                  >
                    📱 Book Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Info Section */}
        <section className="bg-gray-900 text-white py-12 px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Why Choose Our Seat Covers?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <div>
              <p className="text-xl font-bold mb-2">✨ Premium Quality</p>
              <p className="text-gray-300">Highest quality leather material</p>
            </div>
            <div>
              <p className="text-xl font-bold mb-2">🎨 Custom Design</p>
              <p className="text-gray-300">Multiple colors to choose from</p>
            </div>
            <div>
              <p className="text-xl font-bold mb-2">🚗 Perfect Fit</p>
              <p className="text-gray-300">Fits any vehicle model</p>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}