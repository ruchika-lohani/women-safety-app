import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { HomeIcon, ArrowLeft, AlertTriangle } from 'lucide-react';

export default function FirebaseError() {
  const navigate = useNavigate();
  const location = useLocation();
  const error = location.state?.error || {
    code: 'unknown',
    message: 'An unknown error occurred'
  };

  const getErrorMessage = (code) => {
    switch (code) {
      case 'auth/wrong-password':
        return 'Incorrect password. Please try again.';
      case 'auth/user-not-found':
        return 'No account found with this email.';
      case 'auth/email-already-in-use':
        return 'An account with this email already exists.';
      case 'auth/weak-password':
        return 'Password is too weak. Please use a stronger password.';
      case 'auth/network-request-failed':
        return 'Network error. Please check your connection.';
      case 'auth/too-many-requests':
        return 'Too many attempts. Please try again later.';
      case 'permission-denied':
        return 'You don\'t have permission to access this resource.';
      default:
        return error.message || 'An unexpected error occurred.';
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-pink-50 to-rose-100 px-4">
      <div className="text-center max-w-lg">
        <div className="flex justify-center mb-6">
          <AlertTriangle className="w-20 h-20 text-pink-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Firebase Error</h1>
        <p className="text-gray-600 mb-8">
          {getErrorMessage(error.code)}
        </p>
        <div className="flex justify-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition"
          >
            <ArrowLeft size={20} />
            Go Back
          </button>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-pink-600 text-white px-6 py-3 rounded-lg hover:bg-pink-700 transition"
          >
            <HomeIcon size={20} />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}