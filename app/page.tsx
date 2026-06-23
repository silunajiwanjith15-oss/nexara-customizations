import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ImageCarousel from '@/components/ImageCarousel';
import Image from 'next/image';
import { companyInfo, products } from '@/data/dummyData';

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="bg-black text-white py-20 px-6">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-4">{companyInfo.name}</h1>
            <p className="text-2xl text-gray-300 mb-8">{companyInfo.tagline}</p>
            <Link
              href="/booking"
              className="bg-white text-black hover:bg-gray-200 px-8 py-3 rounded-lg text-lg font-semibold transition"
            >
              Book Appointment
            </Link>
          </div>
        </section>

        {/* Image Carousel */}
        <ImageCarousel />

        {/* Featured Products */}
        <section className="max-w-6xl mx-auto py-16 px-6">
          <h2 className="text-4xl font-bold mb-12 text-center text-black">
            Our Featured Products
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {products.slice(0, 2).map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition border border-gray-200 relative"
              >
                {/* SUZUKI Badge */}
                {product.brand && (
                  <div className="absolute top-4 right-4 bg-red-600 text-white px-4 py-2 rounded-lg font-bold text-sm z-10">
                    {product.brand}
                  </div>
                )}

                {/* Product Image */}
                <div className="bg-white h-64 flex items-center justify-center overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={300}
                    height={256}
                    className="object-contain h-full w-full"
                  />
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-black">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 mb-6">{product.description}</p>
                  <Link
                    href="/products"
                    className="w-full block bg-black hover:bg-gray-900 text-white py-3 rounded-lg text-center transition font-semibold"
                  >
                    View All Products
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gray-900 text-white py-12 px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Ride?</h2>
          <p className="text-lg text-gray-300 mb-6">{companyInfo.about}</p>
          <p className="text-lg">WhatsApp: {companyInfo.whatsapp}</p>
        </section>
      </div>
      <Footer />
    </>
  );
}