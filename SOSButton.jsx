import React, { useState, useRef, useEffect } from 'react';
import { AlertCircle } from 'lucide-react';
import policeStations from '../data/policeStations.json';
import { auth, db } from '../firebase/config';
import { doc, getDoc } from 'firebase/firestore';

export default function SOSButton({ isActive: propIsActive, onStateChange }) {
  const [isActive, setIsActive] = useState(propIsActive || false);
  const [callDuration, setCallDuration] = useState(30); // Changed from 180 to 30 seconds
  const [location, setLocation] = useState(null);
  const [locationError, setLocationError] = useState(null);
  const [user, setUser] = useState(null);
  const [emergencyContacts, setEmergencyContacts] = useState([]);
  const [userData, setUserData] = useState(null);
  const timerRef = useRef(null);
  const audioRef = useRef(null);

  // Sync with prop changes
  useEffect(() => {
    if (propIsActive !== undefined) {
      setIsActive(propIsActive);
    }
  }, [propIsActive]);

  // Notify parent of state changes
  useEffect(() => {
    if (onStateChange) {
      onStateChange(isActive);
    }
  }, [isActive, onStateChange]);

  // Get user's location
  const getAccurateLocation = () => {
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        const newLocation = { latitude, longitude, accuracy };
        
        localStorage.setItem('userLocation', JSON.stringify(newLocation));
        setLocation(newLocation);
        setLocationError(null);
        
        console.log('Location obtained:', {
          latitude,
          longitude,
          accuracy: `${accuracy} meters`,
          timestamp: new Date().toISOString()
        });
      },
      (error) => {
        console.error('Error getting location:', error);
        setLocationError('Unable to retrieve your location');
        setLocation({ latitude: 0, longitude: 0, accuracy: 0 });
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  };

  // Set up auth state listener and fetch user data
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (currentUser) => {
      setUser(currentUser);
      
      if (currentUser) {
        try {
          const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
          if (userDoc.exists()) {
            const data = userDoc.data();
            setUserData(data);
            setEmergencyContacts(data.emergencyContacts || []);
            // Store user data in localStorage for quick access
            localStorage.setItem('currentUser', JSON.stringify({
              name: data.name,
              email: currentUser.email
            }));
          }
        } catch (error) {
          console.error('Error fetching user data:', error);
        }
      } else {
        setUserData(null);
        setEmergencyContacts([]);
        localStorage.removeItem('currentUser');
      }
    });

    return () => unsubscribe();
  }, []);

  // Get initial location
  useEffect(() => {
    getAccurateLocation();
  }, []);

  // Handle timer
  useEffect(() => {
    if (isActive) {
      timerRef.current = setInterval(() => {
        setCallDuration((prev) => {
          if (prev <= 0) {
            clearInterval(timerRef.current);
            setIsActive(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
      setCallDuration(30); // Reset to 30 seconds when deactivated
    }

    return () => clearInterval(timerRef.current);
  }, [isActive]);

  const sendSOSEmail = async () => {
    try {
      console.log('Sending SOS alerts...');
      
      // Get current location
      const currentLocation = location || { latitude: 0, longitude: 0, accuracy: 0 };
      
      // Get user information
      const userName = userData?.name || 'Anonymous User';
      const userEmail = user?.email || 'Unknown Email';
      
      console.log('Current location:', currentLocation);
      console.log('User data:', { name: userName, email: userEmail });
      console.log('Emergency contacts:', emergencyContacts);
      console.log('Police stations:', policeStations.stations);

      // Always include police stations in recipients
      const policeRecipients = policeStations.stations.map(station => station.email);
      
      // Add emergency contacts if they exist
      const emergencyRecipients = emergencyContacts.length > 0 
        ? emergencyContacts.map(contact => contact.email)
        : [];
      
      // Combine all recipients
      const recipients = [...new Set([...policeRecipients, ...emergencyRecipients])];
      
      console.log('Final recipients list:', recipients);

      // Send SOS alert using the new API endpoint
      const response = await fetch('/api/send-sos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          recipients,
          location: currentLocation,
          userName,
          userEmail,
          timestamp: new Date().toISOString()
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send SOS alerts');
      }

      console.log('SOS alerts sent successfully');
    } catch (error) {
      console.error('Error sending SOS alerts:', error);
    }
  };

  const handleSOS = async () => {
    if (!isActive) {
      // Try to get location when SOS is activated
      getAccurateLocation();
    }
    const newState = !isActive;
    setIsActive(newState);
    
    if (!isActive) {
      await sendSOSEmail();
    }
  };

  return (
    <div className="space-y-4">
      {/* Hidden audio element - uncomment when audio file is added */}
      {/*<audio ref={audioRef} src="/assets/alert-sound.mp3" loop />*/}

      <button
        onClick={handleSOS}
        className={`relative w-full py-6 rounded-2xl text-white font-bold text-2xl transition-all transform hover:scale-105 ${
          isActive
            ? 'bg-red-600 hover:bg-red-700 animate-pulse shadow-lg shadow-red-500/50'
            : 'bg-red-500 hover:bg-red-600 shadow-md'
        }`}
      >
        <div className="flex items-center justify-center gap-3">
          <AlertCircle className={`w-8 h-8 ${isActive ? 'animate-bounce' : ''}`} />
          <span>{isActive ? 'EMERGENCY ACTIVE' : 'SOS'}</span>
        </div>
        {isActive && (
          <span className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full animate-ping" />
        )}
      </button>

      {locationError && (
        <div className="text-red-600 text-sm mt-2 text-center">
          <p>{locationError}</p>
          <p className="text-gray-600 mt-1">
            SOS will still be sent, but location may not be accurate
          </p>
        </div>
      )}

      {isActive && (
        <div className="space-y-4" style={{ animation: 'fade-in 0.3s ease-out' }}>
          <div className="bg-white rounded-xl p-6 border-2 border-red-500">
            <h3 className="text-xl font-bold text-red-600 mb-2 flex items-center gap-2">
              <AlertCircle className="w-6 h-6" />
              Emergency Mode Active
            </h3>
            <div className="text-lg font-semibold text-gray-800">
              Time Elapsed: {Math.floor(callDuration / 60)}:{(callDuration % 60).toString().padStart(2, '0')}
            </div>
            <p className="text-gray-600 mt-2">
              {user && emergencyContacts.length > 0 
                ? 'Emergency contacts have been notified.' 
                : 'Police authorities have been notified.'} 
              Help is on the way.
            </p>
            {location && (
              <div className="mt-2">
                <p className="text-gray-600">
                  Your location has been shared: {location.latitude}, {location.longitude}
                </p>
                <p className="text-sm text-gray-500">
                  Accuracy: ±{Math.round(location.accuracy)} meters
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      <style>
        {`
          @keyframes fade-in {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </div>
  );
}