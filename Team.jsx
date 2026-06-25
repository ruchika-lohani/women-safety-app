import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Github, Linkedin, Mail } from 'lucide-react';
import Vaish from '../assets/Team/Vaishnavi.jpg';
import Aru from '../assets/Team/Arunima.jpg';
import Sneha from '../assets/Team/Sneha.jpg';
import Ruchika from '../assets/Team/Ruchika.jpg';
import Akriti from '../assets/Team/Akriti.jpg';


const teamMembers = [
  {
    name: "Vaishnavi Kumari",
    rollNumber: "BCA/40008/22",
    image: Vaish,
    role: "Frontend Developer",
    github: "https://github.com/Vaishnaviii1",
    linkedin: "https://www.linkedin.com/in/vaish2407/",
    email: "mailto:bca40008.22@bitmesra.ac.in"
  },
  {
    name: "Arunima Sahu",
    rollNumber: "BCA/40037/22",
    image: Aru,
    role: "Backend Developer",
    github: "https://github.com/member2",
    linkedin: "https://www.linkedin.com/in/arunima-sahu-4978742a9/",
    email: "mailto:bca40037.22@bitmesra.ac.in"
  },
  {
    name: "Sneha Singh",
    rollNumber: "BCA/40040/22",
    image: Sneha,
    role: "UI/UX Designer",
    github: "https://github.com/Sneha1071",
    linkedin: "https://www.linkedin.com/in/sneha-singh-96409a262/",
    email: "mailto:bca40040.22@bitmesra.ac.in"
  },
  {
    name: "Ruchika Lohani",
    rollNumber: "BCA/40042/22",
    image: Ruchika,
    role: "Full Stack Developer",
    github: "https://github.com/member4",
    linkedin: "https://www.linkedin.com/in/ruchika-lohani-381173253/",
    email: "mailto:bca40042.22@bitmesra.ac.in"
  },
  {
    name: "Akriti Shankar",
    rollNumber: "BCA/40045/22",
    image: Akriti,
    role: "Database Engineer",
    github: "https://github.com/member5",
    linkedin: "https://linkedin.com/in/member5",
    email: "mailto:bca40045.22@bitmesra.ac.in"
  }
];

export default function Team() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-rose-200 to-pink-200">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-center text-pink-700 mb-12">Our Team</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-8">
          {/* First row - 3 cards */}
          {teamMembers.slice(0, 3).map((member, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
              <div className="aspect-w-4 aspect-h-3">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-48 object-cover"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x300?text=Photo';
                  }}
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800">{member.name}</h3>
                <p className="text-pink-600 font-medium">{member.role}</p>
                <p className="text-gray-600 mt-1">{member.rollNumber}</p>
                <div className="flex justify-center space-x-4 mt-4">
                  <a href={member.github} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-pink-600">
                    <Github className="w-5 h-5" />
                  </a>
                  <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-pink-600">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href={member.email} className="text-gray-600 hover:text-pink-600">
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Second row - 2 cards centered */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {teamMembers.slice(3).map((member, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
              <div className="aspect-w-4 aspect-h-3">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-48 object-cover"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x300?text=Photo';
                  }}
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800">{member.name}</h3>
                <p className="text-pink-600 font-medium">{member.role}</p>
                <p className="text-gray-600 mt-1">{member.rollNumber}</p>
                <div className="flex justify-center space-x-4 mt-4">
                  <a href={member.github} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-pink-600">
                    <Github className="w-5 h-5" />
                  </a>
                  <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-pink-600">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href={member.email} className="text-gray-600 hover:text-pink-600">
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}