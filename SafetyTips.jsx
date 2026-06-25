import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Shield, AlertTriangle, MapPin, Phone, Users, Lock } from 'lucide-react';

export default function SafetyTips() {
  const safetyTips = [
    {
      icon: <Shield className="w-6 h-6 text-pink-600" />,
      title: "General Safety",
      tips: [
        "Always be aware of your surroundings",
        "Trust your instincts - if something feels wrong, it probably is",
        "Keep your phone charged and with you at all times",
        "Share your location with trusted contacts when traveling"
      ]
    },
    {
      icon: <MapPin className="w-6 h-6 text-pink-600" />,
      title: "Travel Safety",
      tips: [
        "Plan your route in advance",
        "Avoid walking alone at night in unfamiliar areas",
        "Use well-lit and populated paths",
        "Keep emergency contacts easily accessible"
      ]
    },
    {
      icon: <Phone className="w-6 h-6 text-pink-600" />,
      title: "Emergency Preparedness",
      tips: [
        "Save emergency numbers in your phone",
        "Know the emergency services number in your area",
        "Have a plan for different emergency scenarios",
        "Keep important documents and medications easily accessible"
      ]
    },
    {
      icon: <Users className="w-6 h-6 text-pink-600" />,
      title: "Social Safety",
      tips: [
        "Meet new people in public places",
        "Tell someone where you're going and when you'll be back",
        "Be cautious about sharing personal information online",
        "Have a code word with friends for uncomfortable situations"
      ]
    },
    {
      icon: <Lock className="w-6 h-6 text-pink-600" />,
      title: "Digital Safety",
      tips: [
        "Use strong, unique passwords",
        "Enable two-factor authentication where possible",
        "Be careful about sharing location on social media",
        "Regularly update your privacy settings"
      ]
    },
    {
      icon: <AlertTriangle className="w-6 h-6 text-pink-600" />,
      title: "Emergency Response",
      tips: [
        "Stay calm and assess the situation",
        "Call emergency services immediately if needed",
        "Use the SafeSpace SOS feature if you feel unsafe",
        "Follow instructions from emergency responders"
      ]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-pink-50 to-rose-100">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-pink-700 mb-4">Safety Tips</h1>
            <p className="text-lg text-gray-600">
              Important information to help you stay safe in various situations
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {safetyTips.map((section, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center mb-4">
                  {section.icon}
                  <h2 className="text-xl font-semibold text-gray-800 ml-3">
                    {section.title}
                  </h2>
                </div>
                <ul className="space-y-2">
                  {section.tips.map((tip, tipIndex) => (
                    <li key={tipIndex} className="flex items-start">
                      <span className="text-pink-500 mr-2">•</span>
                      <span className="text-gray-600">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-white rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Remember
            </h2>
            <p className="text-gray-600">
              These tips are general guidelines. Always use your best judgment and adapt to your specific situation. 
              If you ever feel unsafe, don't hesitate to use the SafeSpace SOS feature or contact emergency services.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
