import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { companyInfo } from '@/data/dummyData';
import Link from 'next/link';

export default function About() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-white">
        <section className="bg-black text-white py-16 px-6">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-5xl font-bold">About Nexara</h1>
            <p className="text-gray-300 mt-4">Professional car customization services</p>
          </div>
        </section>

        <section className="max-w-6xl mx-auto py-16 px-6">
          <div className="bg-white rounded-lg shadow-lg p-12 border border-gray-200">
            <h2 className="text-4xl font-bold mb-8 text-black">Why Choose Nexara?</h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">{companyInfo.about}</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-12">
              <div className="bg-gray-100 p-8 rounded-lg border-l-4 border-black">
                <h3 className="text-2xl font-bold text-black mb-3">Professional</h3>
                <p className="text-gray-700">Experienced team with years of expertise in car customization</p>
              </div>
              <div className="bg-gray-100 p-8 rounded-lg border-l-4 border-black">
                <h3 className="text-2xl font-bold text-black mb-3">Quality</h3>
                <p className="text-gray-700">Premium materials and attention to every detail</p>
              </div>
              <div className="bg-gray-100 p-8 rounded-lg border-l-4 border-black">
                <h3 className="text-2xl font-bold text-black mb-3">Fast Service</h3>
                <p className="text-gray-700">Quick turnaround without compromising quality</p>
              </div>
            </div>

            <div className="bg-black text-white p-12 rounded-lg text-center">
              <h3 className="text-3xl font-bold mb-4">Contact Information</h3>
              <p className="text-lg mb-2">📧 Email: {companyInfo.email}</p>
              <p className="text-lg mb-2">📱 WhatsApp: {companyInfo.whatsapp}</p>
              <p className="text-lg mb-6">📍 Instagram: {companyInfo.instagram}</p>
              <p className="text-gray-300 mb-6">🕐 {companyInfo.hours}</p>
              <Link
                href="/booking"
                className="inline-block bg-white text-black hover:bg-gray-200 px-8 py-3 rounded-lg font-semibold transition"
              >
                Book Appointment
              </Link>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}