import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';
import { Mail, Phone, MessageSquare, Clock, Globe, ChevronDown, ChevronUp } from 'lucide-react';

export default function Support() {
  const [activeTab, setActiveTab] = useState('faq');
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How does the SOS feature work?",
      answer: "The SOS feature can be activated in three ways: by pressing the SOS button, using voice commands, or shaking your phone. Once activated, it immediately sends your location to your emergency contacts and local authorities if needed."
    },
    {
      question: "Is my data secure?",
      answer: "Yes, we use end-to-end encryption to protect all your data. Your location and personal information are only shared with your trusted contacts when you explicitly choose to share them."
    },
    {
      question: "How do I add emergency contacts?",
      answer: "You can add emergency contacts through the app's settings. Go to 'Emergency Contacts' and add the phone numbers of people you trust. You can also set different levels of access for each contact."
    },
    {
      question: "What is Geo-Fencing?",
      answer: "Geo-Fencing allows you to set virtual boundaries on the map. You'll receive alerts when you enter or leave these areas, helping you stay within safe zones or avoid potentially dangerous areas."
    },
    {
      question: "How does the fake call feature work?",
      answer: "The fake call feature allows you to receive a simulated call that appears to be from a real contact. This can help you exit uncomfortable situations by pretending to receive an important call."
    },
    {
      question: "Can I use the app without internet?",
      answer: "Yes, the app has offline capabilities. While some features like real-time location sharing require internet, the SOS button and emergency alerts will work even without an internet connection."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-rose-200 to-pink-200">
      <Navbar />
      <main className="flex-grow px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-center text-pink-700 mb-12">Support Center</h1>
          
          {/* Tabs */}
          <div className="flex justify-center mb-8">
            <div className="bg-rose-50 rounded-xl p-1 shadow-md">
              <button
                onClick={() => setActiveTab('faq')}
                className={`px-6 py-2 rounded-lg transition ${
                  activeTab === 'faq'
                    ? 'bg-pink-600 text-white'
                    : 'text-pink-700 hover:bg-pink-100'
                }`}
              >
                FAQ
              </button>
              <button
                onClick={() => setActiveTab('help')}
                className={`px-6 py-2 rounded-lg transition ${
                  activeTab === 'help'
                    ? 'bg-pink-600 text-white'
                    : 'text-pink-700 hover:bg-pink-100'
                }`}
              >
                Contact Support
              </button>
            </div>
          </div>

          {/* FAQ Tab Content */}
          {activeTab === 'faq' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-rose-50 rounded-xl shadow-md overflow-hidden"
                >
                  <button
                    className="w-full p-6 text-left flex justify-between items-center"
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  >
                    <h3 className="font-semibold text-pink-700">{faq.question}</h3>
                    {openIndex === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </button>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-6 pb-6"
                    >
                      <p className="text-gray-700">{faq.answer}</p>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Help Tab Content */}
          {activeTab === 'help' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="grid md:grid-cols-2 gap-8"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-rose-50 rounded-xl p-8 shadow-md"
              >
                <h2 className="text-2xl font-semibold text-pink-700 mb-6">Contact Support</h2>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <Mail className="text-pink-600 mt-1" size={20} />
                    <div>
                      <h3 className="font-medium text-gray-800">Email Support</h3>
                      <p className="text-gray-600">support@safespace.com</p>
                      <p className="text-sm text-gray-500 mt-1">Response time: Within 24 hours</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <Phone className="text-pink-600 mt-1" size={20} />
                    <div>
                      <h3 className="font-medium text-gray-800">Phone Support</h3>
                      <p className="text-gray-600">+1 (800) 123-4567</p>
                      <p className="text-sm text-gray-500 mt-1">Available 24/7 for emergencies</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <MessageSquare className="text-pink-600 mt-1" size={20} />
                    <div>
                      <h3 className="font-medium text-gray-800">Live Chat</h3>
                      <p className="text-gray-600">Available in the app</p>
                      <p className="text-sm text-gray-500 mt-1">Response time: Within 5 minutes</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-rose-50 rounded-xl p-8 shadow-md"
              >
                <h2 className="text-2xl font-semibold text-pink-700 mb-6">Submit a Support Ticket</h2>
                <form className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      placeholder="What's your question about?"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      placeholder="Describe your issue in detail..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-pink-600 text-white px-6 py-3 rounded-lg hover:bg-pink-700 transition"
                  >
                    Submit Ticket
                  </button>
                </form>
              </motion.div>
            </motion.div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
} 