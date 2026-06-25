import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, AlertCircle } from 'lucide-react';

export default function VoiceActivatedSOS({ onSOSActivate }) {
  const [isListening, setIsListening] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [permissionGranted, setPermissionGranted] = useState(false);
  const recognitionRef = useRef(null);

  useEffect(() => {
    // Check if browser supports speech recognition
    if ('webkitSpeechRecognition' in window) {
      const SpeechRecognition = window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map(result => result[0].transcript)
          .join('')
          .toLowerCase();

        if (transcript.includes('dog') && !isMuted) {
          onSOSActivate();
        }
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        if (event.error === 'not-allowed') {
          setPermissionGranted(false);
        }
      };
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [isMuted, onSOSActivate]);

  const requestMicrophonePermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(track => track.stop());
      setPermissionGranted(true);
      startListening();
    } catch (error) {
      console.error('Microphone permission denied:', error);
      setPermissionGranted(false);
    }
  };

  const startListening = () => {
    if (recognitionRef.current && !isListening && !isMuted) {
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    if (!isMuted) {
      stopListening();
    } else {
      startListening();
    }
  };

  useEffect(() => {
    if (permissionGranted && !isMuted) {
      startListening();
    }
  }, [permissionGranted, isMuted]);

  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-md">
      <div className="flex items-center gap-2">
        <button
          onClick={toggleMute}
          className={`p-2 rounded-full transition-colors ${
            isMuted ? 'bg-gray-200 text-gray-600' : 'bg-red-100 text-red-600'
          }`}
          title={isMuted ? 'Unmute Voice Control' : 'Mute Voice Control'}
        >
          {isMuted ? <MicOff size={20} /> : <Mic size={20} />}
        </button>
        <span className="text-sm text-gray-600">
          {isMuted ? 'Voice Control Muted' : 'Voice Control Active'}
        </span>
      </div>

      {!permissionGranted && (
        <button
          onClick={requestMicrophonePermission}
          className="flex items-center gap-2 px-4 py-2 text-sm text-white bg-red-500 rounded-lg hover:bg-red-600 transition-colors"
        >
          <Mic size={16} />
          Enable Voice Control
        </button>
      )}

      <div className="flex items-center gap-2 text-sm text-gray-600">
        <AlertCircle size={16} />
        <span>Say "dog" to activate SOS</span>
      </div>
    </div>
  );
} 