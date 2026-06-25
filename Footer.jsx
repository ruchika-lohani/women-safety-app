import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-center text-sm text-gray-500 py-4 border-t mt-8">
      <p>
        © {new Date().getFullYear()} SafeSpace. Built for Safety, Powered by Care.
      </p>
    </footer>
  );
}
