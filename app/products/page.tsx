import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { products } from '@/data/dummyData';
import Link from 'next/link';

export default function Products() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-white">
        <section className="bg-black text-white py-16 px-6">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-5xl font-bold">Our Products & Services</h1>
            <p className="text-gray-300 mt-4">Premium customization for your vehicle</p>
          </div>
        </section>

        <section className="max-w-6xl mx-auto py-16 px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition border border-gray-200">
                <div className="bg-gray-300 h-64 flex items-center justify-center">
                  <span className="text-gray-600 text-center">{product.name}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3 text-black">{product.name}</h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <p className="text-3xl font-bold text-black mb-4">{product.price}</p>
                  <div className="mb-6">
                    <p className="text-sm font-semibold text-gray-700 mb-2">Available Colors:</p>
                    <div className="flex gap-2">
                      {product.colors.map((color) => (
                        <span key={color} className="px-3 py-1 bg-gray-200 text-gray-800 rounded-full text-sm font-semibold">
                          {color}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Link
                    href="/booking"
                    className="w-full block bg-black hover:bg-gray-900 text-white py-3 rounded-lg text-center font-semibold transition"
                  >
                    Book This Service
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}