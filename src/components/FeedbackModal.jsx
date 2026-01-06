import { useState } from "react";
import { supabase } from "../supabaseClient.js";

export default function FeedbackModal({ onClose }) {
  const [message, setMessage] = useState("");

  const handleSubmit = async () => {
    try {
      await submitFeedback(message);
      onClose();
      alert("Feedback submitted!");
    } catch (e) {
      alert(e.message);
    }
    await supabase.from("feedback").insert({
    message: feedbackText,
    email: userEmail
    })
  };

return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-md bg-white rounded-xl shadow-xl p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Feedback</h2>
          <button onClick={onClose} className="text-xl text-gray-400">×</button>
        </div>

        <textarea
          rows="4"
          placeholder="Share your experience..."
          className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-red-500 outline-none"
        />

        <button className="mt-4 w-full bg-red-600 text-white py-2 rounded-md hover:bg-red-700 transition">
          Submit
        </button>
      </div>
    </div>
  );
}

