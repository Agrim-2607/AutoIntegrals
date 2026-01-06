import React, { useState } from 'react';
import FeedbackModal from "./FeedbackModal"

export default function Footer() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <footer className="bg-gray-50 border-t border-gray-200 mt-20">
        <div className="max-w-7xl mx-auto px-6 py-10 flex justify-between items-center">
          <p className="text-sm text-gray-500">
            © 2026 AutoIntegral. All rights reserved.
          </p>

          <button
            onClick={() => setOpen(true)}
            className="text-sm font-medium text-red-600 hover:underline"
          >
            Feedback
          </button>
        </div>
      </footer>

      {open && <FeedbackModal onClose={() => setOpen(false)} />}
    </>
  );
}
