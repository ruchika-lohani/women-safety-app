import React from 'react';
import { Link } from 'react-router-dom';
import { HomeIcon, RefreshCw } from 'lucide-react';

export default function InternalError() {
  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-pink-50 to-rose-100 px-4">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-pink-600">500</h1>
        <h2 className="text-2xl font-semibold text-gray-800 mt-4">Internal Server Error</h2>
        <p className="text-gray-600 mt-2 mb-8">
          Oops! Something went wrong on our end. Please try again later.
        </p>
        <div className="flex justify-center gap-4">
          <button
            onClick={handleRefresh}
            className="inline-flex items-center gap-2 bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition"
          >
            <RefreshCw size={20} />
            Retry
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