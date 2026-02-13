import React, { useState } from 'react';
import { X, ChevronRight, ChevronLeft } from 'lucide-react';
import { Button } from '../ui/button';

const tourSteps = [
  {
    title: "Welcome to Directus!",
    description: "This quick tour will show you the powerful features that make Directus special. Skip anytime or come back later using our helper bubble. Let's explore!"
  },
  {
    title: "Content Collections",
    description: "Organize your data into collections. Each collection represents a table in your database with customizable fields."
  },
  {
    title: "Files & Assets",
    description: "Upload, organize, and manage your digital assets with built-in image transformations and metadata support."
  },
  {
    title: "Insights",
    description: "Turn your data into clear, actionable insights. Build dashboards that help you understand what's working and what isn't."
  },
  {
    title: "Users",
    description: "Manage your team's access and permissions. Keep your project secure while enabling smooth collaboration."
  },
  {
    title: "Documentation",
    description: "Everything you need to master Directus. Comprehensive guides, best practices, and answers to questions you didn't know you had."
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
        className="fixed bottom-5 left-[68px] z-50 w-14 h-14 bg-[#6644FF] rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 flex items-center justify-center overflow-hidden"
      >
        <svg
          className="w-9 h-9 text-white"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          {/* Bunny ears */}
          <ellipse cx="9" cy="5" rx="2" ry="4" fill="currentColor" />
          <ellipse cx="15" cy="5" rx="2" ry="4" fill="currentColor" />
          {/* Inner ears */}
          <ellipse cx="9" cy="5" rx="1" ry="2.5" fill="#E9E4FF" />
          <ellipse cx="15" cy="5" rx="1" ry="2.5" fill="#E9E4FF" />
          {/* Head */}
          <ellipse cx="12" cy="14" rx="7" ry="6" fill="currentColor" />
          {/* Eyes */}
          <circle cx="10" cy="13" r="1.2" fill="#6644FF" />
          <circle cx="14" cy="13" r="1.2" fill="#6644FF" />
          {/* Nose */}
          <ellipse cx="12" cy="15" rx="1" ry="0.6" fill="#FFB6C1" />
        </svg>
      </button>

      {/* Tour Modal */}
      {showTour && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[100] animate-in fade-in duration-200">
          <div className="bg-white rounded-xl shadow-2xl w-[400px] overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Header Image */}
            <div className="h-[130px] bg-gradient-to-br from-[#6644FF] to-[#8B5CF6] flex items-center justify-center">
              <svg
                className="w-16 h-16 text-white"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <ellipse cx="9" cy="5" rx="2" ry="4" fill="currentColor" />
                <ellipse cx="15" cy="5" rx="2" ry="4" fill="currentColor" />
                <ellipse cx="9" cy="5" rx="1" ry="2.5" fill="#E9E4FF" />
                <ellipse cx="15" cy="5" rx="1" ry="2.5" fill="#E9E4FF" />
                <ellipse cx="12" cy="14" rx="7" ry="6" fill="currentColor" />
                <circle cx="10" cy="13" r="1.2" fill="#6644FF" />
                <circle cx="14" cy="13" r="1.2" fill="#6644FF" />
                <ellipse cx="12" cy="15" rx="1" ry="0.6" fill="#FFB6C1" />
              </svg>
            </div>

            {/* Content */}
            <div className="p-5">
              <h2 className="text-lg font-bold text-[#172940] mb-2">
                {tourSteps[currentStep].title}
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                {tourSteps[currentStep].description}
              </p>
            </div>

            {/* Footer */}
            <div className="px-5 pb-5 flex items-center justify-between">
              <span className="text-xs text-gray-400">
                {currentStep + 1}/{tourSteps.length}
              </span>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowTour(false)}
                  className="text-gray-600 hover:text-gray-800 text-sm h-8"
                >
                  Skip Tour
                </Button>
                <a
                  href="https://docs.directus.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-gray-800 text-sm px-2 py-1"
                >
                  Docs
                </a>
                <Button
                  size="sm"
                  onClick={handleNext}
                  className="bg-[#6644FF] hover:bg-[#5533EE] text-white h-8 px-4 text-sm"
                >
                  {currentStep === 0 ? 'Start Tour' : currentStep === tourSteps.length - 1 ? 'Finish' : 'Next'}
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
