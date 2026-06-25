import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { auth } from '../firebase/config';
import { sendPasswordResetEmail } from 'firebase/auth';
import { useNotification } from '../context/NotificationContext';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const { addNotification } = useNotification();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      await sendPasswordResetEmail(auth, email);
      setEmailSent(true);
      addNotification('Password reset email sent!', 'success');
    } catch (error) {
      console.error('Error sending reset email:', error);
      addNotification(error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-pink-50 to-rose-100">
      <Navbar />
      <main className="flex-grow flex items-center justify-center px-4">
        <form onSubmit={handleSubmit} className="bg-[#fdf2f8] p-8 rounded-xl shadow-md w-full max-w-md">
          <h2 className="text-2xl font-bold text-center text-pink-700 mb-6">Forgot Password</h2>
          
          {emailSent ? (
            <div className="text-center">
              <p className="text-gray-700 mb-4">
                We've sent a password reset link to your email address. Please check your inbox.
              </p>
              <Link
                to="/login"
                className="text-pink-600 hover:underline"
              >
                Back to Login
              </Link>
            </div>
          ) : (
            <>
              <p className="text-sm text-gray-600 mb-4 text-center">
                Enter your email address to receive password reset instructions.
              </p>
              
              <div className="mb-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-pink-500 text-white py-3 rounded-lg hover:bg-pink-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Sending...' : 'Send Reset Link'}
              </button>

              <div className="text-center mt-4 text-sm">
                <Link to="/login" className="text-pink-600 hover:underline">
                  Back to Login
                </Link>
              </div>
            </>
          )}
        </form>
      </main>
      <Footer />
    </div>
  );
}
