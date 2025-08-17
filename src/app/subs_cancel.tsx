import { useState } from "react";
import Image from 'next/image';

export default function CancelModal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      {/* Cancel Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center justify-center w-full px-4 py-3 bg-white border border-red-200 text-red-600 rounded-lg hover:bg-red-50 hover:border-red-300 transition-all duration-200 shadow-sm group"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <span className="text-sm font-medium">Cancel Migrate Mate</span>
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 relative shadow-lg">
            {/* Close button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
            >
              ✕
            </button>

            {/* Modal content */}
            <h2 className="text-center text-sm font-medium mb-4">
              Subscription Cancellation
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {/* Left Side */}
              <div>
                <h1 className="text-2xl font-bold">Hey mate,<br />Quick one before you go.</h1>
                <p className="italic mt-2 font-medium">Have you found a job yet?</p>
                <p className="text-sm text-gray-600 mt-2">
                  Whatever your answer, we just want to help you take the next step.
                  With visa support, or by hearing how we can do better.
                </p>

                <div className="mt-4 space-y-2">
                  <button className="w-full border rounded-lg p-2 hover:bg-gray-100">
                    Yes, I have found a job
                  </button>
                  <button className="w-full border rounded-lg p-2 hover:bg-gray-100">
                    Not yet, I am still looking
                  </button>
                </div>
              </div>

              {/* Right Side */}
              <div>
                <Image
                    src="/empire-state-compressed.jpg"
                    alt="City"
                    className="rounded-lg object-cover w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
