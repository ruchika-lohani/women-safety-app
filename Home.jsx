import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';
import { Shield, Bell, MapPin, Phone, Mic, Users, Heart, Star, ArrowRight, AlertTriangle } from 'lucide-react';
import SOSButton from '../components/SOSButton';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-rose-200 to-pink-200 relative overflow-hidden">
      {/* Decorative Blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-20%] left-[-20%] w-[500px] h-[500px] bg-pink-300 rounded-full opacity-20 blur-3xl" />
        <div className="absolute bottom-[-20%] right-[-20%] w-[500px] h-[500px] bg-rose-300 rounded-full opacity-20 blur-3xl" />
      </div>

      <Navbar />
      <main className="flex-grow relative z-10 px-4">
        {/* Hero Section */}
        <section className="text-center py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-extrabold text-pink-700 drop-shadow-sm leading-tight">
              Your Safety, <br className="hidden md:block" /> Our Priority
            </h1>
            <p className="text-lg md:text-xl text-gray-800 mt-6 max-w-2xl mx-auto leading-relaxed">
              Stay protected with real-time SOS alerts, location sharing, and emergency assistance. Your safety companion, always by your side.
            </p>
            <div className="mt-12 flex justify-center">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/register"
                className="group bg-gradient-to-r from-pink-600 to-rose-600 text-white px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-3"
              >
                <Shield className="w-6 h-6 group-hover:scale-110 transition-transform" />
                <span className="font-semibold text-lg">Get Started</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.a>
            </div>
          </motion.div>
        </section>

        {/* Quick SOS Section */}
        <section className="py-16 bg-white/50 backdrop-blur-sm rounded-3xl mx-4 md:mx-8 mb-16">
          <div className="max-w-4xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-pink-800 mb-4">Quick SOS Access</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Get immediate help with just one tap. Your location will be automatically shared with emergency services.
              </p>
            </div>
            <div className="flex flex-col items-center gap-8">
              <div className="w-full max-w-md">
                <SOSButton />
              </div>
              <div className="grid md:grid-cols-3 gap-6 w-full max-w-3xl">
                {[
                  {
                    icon: <Bell className="w-8 h-8 text-pink-600" />,
                    title: "Instant Alert",
                    description: "Send emergency alerts to your contacts and nearby authorities"
                  },
                  {
                    icon: <MapPin className="w-8 h-8 text-pink-600" />,
                    title: "Location Sharing",
                    description: "Automatically share your precise location with emergency responders"
                  },
                  {
                    icon: <AlertTriangle className="w-8 h-8 text-pink-600" />,
                    title: "Emergency Response",
                    description: "Get immediate assistance from local emergency services"
                  }
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.03 }}
                    className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition flex flex-col items-center text-center gap-4"
                  >
                    <div className="bg-pink-50 p-3 rounded-full">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-pink-700">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16">
          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              { number: '10K+', label: 'Active Users', icon: <Users className="w-8 h-8 text-pink-600" /> },
              { number: '24/7', label: 'Support', icon: <Heart className="w-8 h-8 text-pink-600" /> },
              { number: '4.9', label: 'App Rating', icon: <Star className="w-8 h-8 text-pink-600" /> },
              { number: '50+', label: 'Cities Covered', icon: <MapPin className="w-8 h-8 text-pink-600" /> },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-xl transition"
              >
                <div className="flex justify-center mb-4">{stat.icon}</div>
                <h3 className="text-4xl font-bold text-pink-700 mb-2">{stat.number}</h3>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 text-center bg-white/50 backdrop-blur-sm rounded-3xl mx-4 md:mx-8">
          <h2 className="text-4xl font-bold mb-12 text-pink-800">How It Works 🌟</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto px-4">
            {[
              { 
                title: 'Register & Set Contacts', 
                desc: 'Add your trusted people to alert in emergencies.',
                icon: <Users className="w-12 h-12 text-pink-600 mx-auto mb-4" />
              },
              { 
                title: 'Tap SOS or Use Voice', 
                desc: 'Trigger instant alerts via button or voice command.',
                icon: <Bell className="w-12 h-12 text-pink-600 mx-auto mb-4" />
              },
              { 
                title: 'We Track & Notify', 
                desc: 'Your location and messages are shared live with safety teams.',
                icon: <MapPin className="w-12 h-12 text-pink-600 mx-auto mb-4" />
              },
            ].map(({ title, desc, icon }, index) => (
              <motion.div
                key={title}
                whileHover={{ scale: 1.03 }}
                className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition"
              >
                {icon}
                <h3 className="text-2xl font-bold text-pink-700 mb-4">{title}</h3>
                <p className="text-gray-600 leading-relaxed">{desc}</p>
              </motion.div>
            ))} 
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20">
          <h2 className="text-4xl font-bold text-center mb-16 text-pink-800">Core Features</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { icon: <MapPin className="w-8 h-8" />, title: 'Live Location Tracking', desc: 'Real-time sharing with trusted people.' },
              { icon: <Bell className="w-8 h-8" />, title: 'SOS Alerts', desc: 'Instantly notify help nearby.' },
              { icon: <Phone className="w-8 h-8" />, title: 'Fake Calls', desc: 'Get out of risky situations easily.' },
              { icon: <MapPin className="w-8 h-8" />, title: 'Geo-Fencing', desc: 'Alerts when leaving safe zones.' },
              { icon: <Mic className="w-8 h-8" />, title: 'Voice Commands', desc: 'Hands-free triggering of actions.' },
              { icon: <Shield className="w-8 h-8" />, title: 'Anonymous SOS', desc: 'Use SOS without logging in.' },
            ].map(({ icon, title, desc }) => (
              <motion.div
                key={title}
                whileHover={{ scale: 1.03 }}
                className="p-8 rounded-2xl shadow-lg hover:shadow-xl border-0 bg-white/80 backdrop-blur-sm flex items-start gap-4"
              >
                <div className="text-pink-600 bg-pink-50 p-3 rounded-full">{icon}</div>
                <div>
                  <h3 className="font-bold text-xl text-pink-700">{title}</h3>
                  <p className="text-gray-600 mt-2">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20">
          <h2 className="text-4xl font-bold text-center mb-16 text-pink-800">What Users Say 💬</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              { text: "SafeSpace helped me feel secure walking home late. The fake call feature is genius!", author: "Ayesha, Student" },
              { text: "My daughter uses this daily. Thank you for building something that truly protects.", author: "Priya, Parent" },
              { text: "The voice command feature is a game-changer. So easy to use in emergencies.", author: "Riya, Professional" },
              { text: "The real-time location sharing gives my family peace of mind.", author: "Sneha, Traveler" },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-xl transition"
              >
                <p className="text-gray-700 text-lg italic">"{testimonial.text}"</p>
                <div className="mt-6 text-pink-700 font-semibold">— {testimonial.author}</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* FAQ Preview */}
        <section className="py-20 bg-white/50 backdrop-blur-sm rounded-3xl mx-4 md:mx-8">
          <h2 className="text-4xl font-bold text-center mb-16 text-pink-800">Frequently Asked Questions</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto px-4">
            {[
              { question: "How does the SOS feature work?", answer: "With one tap, it alerts your emergency contacts and shares your location." },
              { question: "Is my data secure?", answer: "Yes, we use end-to-end encryption to protect your information." },
            ].map((faq, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02 }}
                className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition"
              >
                <h3 className="text-xl font-semibold text-pink-700 mb-4">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <a href="/support" className="inline-flex items-center gap-2 text-pink-700 font-semibold hover:text-pink-800 transition">
              View all FAQs
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
