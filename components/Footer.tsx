import { companyInfo } from '@/data/dummyData';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-6 border-t border-gray-800">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Nexara Customizations</h3>
            <p>{companyInfo.about}</p>
          </div>
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Hours</h3>
            <p>{companyInfo.hours}</p>
          </div>
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Contact</h3>
            <p>Email: {companyInfo.email}</p>
            <p>WhatsApp: {companyInfo.whatsapp}</p>
            <p>Instagram: {companyInfo.instagram}</p>
          </div>
        </div>
        <div className="text-center border-t border-gray-800 pt-8">
          <p>&copy; 2026 Nexara Customizations. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}