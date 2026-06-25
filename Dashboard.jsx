import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db } from '../firebase/config';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import { useNotification } from '../context/NotificationContext';
import Footer from '../components/Footer';
import { User, Settings, LogOut, ChevronDown, Phone, Mail, X, Shield, Scale, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import SOSButton from '../components/SOSButton';
import VoiceActivatedSOS from '../components/VoiceActivatedSOS';

const initialContactState = {
  name: '',
  email: '',
  mobile: ''
};

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState({ name: '', emergencyContacts: [] });
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showAddContact, setShowAddContact] = useState(false);
  const [newContact, setNewContact] = useState(initialContactState);
  const [isSOSActive, setIsSOSActive] = useState(false);
  const navigate = useNavigate();
  const { addNotification } = useNotification();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (!user) {
        navigate('/login');
        return;
      }
      
      setUser(user);
      try {
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        if (userDoc.exists()) {
          setUserData(userDoc.data());
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
        addNotification('Error loading user data', 'error');
      }
    });

    return () => unsubscribe();
  }, [navigate, addNotification]);

  const handleAddContact = async (e) => {
    e.preventDefault();
    
    if (!newContact.name || !newContact.email || !newContact.mobile) {
      addNotification('Please fill in all fields', 'error');
      return;
    }

    if (userData?.emergencyContacts?.length >= 5) {
      addNotification('Maximum 5 emergency contacts allowed', 'error');
      return;
    }

    try {
      const updatedContacts = [...(userData?.emergencyContacts || []), newContact];
      if (!user?.uid) return;

      await updateDoc(doc(db, 'users', user.uid), {
        emergencyContacts: updatedContacts
      });

      setUserData({
        ...userData,
        emergencyContacts: updatedContacts
      });

      setNewContact(initialContactState);
      setShowAddContact(false);
      addNotification('Emergency contact added successfully', 'success');
    } catch (error) {
      console.error('Error adding contact:', error);
      addNotification('Error adding contact', 'error');
    }
  };

  const handleRemoveContact = async (index) => {
    try {
      if (!user?.uid || !userData?.emergencyContacts) return;

      const updatedContacts = userData.emergencyContacts.filter((_, i) => i !== index);
      await updateDoc(doc(db, 'users', user.uid), {
        emergencyContacts: updatedContacts
      });

      setUserData({
        ...userData,
        emergencyContacts: updatedContacts
      });

      addNotification('Emergency contact removed successfully', 'success');
    } catch (error) {
      console.error('Error removing contact:', error);
      addNotification('Error removing contact', 'error');
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      addNotification('Logged out successfully', 'success');
      navigate('/');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An error occurred';
      addNotification(errorMessage, 'error');
    }
  };

  const handleSOSActivate = () => {
    if (!isSOSActive) {
      setIsSOSActive(true);
      // You can add any additional logic here when SOS is activated by voice
      console.log('SOS activated by voice command');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-pink-50 to-rose-100">
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-pink-700">Dashboard</h1>

          {/* User Avatar Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center space-x-2 bg-white p-2 rounded-full shadow-md hover:shadow-lg transition"
            >
              <div className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center">
                <User className="w-6 h-6 text-pink-600" />
              </div>
              <span className="text-gray-700 font-medium">
                {userData?.name || 'Loading...'}
              </span>
              <ChevronDown className="w-4 h-4 text-gray-500" />
            </button>

            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl py-2 z-50">
                <Link
                  to="/profile"
                  className="flex items-center px-4 py-2 text-gray-700 hover:bg-pink-50"
                >
                  <User className="w-4 h-4 mr-2" />
                  Profile Settings
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center w-full text-left px-4 py-2 text-gray-700 hover:bg-pink-50"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Quick Actions and SOS */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Quick Actions</h2>
            <div className="space-y-4">
              <SOSButton isActive={isSOSActive} onStateChange={setIsSOSActive} />
              <VoiceActivatedSOS onSOSActivate={handleSOSActivate} />
              <Link
                to="/self-defense"
                className="flex items-center gap-3 w-full text-left p-3 rounded-lg bg-pink-50 text-pink-700 hover:bg-pink-100 transition"
              >
                <Shield className="w-5 h-5" />
                Self Defense Resources
              </Link>
              <Link
                to="/legal-assistance"
                className="flex items-center gap-3 w-full text-left p-3 rounded-lg bg-pink-50 text-pink-700 hover:bg-pink-100 transition"
              >
                <Scale className="w-5 h-5" />
                Legal Assistance
              </Link>
              <button 
                className="flex items-center gap-3 w-full text-left p-3 rounded-lg bg-pink-50 text-pink-700 hover:bg-pink-100 transition"
                onClick={() => navigate('/safety-tips')}
              >
                <BookOpen className="w-5 h-5" />
                View Safety Tips
              </button>
            </div>
          </div>

          {/* Emergency Contacts */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-800">Emergency Contacts</h2>
              {(!userData?.emergencyContacts || userData.emergencyContacts.length < 5) && (
                <button
                  onClick={() => setShowAddContact(true)}
                  className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700 transition text-sm"
                >
                  Add Contact
                </button>
              )}
            </div>

            {/* Add Contact Form */}
            {showAddContact && (
              <form onSubmit={handleAddContact} className="mb-6 bg-pink-50 p-4 rounded-lg">
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      value={newContact.name}
                      onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                      className="w-full p-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      placeholder="Contact Name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      value={newContact.email}
                      onChange={(e) => setNewContact({ ...newContact, email: e.target.value })}
                      className="w-full p-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      placeholder="Email Address"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      value={newContact.mobile}
                      onChange={(e) => setNewContact({ ...newContact, mobile: e.target.value })}
                      className="w-full p-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      placeholder="Mobile Number"
                      required
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2 mt-4">
                  <button
                    type="button"
                    onClick={() => setShowAddContact(false)}
                    className="px-4 py-2 text-gray-600 hover:text-gray-800 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700 transition"
                  >
                    Save Contact
                  </button>
                </div>
              </form>
            )}

            {/* Contacts List */}
            <div className="space-y-4">
              {userData?.emergencyContacts?.length === 0 ? (
                <p className="text-gray-500 text-center py-4">No emergency contacts added yet</p>
              ) : (
                userData?.emergencyContacts?.map((contact, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-lg flex justify-between items-start">
                    <div>
                      <h3 className="font-medium text-gray-800">{contact.name}</h3>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                        <div className="flex items-center">
                          <Mail className="w-4 h-4 mr-1" />
                          {contact.email}
                        </div>
                        <div className="flex items-center">
                          <Phone className="w-4 h-4 mr-1" />
                          {contact.mobile}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleRemoveContact(index)}
                      className="text-gray-400 hover:text-red-500 transition"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}