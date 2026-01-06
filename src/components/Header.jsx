import React, { useState } from 'react';
import AuthModal from "./AuthModal"; 

export default function Header() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Brand */}
          <h1 className="text-2xl font-bold tracking-wide">
            <span className="text-red-600">Auto</span>Integral
          </h1>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setAuthMode("login")}
              className="text-sm font-medium text-gray-700 hover:text-black transition"
            >
              Login
            </button>
            <button
              onClick={() => setAuthMode("signup")}
              className="px-4 py-2 text-sm font-medium rounded-md bg-red-600 text-white hover:bg-red-700 transition"
            >
              Sign up
            </button>
          </div>
        </div>
      </header>

      {authMode && (
        <AuthModal mode={authMode} onClose={() => setAuthMode(null)} />
      )}
    </>
  );
};

