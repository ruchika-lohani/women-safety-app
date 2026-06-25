import React from 'react';
import { Shield, AlertTriangle, Video, BookOpen } from 'lucide-react';
import Footer from '../components/Footer';

export default function SelfDefense() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-rose-100">
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-pink-700 mb-8 text-center">
            Self Defense Resources
          </h1>

          {/* Introduction Section */}
          <section className="bg-white rounded-xl p-6 shadow-md mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-8 h-8 text-pink-600" />
              <h2 className="text-2xl font-semibold text-gray-800">Why Self Defense Matters</h2>
            </div>
            <p className="text-gray-600 mb-4">
              Self-defense is not just about physical techniques; it's about awareness, confidence, and the ability to protect yourself in dangerous situations. Learning basic self-defense can help you feel more secure and prepared.
            </p>
            <div className="bg-pink-50 p-4 rounded-lg">
              <h3 className="font-semibold text-pink-700 mb-2">Key Principles:</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Maintain situational awareness</li>
                <li>Trust your instincts</li>
                <li>Use your voice as a weapon</li>
                <li>Know basic escape techniques</li>
                <li>Understand your legal rights</li>
              </ul>
            </div>
          </section>

          {/* Video Tutorials Section */}
          <section className="bg-white rounded-xl p-6 shadow-md mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Video className="w-8 h-8 text-pink-600" />
              <h2 className="text-2xl font-semibold text-gray-800">Video Tutorials</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <h3 className="font-semibold text-gray-800">Basic Self Defense Moves</h3>
                <div className="aspect-w-16 aspect-h-9">
                  <iframe
                    className="w-full h-full rounded-lg"
                    src="https://www.youtube.com/embed/4kEnLmYxJY0"
                    title="Basic Self Defense Moves"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-gray-800">Escape Techniques</h3>
                <div className="aspect-w-16 aspect-h-9">
                  <iframe
                    className="w-full h-full rounded-lg"
                    src="https://www.youtube.com/embed/7Q8tQZQZQZQ"
                    title="Escape Techniques"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          </section>

          {/* Practice Tips Section */}
          <section className="bg-white rounded-xl p-6 shadow-md mb-8">
            <div className="flex items-center gap-3 mb-4">
              <BookOpen className="w-8 h-8 text-pink-600" />
              <h2 className="text-2xl font-semibold text-gray-800">Practice Tips</h2>
            </div>
            <div className="space-y-4">
              <div className="bg-pink-50 p-4 rounded-lg">
                <h3 className="font-semibold text-pink-700 mb-2">Daily Practice Routine</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Practice basic stances and movements</li>
                  <li>Work on your balance and coordination</li>
                  <li>Practice with a partner when possible</li>
                  <li>Focus on technique rather than strength</li>
                </ul>
              </div>
              <div className="bg-pink-50 p-4 rounded-lg">
                <h3 className="font-semibold text-pink-700 mb-2">Safety First</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Always warm up before practice</li>
                  <li>Use proper protective gear</li>
                  <li>Practice in a safe environment</li>
                  <li>Start slow and gradually increase intensity</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Emergency Tips Section */}
          <section className="bg-white rounded-xl p-6 shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-8 h-8 text-pink-600" />
              <h2 className="text-2xl font-semibold text-gray-800">Emergency Response Tips</h2>
            </div>
            <div className="space-y-4">
              <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                <h3 className="font-semibold text-red-700 mb-2">In Case of Emergency</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Stay calm and assess the situation</li>
                  <li>Use your voice to attract attention</li>
                  <li>Look for escape routes</li>
                  <li>Use self-defense techniques if necessary</li>
                  <li>Call emergency services immediately</li>
                </ul>
              </div>
              <div className="bg-pink-50 p-4 rounded-lg">
                <h3 className="font-semibold text-pink-700 mb-2">Remember</h3>
                <p className="text-gray-600">
                  The best self-defense is prevention. Stay aware of your surroundings, trust your instincts, and avoid potentially dangerous situations when possible.
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
} 