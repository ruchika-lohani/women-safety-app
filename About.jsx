import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Shield, Users, Heart, Target } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-pink-50 to-rose-100">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-pink-700 mb-4">About SafeSpace</h1>
            <p className="text-lg text-gray-600">
              Your Trusted Companion for Personal Safety and Emergency Response
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center mb-4">
                <Shield className="w-8 h-8 text-pink-600 mr-3" />
                <h2 className="text-xl font-semibold text-gray-800">Our Mission</h2>
              </div>
              <p className="text-gray-600">
                SafeSpace was created with a single goal in mind: to make the world a safer place for everyone. 
                We believe that everyone deserves to feel secure and protected, no matter where they are or what 
                they're doing.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center mb-4">
                <Target className="w-8 h-8 text-pink-600 mr-3" />
                <h2 className="text-xl font-semibold text-gray-800">Our Vision</h2>
              </div>
              <p className="text-gray-600">
                We envision a world where safety is accessible to all. Through innovative technology and 
                community support, we're working to create a network of safety that spans across cities 
                and countries.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 mb-12">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Our Values</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start">
                <Shield className="w-6 h-6 text-pink-600 mr-3 mt-1" />
                <div>
                  <h3 className="text-lg font-medium text-gray-800 mb-2">Safety First</h3>
                  <p className="text-gray-600">
                    We prioritize your safety above all else, ensuring our features are reliable and effective.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <Users className="w-6 h-6 text-pink-600 mr-3 mt-1" />
                <div>
                  <h3 className="text-lg font-medium text-gray-800 mb-2">Community</h3>
                  <p className="text-gray-600">
                    We believe in the power of community and work to build a network of support and protection.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <Heart className="w-6 h-6 text-pink-600 mr-3 mt-1" />
                <div>
                  <h3 className="text-lg font-medium text-gray-800 mb-2">Empathy</h3>
                  <p className="text-gray-600">
                    We understand the importance of feeling safe and design our features with care and compassion.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Our Team</h2>
            <p className="text-gray-600 mb-4">
              SafeSpace is built by a diverse team of safety experts, technologists, and community advocates 
              who are passionate about making a difference. We combine our expertise in security, technology, 
              and user experience to create a platform that truly serves its users.
            </p>
            <p className="text-gray-600">
              Our team is constantly working to improve and expand our services, ensuring that SafeSpace 
              remains at the forefront of personal safety technology.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
