'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import DiscountOffer from './JobSearchOngoing';

interface SurveyAnswers {
  foundWithMigrateMate: string;
  rolesApplied: string;
  companiesEmailed: string;
  companiesInterviewed: string;
  visaLawyerProvided: string;
  feedback: string;
  visaType: string;
  cancellationComplete: string;
}

export default function CancelModal() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [showDiscountOffer, setShowDiscountOffer] = useState<boolean>(false);
  const [surveyAnswers, setSurveyAnswers] = useState<SurveyAnswers>({
    foundWithMigrateMate: '',
    rolesApplied: '',
    companiesEmailed: '',
    companiesInterviewed: '',
    visaLawyerProvided: '',
    feedback: '',
    visaType: '',
    cancellationComplete: '',
  });

  const [charCount, setCharCount] = useState<number>(0);

  const handleOptionSelect = (field: keyof SurveyAnswers, value: string) => {
    setSurveyAnswers(prev => ({ ...prev, [field]: value }));
  };

  const handleFeedbackChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    setSurveyAnswers(prev => ({ ...prev, feedback: text }));
    setCharCount(text.length);
  };

  const isSurveyComplete = () => {
    return (
      surveyAnswers.foundWithMigrateMate !== '' &&
      surveyAnswers.rolesApplied !== '' &&
      surveyAnswers.companiesEmailed !== '' &&
      surveyAnswers.companiesInterviewed !== ''
    );
  };

  const ProgressBar = ({ currentStep }: { currentStep: number }) => {
    return (
      <div className="flex items-center gap-1 ml-2">
        {[1, 2, 3].map((step) => (
          <div
            key={step}
            className={`h-1 w-6 rounded-full ${currentStep >= step ? 'bg-green-500' : 'bg-gray-300'}`}
          />
        ))}
      </div>
    );
  };

  const completeCancellation = () => {
    setSurveyAnswers(prev => ({ ...prev, cancellationComplete: 'true' }));
  };

  const handleFinishClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.classList.add('bg-purple-700');
    setTimeout(() => {
      e.currentTarget.classList.remove('bg-purple-700');
    }, 200);
  };

  const handleBackFromDiscount = () => {
    setShowDiscountOffer(false);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
      {showDiscountOffer ? (
        <DiscountOffer onBack={handleBackFromDiscount} />
      ) : (
        <div className="bg-white rounded-2xl shadow-xl max-w-3xl w-full relative flex flex-col">
          <div className="w-full flex items-center justify-between px-8 pt-8 relative">
            {currentStep === 0 ? (
              <div className="w-full flex justify-center">
                <span className="text-sm font-semibold text-black-600">
                  Subscription Cancellation
                </span>
              </div>
            ) : (
              <>
                <div className="w-full"></div>
                <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center">
                  <span className="text-sm font-semibold text-black-600">
                    Subscription Cancellation
                  </span>
                  <ProgressBar currentStep={currentStep} />
                  <span className="text-sm font-medium text-gray-400 mx-2">·</span>
                  <span className="text-sm font-medium text-gray-500">
                    Step {currentStep} of 3
                  </span>
                </div>
                <button
                  onClick={() => router.back()}
                  className="text-gray-400 hover:text-gray-700 transition"
                >
                  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="6" y1="6" x2="18" y2="18" />
                    <line x1="18" y1="6" x2="6" y2="18" />
                  </svg>
                </button>
              </>
            )}
          </div>
          {currentStep === 0 ? (
            <div className="flex flex-col md:flex-row px-8 pb-8 pt-4">
              <div className="md:w-2/3 md:pr-8 flex flex-col justify-center">
                <h2 className="text-3xl font-bold mb-2">Hey mate,<br />Quick one before you go.</h2>
                <h3 className="italic text-2xl font-semibold mb-2">Have you found a job yet?</h3>
                <p className="text-gray-600 mb-6">Whatever your answer, we just want to help you take the next step.</p>
                <div className="flex flex-col gap-3">
                  <button 
                    onClick={() => setCurrentStep(1)}
                    className="w-full py-3 bg-gray-100 rounded-lg font-medium hover:bg-gray-200 transition"
                  >
                    Yes, I&apos;ve found a job
                  </button>
                  <button 
                    onClick={() => setShowDiscountOffer(true)}
                    className="w-full py-3 bg-gray-100 rounded-lg font-medium hover:bg-gray-200 transition"
                  >
                    Not yet – I&apos;m still looking
                  </button>
                </div>
              </div>
              <div className="md:w-1/3 mt-8 md:mt-0 flex items-center justify-center">
                <Image src="/empire-state-compressed.jpg" alt="NYC Skyline" width={256} height={192} className="rounded-xl object-cover" />
              </div>
            </div>
          ) : currentStep === 1 ? (
            <div className="flex flex-col md:flex-row px-8 pb-8 pt-4">
              <div className="md:w-2/3 md:pr-8 flex flex-col justify-center">
                <h2 className="text-3xl font-bold mb-4">Congrats on the new role!</h2>
                
                <div className="mb-6">
                  <p className="text-gray-600 mb-3">Did you find this job with MigrateMate?*</p>
                  <div className="flex gap-3 mb-8">
                    <button
                      onClick={() => handleOptionSelect('foundWithMigrateMate', 'Yes')}
                      className={`py-2 px-4 rounded-lg font-medium border ${
                        surveyAnswers.foundWithMigrateMate === 'Yes' ? 'bg-blue-100 border-blue-500' : 'bg-gray-100 border-gray-200 hover:bg-gray-200'
                      }`}
                    >
                      Yes
                    </button>
                    <button
                      onClick={() => handleOptionSelect('foundWithMigrateMate', 'No')}
                      className={`py-2 px-4 rounded-lg font-medium border ${
                        surveyAnswers.foundWithMigrateMate === 'No' ? 'bg-blue-100 border-blue-500' : 'bg-gray-100 border-gray-200 hover:bg-gray-200'
                      }`}
                    >
                      No
                    </button>
                  </div>
  
                  <p className="text-gray-600 mb-3">How many roles did you apply for through MigrateMate?*</p>
                  <div className="grid grid-cols-4 gap-2 mb-8">
                    {['0', '1 - 5', '6 - 20', '20+'].map((option) => (
                      <button
                        key={option}
                        onClick={() => handleOptionSelect('rolesApplied', option)}
                        className={`py-2 rounded-lg font-medium border ${
                          surveyAnswers.rolesApplied === option ? 'bg-blue-100 border-blue-500' : 'bg-gray-100 border-gray-200 hover:bg-gray-200'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
  
                  <p className="text-gray-600 mb-3">How many companies did you email directly?*</p>
                  <div className="grid grid-cols-4 gap-2 mb-8">
                    {['0', '1-5', '6-20', '20+'].map((option) => (
                      <button
                        key={option}
                        onClick={() => handleOptionSelect('companiesEmailed', option)}
                        className={`py-2 rounded-lg font-medium border ${
                          surveyAnswers.companiesEmailed === option ? 'bg-blue-100 border-blue-500' : 'bg-gray-100 border-gray-200 hover:bg-gray-200'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
  
                  <p className="text-gray-600 mb-3">How many different companies did you interview with?*</p>
                  <div className="grid grid-cols-4 gap-2 mb-8">
                    {['0', '1-2', '3-5', '5+'].map((option) => (
                      <button
                        key={option}
                        onClick={() => handleOptionSelect('companiesInterviewed', option)}
                        className={`py-2 rounded-lg font-medium border ${
                          surveyAnswers.companiesInterviewed === option ? 'bg-blue-100 border-blue-500' : 'bg-gray-100 border-gray-200 hover:bg-gray-200'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
  
                <button
                  onClick={() => setCurrentStep(2)}
                  disabled={!isSurveyComplete()}
                  className={`w-full py-3 rounded-lg font-medium transition ${
                    isSurveyComplete() ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Continue
                </button>
              </div>
              <div className="md:w-1/3 mt-8 md:mt-0 flex items-center justify-center">
                <Image src="/empire-state-compressed.jpg" alt="NYC Skyline" width={256} height={192} className="rounded-xl object-cover" />
              </div>
            </div>
          ) : currentStep === 2 ? (
            <div className="flex flex-col md:flex-row px-8 pb-8 pt-4">
              <div className="md:w-2/3 md:pr-8 flex flex-col justify-center">
                <h2 className="text-3xl font-bold mb-4">What&apos;s one thing you wish we could&apos;ve helped you with?</h2>
                <p className="text-gray-600 mb-6">
                  We&apos;re always looking to improve, your thoughts can help us make Migrate Mate more useful for others.*
                </p>
                
                <textarea
                  value={surveyAnswers.feedback}
                  onChange={handleFeedbackChange}
                  className="w-full h-32 p-4 border border-gray-300 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Share your thoughts..."
                />
                <p className={`text-sm mb-6 ${charCount < 25 ? 'text-red-500' : 'text-gray-500'}`}>
                  Min 25 characters ({charCount}/25)
                </p>
  
                <button
                  onClick={() => setCurrentStep(3)}
                  disabled={charCount < 25}
                  className={`w-full py-3 rounded-lg font-medium transition ${
                    charCount >= 25 ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Continue
                </button>
              </div>
              <div className="md:w-1/3 mt-8 md:mt-0 flex items-center justify-center">
                <Image src="/empire-state-compressed.jpg" alt="NYC Skyline" width={256} height={192} className="rounded-xl object-cover" />
              </div>
            </div>
          ) : currentStep === 3 ? (
            <div className="flex flex-col md:flex-row px-8 pb-8 pt-4">
              <div className="md:w-2/3 md:pr-8 flex flex-col justify-center">
                {surveyAnswers.foundWithMigrateMate === 'Yes' ? (
                  <div>
                    {surveyAnswers.cancellationComplete !== 'true' ? (
                      <>
                        <h2 className="text-2xl font-bold mb-4">
                          We helped you land the job, now<br />
                          let&apos;s help you secure your visa.
                        </h2>
                        
                        <p className="text-gray-600 mb-6">Is your company providing an immigration lawyer to help with your visa?</p>
                        
                        <div className="flex flex-col gap-3 mb-8">
                          {surveyAnswers.visaLawyerProvided !== 'No' && (
                            <label className="flex items-center space-x-3">
                              <input
                                type="radio"
                                name="visaLawyer"
                                checked={surveyAnswers.visaLawyerProvided === 'Yes'}
                                onChange={() => handleOptionSelect('visaLawyerProvided', 'Yes')}
                                className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300"
                              />
                              <span className="text-gray-700">Yes</span>
                            </label>
                          )}
                          
                          {surveyAnswers.visaLawyerProvided !== 'Yes' && (
                            <label className="flex items-center space-x-3">
                              <input
                                type="radio"
                                name="visaLawyer"
                                checked={surveyAnswers.visaLawyerProvided === 'No'}
                                onChange={() => handleOptionSelect('visaLawyerProvided', 'No')}
                                className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300"
                              />
                              <span className="text-gray-700">No</span>
                            </label>
                          )}
                          
                          {surveyAnswers.visaLawyerProvided && (
                            <div className="flex flex-col mt-4">
                              <p className="text-gray-600 mb-2">
                                {surveyAnswers.visaLawyerProvided === 'No' 
                                  ? "We can connect you with one of our trusted partners. Which visa would you like to apply for?*"
                                  : "What visa will you be applying for?*"}
                              </p>
                              <input
                                type="text"
                                value={surveyAnswers.visaType || ''}
                                onChange={(e) => handleOptionSelect('visaType', e.target.value)}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                              />
                            </div>
                          )}
                        </div>
                        
                        <button
                          onClick={completeCancellation}
                          disabled={!surveyAnswers.visaLawyerProvided || !surveyAnswers.visaType}
                          className={`w-full py-3 rounded-lg font-medium transition ${
                            surveyAnswers.visaLawyerProvided && surveyAnswers.visaType 
                              ? 'bg-blue-600 text-white hover:bg-blue-700' 
                              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          }`}
                        >
                          Complete cancellation
                        </button>
                      </>
                    ) : (
                      <div className="text-left">
                        {surveyAnswers.visaLawyerProvided === 'Yes' ? (
                          <>
                            <h2 className="text-2xl font-bold mb-2">All done, your cancellation&apos;s</h2>
                            <h2 className="text-2xl font-bold mb-6">been processed.</h2>
                            <p className="text-black-600 font-semibold mb-4">
                              We&apos;re stoked to hear you&apos;ve landed a job and sorted your visa. <br />
                              Big congrats from the team.
                            </p>
                          </>
                        ) : (
                          <>
                            <h1 className="text-3xl font-bold mb-4">Subscription Cancelled</h1>
                            <h2 className="text-xl font-semibold mb-6">Your cancellation&apos;s all sorted, mate, no more charges.</h2>
                            
                            <div className="space-y-4 mb-6">
                              <p className="font-medium">Mihailo Bozic</p>
                              <p className="text-gray-600">mihailo@migratemate.co</p>
                            </div>
                            
                            <p className="text-gray-600 mb-6">
                              I&apos;ll be reaching out soon to help with the visa side of things.
                            </p>
                            
                            <p className="text-gray-600 mb-8">
                              We&apos;ve got your back, whether it&apos;s questions, paperwork, or just figuring out your options.
                              Keep an eye on your inbox, I&apos;ll be in touch shortly.
                            </p>
                          </>
                        )}
                        
                        <div className="border-t border-gray-200 my-6"></div>
                        
                        <button
                          onClick={handleFinishClick}
                          className="w-full py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition"
                        >
                          Finish
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div>
                    {surveyAnswers.cancellationComplete !== 'true' ? (
                      <>
                        <h2 className="text-2xl font-bold mb-4">
                          You landed the job! <br />
                          That&apos;s what we live for.
                        </h2>
                        <p className="text-black-600 mb-6">Even if it wasn&apos;t through Migrate Mate,
                        let us help get your visa sorted.</p>
                        <p className="text-gray-600 mb-6">Is your company providing an immigration lawyer to help with your visa?</p>
                        
                        <div className="flex flex-col gap-3 mb-8">
                          {surveyAnswers.visaLawyerProvided !== 'No' && (
                            <label className="flex items-center space-x-3">
                              <input
                                type="radio"
                                name="visaLawyer"
                                checked={surveyAnswers.visaLawyerProvided === 'Yes'}
                                onChange={() => handleOptionSelect('visaLawyerProvided', 'Yes')}
                                className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300"
                              />
                              <span className="text-gray-700">Yes</span>
                            </label>
                          )}
                          
                          {surveyAnswers.visaLawyerProvided !== 'Yes' && (
                            <label className="flex items-center space-x-3">
                              <input
                                type="radio"
                                name="visaLawyer"
                                checked={surveyAnswers.visaLawyerProvided === 'No'}
                                onChange={() => handleOptionSelect('visaLawyerProvided', 'No')}
                                className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300"
                              />
                              <span className="text-gray-700">No</span>
                            </label>
                          )}
                          
                          {surveyAnswers.visaLawyerProvided && (
                            <div className="flex flex-col mt-4">
                              <p className="text-gray-600 mb-2">
                                {surveyAnswers.visaLawyerProvided === 'No' 
                                  ? "We can connect you with one of our trusted partners. Which visa would you like to apply for?*"
                                  : "What visa will you be applying for?*"}
                              </p>
                              <input
                                type="text"
                                value={surveyAnswers.visaType || ''}
                                onChange={(e) => handleOptionSelect('visaType', e.target.value)}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                              />
                            </div>
                          )}
                        </div>
                        
                        <button
                          onClick={completeCancellation}
                          disabled={!surveyAnswers.visaLawyerProvided || !surveyAnswers.visaType}
                          className={`w-full py-3 rounded-lg font-medium transition ${
                            surveyAnswers.visaLawyerProvided && surveyAnswers.visaType 
                              ? 'bg-blue-600 text-white hover:bg-blue-700' 
                              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          }`}
                        >
                          Complete cancellation
                        </button>
                      </>
                    ) : (
                      <div className="text-left">
                        {surveyAnswers.visaLawyerProvided === 'Yes' ? (
                          <>
                            <h2 className="text-2xl font-bold mb-2">All done, your cancellation&apos;s</h2>
                            <h2 className="text-2xl font-bold mb-6">been processed.</h2>
                            <p className="text-black-600 font-semibold mb-4">
                              We&apos;re stoked to hear you&apos;ve landed a job and sorted your visa. <br />
                              Big congrats from the team.
                            </p>
                          </>
                        ) : (
                          <>
                            <h1 className="text-3xl font-bold mb-4">Subscription Cancelled</h1>
                            <h2 className="text-xl font-semibold mb-6">Your cancellation&apos;s all sorted, mate, no more charges.</h2>
                            
                            <div className="space-y-4 mb-6">
                              <p className="font-medium">Mihailo Bozic</p>
                              <p className="text-gray-600">mihailo@migratemate.co</p>
                            </div>
                            
                            <p className="text-gray-600 mb-6">
                              I&apos;ll be reaching out soon to help with the visa side of things.
                            </p>
                            
                            <p className="text-gray-600 mb-8">
                              We&apos;ve got your back, whether it&apos;s questions, paperwork, or just figuring out your options.
                              Keep an eye on your inbox, I&apos;ll be in touch shortly.
                            </p>
                          </>
                        )}
                        
                        <div className="border-t border-gray-200 my-6"></div>
                        
                        <button
                          onClick={handleFinishClick}
                          className="w-full py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition"
                        >
                          Finish
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
              
              <div className="md:w-1/3 mt-8 md:mt-0 flex items-center justify-center">
                <Image src="/empire-state-compressed.jpg" alt="NYC Skyline" width={256} height={192} className="rounded-xl object-cover" />
              </div>
            </div>
          ) : (
            <div className="flex flex-col md:flex-row px-8 pb-8 pt-4">
            </div>
          )}
        </div>
      )}
    </div>
  );
}