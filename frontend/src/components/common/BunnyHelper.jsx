import React, { useState } from 'react';
import { X, ChevronRight, ChevronLeft } from 'lucide-react';
import { Button } from '../ui/button';

const tourSteps = [
  {
    title: "Welcome to Directus!",
    description: "This quick tour will show you the powerful features that make Directus special. Skip anytime or come back later using our helper bubble. Let's explore!",
    image: "/bunny-wave.svg"
  },
  {
    title: "Content Collections",
    description: "Organize your data into collections. Each collection represents a table in your database with customizable fields.",
    image: null
  },
  {
    title: "Files & Assets",
    description: "Upload, organize, and manage your digital assets with built-in image transformations and metadata support.",
    image: null
  }
];

const BunnyHelper = () => {
  const [showTour, setShowTour] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < tourSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowTour(false);
      setCurrentStep(0);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <>
      {/* Bunny Button */}
      <button
        onClick={() => setShowTour(true)}
        className="fixed bottom-6 left-[72px] z-50 w-16 h-16 bg-[#6644FF] rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 flex items-center justify-center group"
      >
        <svg
          className="w-10 h-10 text-white"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M18.5 3.5c-1.5-1-3.5-.5-4.5 1-.5.75-.5 2 0 3 .5 1 1.5 1.5 2.5 1.5s2-.5 2.5-1.5c.5-1 .5-2 0-3-.25-.4-.5-.7-.75-.9l.25-.1z" />
          <path d="M5.5 3.5c1.5-1 3.5-.5 4.5 1 .5.75.5 2 0 3-.5 1-1.5 1.5-2.5 1.5s-2-.5-2.5-1.5c-.5-1-.5-2 0-3 .25-.4.5-.7.75-.9l-.25-.1z" />
          <ellipse cx="12" cy="14" rx="7" ry="6" />
          <circle cx="10" cy="13" r="1" fill="#6644FF" />
          <circle cx="14" cy="13" r="1" fill="#6644FF" />
          <ellipse cx="12" cy="15.5" rx="1.5" ry="1" fill="#FFB6C1" />
        </svg>
      </button>

      {/* Tour Modal */}
      {showTour && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[100] animate-in fade-in duration-200">
          <div className="bg-white rounded-xl shadow-2xl w-[420px] overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Header Image */}
            <div className="h-[140px] bg-gradient-to-br from-[#6644FF] to-[#8B5CF6] flex items-center justify-center">
              <svg
                className="w-20 h-20 text-white"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M18.5 3.5c-1.5-1-3.5-.5-4.5 1-.5.75-.5 2 0 3 .5 1 1.5 1.5 2.5 1.5s2-.5 2.5-1.5c.5-1 .5-2 0-3-.25-.4-.5-.7-.75-.9l.25-.1z" />
                <path d="M5.5 3.5c1.5-1 3.5-.5 4.5 1 .5.75.5 2 0 3-.5 1-1.5 1.5-2.5 1.5s-2-.5-2.5-1.5c-.5-1-.5-2 0-3 .25-.4.5-.7.75-.9l-.25-.1z" />
                <ellipse cx="12" cy="14" rx="7" ry="6" />
                <circle cx="10" cy="13" r="1" fill="#6644FF" />
                <circle cx="14" cy="13" r="1" fill="#6644FF" />
                <ellipse cx="12" cy="15.5" rx="1.5" ry="1" fill="#FFB6C1" />
              </svg>
            </div>

            {/* Content */}
            <div className="p-6">
              <h2 className="text-xl font-bold text-[#172940] mb-3">
                {tourSteps[currentStep].title}
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                {tourSteps[currentStep].description}
              </p>
            </div>

            {/* Footer */}
            <div className="px-6 pb-6 flex items-center justify-between">
              <span className="text-sm text-gray-400">
                {currentStep + 1}/{tourSteps.length}
              </span>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  onClick={() => setShowTour(false)}
                  className="text-gray-600 hover:text-gray-800"
                >
                  Skip Tour
                </Button>
                <a
                  href="https://docs.directus.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-gray-800 text-sm px-3 py-2"
                >
                  Docs
                </a>
                <Button
                  onClick={handleNext}
                  className="bg-[#6644FF] hover:bg-[#5533EE] text-white"
                >
                  {currentStep === tourSteps.length - 1 ? 'Finish' : 'Start Tour'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default BunnyHelper;
