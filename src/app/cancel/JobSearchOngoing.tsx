'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function DiscountOffer({ onBack }: { onBack?: () => void }) {
  const router = useRouter();
  const [offerAccepted, setOfferAccepted] = useState(false);
  const [showSurvey, setShowSurvey] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState({
    rolesApplied: '',
    companiesEmailed: '',
    companiesInterviewed: ''
  });
  const [hasInteracted, setHasInteracted] = useState(false);

  const handleAcceptOffer = () => {
    console.log('Discount accepted');
    setOfferAccepted(true);
  };

  const handleDeclineOffer = () => {
    console.log('Discount declined');
    setShowSurvey(true);
  };

  const handleContinue = () => {
    if (onBack) {
      onBack();
    } else {
      router.back();
    }
  };

  const allQuestionsAnswered = () => {
    return (
      selectedOptions.rolesApplied &&
      selectedOptions.companiesEmailed &&
      selectedOptions.companiesInterviewed
    );
  };

  const handleSurveySubmit = () => {
    if (!allQuestionsAnswered()) {
      return;
    }
    console.log('Survey submitted', selectedOptions);
    if (onBack) {
      onBack();
    } else {
      router.back();
    }
  };

  const handleOptionSelect = (question: string, value: string) => {
    if (!hasInteracted) {
      setHasInteracted(true);
    }
    setSelectedOptions(prev => ({
      ...prev,
      [question]: value
    }));
  };

  if (showSurvey) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
        <div className="bg-white rounded-2xl max-w-4xl w-full">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
            <button
              onClick={onBack ? onBack : () => router.back()}
              className="flex items-center text-gray-700 hover:text-gray-900 transition"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              <span className="ml-2 text-sm">Back</span>
            </button>

            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-gray-800">
                Subscription Cancellation
              </span>
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  {[1, 2, 3].map((step) => (
                    <div
                      key={step}
                      className={`h-2 w-6 rounded-full transition ${
                        step === 2 ? 'bg-green-500' : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-500">Step 2 of 3</span>
              </div>
            </div>
            <button
              onClick={() => router.back()}
              className="text-gray-500 hover:text-gray-700 transition"
            >
              ✕
            </button>
          </div>

          <div className="flex flex-col md:flex-row px-8 pb-8 pt-4">
            <div className="md:w-2/3 md:pr-8 flex flex-col justify-center">
              <h2 className="text-[32px] font-bold leading-tight mb-6 text-gray-900">
                Help us understand how you were using Migrate Mate.
              </h2>
              {hasInteracted && !allQuestionsAnswered() && (
                <div className="mb-6 p-3 bg-red-100 text-red-700 rounded-lg text-sm">
                  Mind letting us know why you&apos;re cancelling? <br />
                  It helps us understand your experience and improve the platform.*
                </div>
              )}
              <div className="space-y-8">
                <div>
                  <p className="text-lg font-medium mb-4">
                    How many roles did you apply for through Migrate Mate?
                  </p>
                  <div className="flex justify-between gap-2">
                    {['0', '1–5', '6–20', '20+'].map((option) => (
                      <button
                        key={option}
                        onClick={() => handleOptionSelect('rolesApplied', option)}
                        className={`flex-1 py-2 rounded-lg border ${
                          selectedOptions.rolesApplied === option
                            ? 'bg-purple-100 border-purple-500'
                            : 'border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-lg font-medium mb-4">
                    How many companies did you email directly?
                  </p>
                  <div className="flex justify-between gap-2">
                    {['0', '1–5', '6–20', '20+'].map((option) => (
                      <button
                        key={option}
                        onClick={() => handleOptionSelect('companiesEmailed', option)}
                        className={`flex-1 py-2 rounded-lg border ${
                          selectedOptions.companiesEmailed === option
                            ? 'bg-purple-100 border-purple-500'
                            : 'border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-lg font-medium mb-4">
                    How many different companies did you interview with?
                  </p>
                  <div className="flex justify-between gap-2">
                    {['0', '1–2', '3–5', '5+'].map((option) => (
                      <button
                        key={option}
                        onClick={() => handleOptionSelect('companiesInterviewed', option)}
                        className={`flex-1 py-2 rounded-lg border ${
                          selectedOptions.companiesInterviewed === option
                            ? 'bg-purple-100 border-purple-500'
                            : 'border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-gray-200">
                <button
                  onClick={handleSurveySubmit}
                  className="w-full py-4 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition text-lg mb-4 flex items-center justify-center gap-2"
                >
                  <span className="font-medium">Get 50% off</span>
                  <span className="font-normal">| $12.50</span>
                  <span className="text-gray-200 text-sm line-through">$25</span>
                </button>
                <button
                  onClick={handleSurveySubmit}
                  disabled={!allQuestionsAnswered()}
                  className={`w-full py-3 rounded-xl font-medium transition text-lg ${
                    allQuestionsAnswered()
                      ? 'bg-red-600 text-white hover:bg-red-700'
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Continue
                </button>
              </div>
            </div>
            <div className="md:w-1/3 mt-8 md:mt-0 flex items-center justify-center">
              <Image
                src="/empire-state-compressed.jpg"
                alt="NYC Skyline"
                width={256}
                height={192}
                className="rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (offerAccepted) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
        <div className="bg-white rounded-2xl max-w-4xl w-full">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
            <button
              onClick={onBack ? onBack : () => router.back()}
              className="flex items-center text-gray-700 hover:text-gray-900 transition"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              <span className="ml-2 text-sm">Back</span>
            </button>

            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-gray-800">
                Subscription Cancellation
              </span>
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  {[1, 2, 3].map((step) => (
                    <div
                      key={step}
                      className={`h-2 w-6 rounded-full transition ${
                        step === 2 ? 'bg-green-500' : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-500">Step 2 of 3</span>
              </div>
            </div>
            <button
              onClick={() => router.back()}
              className="text-gray-500 hover:text-gray-700 transition"
            >
              ✕
            </button>
          </div>
          <div className="flex flex-col md:flex-row px-8 pb-8 pt-4">
            <div className="md:w-2/3 md:pr-8 flex flex-col justify-center">
              <h2 className="text-[32px] font-bold leading-tight mb-3 text-gray-900">
                Guest choice, mate!
              </h2>
              <div className="space-y-4">
                <h3 className="text-[25px] font-semibold text-gray-900">
                  You&apos;re still on the path to your dream role.
                </h3>
                <p className="text-[20px] text-gray-600 -mt-2">
                  Let&apos;s make it happen together!
                </p>
                <div className="space-y-2">
                  <p className="text-gray-700">
                    You&apos;ve got XX days left on your current plan. Starting from XX date, your monthly payment will be $12.50.
                  </p>
                  <p className="text-gray-500 text-sm italic">
                    *You can cancel anytime before then.*
                  </p>
                </div>
              </div>
              <button
                onClick={handleContinue}
                className="w-full py-3 bg-purple-600 text-white rounded-xl font-medium hover:bg-purple-700 transition text-lg mt-6"
              >
                Land your dream role
              </button>
            </div>
            <div className="md:w-1/3 mt-8 md:mt-0 flex items-center justify-center">
              <Image
                src="/empire-state-compressed.jpg"
                alt="NYC Skyline"
                width={256}
                height={192}
                className="rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
      <div className="bg-white rounded-2xl max-w-4xl w-full">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <button
            onClick={onBack ? onBack : () => router.back()}
            className="flex items-center text-gray-700 hover:text-gray-900 transition"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            <span className="ml-2 text-sm">Back</span>
          </button>

          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-800">
              Subscription Cancellation
            </span>
            <div className="flex items-center gap-2">
              <div className="flex gap-1">
                {[1, 2, 3].map((step) => (
                  <div
                    key={step}
                    className={`h-2 w-6 rounded-full transition ${
                      step === 1 ? 'bg-green-500' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-500">Step 1 of 3</span>
            </div>
          </div>
          <button
            onClick={() => router.back()}
            className="text-gray-500 hover:text-gray-700 transition"
          >
            ✕
          </button>
        </div>
        <div className="flex flex-col md:flex-row px-8 pb-8 pt-4">
          <div className="md:w-2/3 md:pr-8 flex flex-col justify-center">
            <h2 className="text-[32px] font-bold leading-tight mb-3 text-gray-900">
              We built this to help you land the job,
              this makes it a little easier.
            </h2>

            <p className="text-[20px] text-gray-500 font-semibold mb-8 text-base">
              We&apos;ve been there and we&apos;re here to help you.
            </p>
            <div className="bg-purple-100 border border-purple-300 rounded-xl p-6 mb-8 text-center">
              <h3 className="text-[25px] font-semibold mb-4 text-gray-900">
                Here&apos;s <span className="font-bold">50% off</span> until you find a job.
              </h3>

              <div className="mb-6">
                <span className="block text-2xl font-bold text-purple-600">
                  $12.50<span className="font-normal">/month</span>
                </span>
                <p className="text-base text-gray-400 line-through mt-1">
                  $25/month
                </p>
              </div>

              <button
                onClick={handleAcceptOffer}
                className="w-full py-3 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition text-lg"
              >
                Get 50% off
              </button>

              <p className="text-sm text-gray-500 mt-3 italic">
                You wont be charged until your next billing date.
              </p>
            </div>
            <button
              onClick={handleDeclineOffer}
              className="w-full py-3 bg-white border border-gray-300 rounded-xl font-medium text-gray-700 hover:bg-gray-100 transition text-lg"
            >
              No thanks
            </button>
          </div>
          <div className="md:w-1/3 mt-8 md:mt-0 flex items-center justify-center">
            <Image
              src="/empire-state-compressed.jpg"
              alt="NYC Skyline"
              width={256}
              height={192}
              className="rounded-xl object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}