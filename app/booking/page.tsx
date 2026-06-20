'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { companyInfo } from '@/data/dummyData';

export default function Booking() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Premium Car Sheet Design',
    date: '',
    time: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();

    const message = `Hello! I want to book an appointment:\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nService: ${formData.service}\nDate: ${formData.date}\nTime: ${formData.time}\nMessage: ${formData.message}`;

    const whatsappUrl = `https://wa.me/94701234567?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: 'Premium Car Sheet Design',
        date: '',
        time: '',
        message: ''
      });
    }, 3000);
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
        <section className="bg-black text-white py-16 px-6">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-5xl font-bold">Book Your Appointment</h1>
            <p className="text-gray-300 mt-4">Schedule your customization session today</p>
          </div>
        </section>

        <section className="max-w-2xl mx-auto py-16 px-6">
          <div className="bg-white rounded-xl shadow-2xl p-10 border-t-4 border-black">
            {submitted ? (
              <div className="bg-green-50 border-2 border-green-500 text-green-800 px-6 py-4 rounded-lg mb-6 text-center">
                <p className="font-bold text-lg">✓ Appointment request sent!</p>
                <p>Our team will contact you soon via WhatsApp</p>
              </div>
            ) : null}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-black transition bg-white text-black"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-black transition bg-white text-black"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-black transition bg-white text-black"
                  placeholder="+94 701 234 567"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2">Service</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-black transition bg-white text-gray-800 font-medium"
                >
                  <option>Premium Car Sheet Design</option>
                  <option>Design Consultation</option>
                  <option>Custom Paint Job</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-800 mb-2">Date</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-black transition bg-white text-gray-800"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-800 mb-2">Time</label>
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-black transition bg-white text-gray-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2">Additional Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-black transition bg-white text-gray-800"
                  placeholder="Tell us about your customization ideas..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-black hover:bg-gray-900 text-white py-4 rounded-lg font-bold text-lg transition transform hover:scale-105"
              >
                📱 Send Booking Request via WhatsApp
              </button>
            </form>

            <div className="mt-8 p-6 bg-gray-100 rounded-lg border border-gray-300">
              <h3 className="font-bold text-lg text-black mb-4">Quick Contact</h3>
              <p className="text-gray-700 mb-2">📧 Email: {companyInfo.email}</p>
              <p className="text-gray-700 mb-2">📱 WhatsApp: {companyInfo.whatsapp}</p>
              <p className="text-gray-700">🕐 {companyInfo.hours}</p>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}