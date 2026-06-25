import React from 'react';
import { Scale, Book, Shield, Phone, AlertTriangle } from 'lucide-react';
import Footer from '../components/Footer';

export default function LegalAssistance() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-rose-100">
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-pink-700 mb-8 text-center">
            Legal Assistance & Resources
          </h1>

          {/* Cyber Bullying Section */}
          <section className="bg-white rounded-xl p-6 shadow-md mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-8 h-8 text-pink-600" />
              <h2 className="text-2xl font-semibold text-gray-800">Cyber Bullying & Online Harassment</h2>
            </div>
            <div className="space-y-4">
              <div className="bg-pink-50 p-4 rounded-lg">
                <h3 className="font-semibold text-pink-700 mb-2">Relevant Indian Laws</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Section 66A of IT Act - Punishment for sending offensive messages</li>
                  <li>Section 67 of IT Act - Punishment for publishing or transmitting obscene material</li>
                  <li>Section 354D of IPC - Stalking</li>
                  <li>Section 499 of IPC - Defamation</li>
                  <li>Section 507 of IPC - Criminal intimidation by anonymous communication</li>
                </ul>
              </div>
              <div className="bg-pink-50 p-4 rounded-lg">
                <h3 className="font-semibold text-pink-700 mb-2">What to Do</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Document all evidence (screenshots, messages, etc.)</li>
                  <li>Report to the social media platform</li>
                  <li>File a complaint at your nearest cyber crime cell</li>
                  <li>Contact National Cyber Crime Reporting Portal (www.cybercrime.gov.in)</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Physical Harassment Section */}
          <section className="bg-white rounded-xl p-6 shadow-md mb-8">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-8 h-8 text-pink-600" />
              <h2 className="text-2xl font-semibold text-gray-800">Physical Harassment & Assault</h2>
            </div>
            <div className="space-y-4">
              <div className="bg-pink-50 p-4 rounded-lg">
                <h3 className="font-semibold text-pink-700 mb-2">Relevant Indian Laws</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Section 354 of IPC - Assault or criminal force to woman with intent to outrage her modesty</li>
                  <li>Section 354A of IPC - Sexual harassment</li>
                  <li>Section 354B of IPC - Assault or use of criminal force to woman with intent to disrobe</li>
                  <li>Section 354C of IPC - Voyeurism</li>
                  <li>Section 509 of IPC - Word, gesture or act intended to insult the modesty of a woman</li>
                </ul>
              </div>
              <div className="bg-pink-50 p-4 rounded-lg">
                <h3 className="font-semibold text-pink-700 mb-2">Immediate Actions</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Call emergency services (100) immediately</li>
                  <li>File an FIR at the nearest police station</li>
                  <li>Seek medical attention and preserve evidence</li>
                  <li>Contact women's helpline (181)</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Legal Resources Section */}
          <section className="bg-white rounded-xl p-6 shadow-md mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Book className="w-8 h-8 text-pink-600" />
              <h2 className="text-2xl font-semibold text-gray-800">Legal Resources</h2>
            </div>
            <div className="space-y-4">
              <div className="bg-pink-50 p-4 rounded-lg">
                <h3 className="font-semibold text-pink-700 mb-2">Important Contacts</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    <span>Women's Helpline: 181</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    <span>Police Emergency: 100</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    <span>National Commission for Women: 011-26942369</span>
                  </li>
                </ul>
              </div>
              <div className="bg-pink-50 p-4 rounded-lg">
                <h3 className="font-semibold text-pink-700 mb-2">Online Resources</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>National Commission for Women (www.ncw.nic.in)</li>
                  <li>National Legal Services Authority (www.nalsa.gov.in)</li>
                  <li>Ministry of Women and Child Development (www.wcd.nic.in)</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Legal Rights Section */}
          <section className="bg-white rounded-xl p-6 shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <Scale className="w-8 h-8 text-pink-600" />
              <h2 className="text-2xl font-semibold text-gray-800">Know Your Rights</h2>
            </div>
            <div className="space-y-4">
              <div className="bg-pink-50 p-4 rounded-lg">
                <h3 className="font-semibold text-pink-700 mb-2">Your Legal Rights</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Right to file a complaint without any delay</li>
                  <li>Right to free legal aid</li>
                  <li>Right to privacy during investigation</li>
                  <li>Right to protection from harassment</li>
                  <li>Right to compensation</li>
                </ul>
              </div>
              <div className="bg-pink-50 p-4 rounded-lg">
                <h3 className="font-semibold text-pink-700 mb-2">Important Notes</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>You can file a complaint at any police station (Zero FIR)</li>
                  <li>You have the right to a female police officer</li>
                  <li>You can request for protection during the investigation</li>
                  <li>You are entitled to free legal aid if needed</li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
} 