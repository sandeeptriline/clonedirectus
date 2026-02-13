import React, { useState } from 'react';
import { Sparkles, ChevronRight, X, Send } from 'lucide-react';
import { Badge } from '../ui/badge';

const AIChatButton = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {isExpanded ? (
        <div className="w-[380px] h-[480px] bg-white rounded-xl shadow-2xl border border-gray-200 flex flex-col animate-in slide-in-from-bottom-4 duration-200">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#6644FF]" />
              <span className="font-semibold text-[#172940]">AI Chat</span>
              <Badge className="bg-[#6644FF] text-white text-[10px] h-5 px-1.5">Beta</Badge>
            </div>
            <button
              onClick={() => setIsExpanded(false)}
              className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronRight className="w-4 h-4 text-gray-500 rotate-90" />
            </button>
          </div>

          {/* Chat Content */}
          <div className="flex-1 p-4 overflow-y-auto">
            <div className="text-center text-gray-500 text-sm mt-16">
              <Sparkles className="w-12 h-12 text-[#6644FF]/30 mx-auto mb-3" />
              <p className="font-medium text-gray-600">Start a conversation with AI</p>
              <p className="text-xs text-gray-400 mt-1">Ask anything about Directus</p>
            </div>
          </div>

          {/* Input */}
          <div className="p-3 border-t border-gray-100">
            <div className="relative">
              <input
                type="text"
                placeholder="Ask AI anything..."
                className="w-full h-10 pl-4 pr-12 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#6644FF] focus:border-transparent"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 bg-[#6644FF] rounded-md hover:bg-[#5533EE] transition-colors flex items-center justify-center">
                <Send className="w-3.5 h-3.5 text-white" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsExpanded(true)}
          className="flex items-center gap-2 h-9 px-3 bg-white border border-gray-200 rounded-lg shadow-lg hover:shadow-xl hover:border-[#6644FF]/30 transition-all duration-200 group"
        >
          <Sparkles className="w-4 h-4 text-[#6644FF] group-hover:scale-110 transition-transform" />
          <span className="font-medium text-[#172940] text-sm">AI Chat</span>
          <Badge className="bg-[#6644FF] text-white text-[10px] h-5 px-1.5">Beta</Badge>
        </button>
      )}
    </div>
  );
};

export default AIChatButton;
