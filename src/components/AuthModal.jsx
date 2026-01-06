import { useState } from "react";
import { supabase } from "../supabaseClient";

export default function AuthModal({ mode, onClose }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-md bg-white rounded-xl shadow-xl p-6 animate-fadeIn">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">
            {mode === "signup" ? "Create Account" : "Login"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-black text-xl"
          >
            ×
          </button>
        </div>

        {/* Form */}
        <div className="space-y-4">
          {mode === "signup" && (
            <input
              placeholder="Full Name"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
              onChange={(e) => setName(e.target.value)}
            />
          )}

          <input
            placeholder="Email"
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            className="w-full bg-red-600 text-white py-2 rounded-md font-medium hover:bg-red-700 transition"
          >
            {mode === "signup" ? "Sign up" : "Login"}
          </button>
        </div>
      </div>
    </div>
  );
}