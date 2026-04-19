'use client';

import React, { useState } from 'react';
import { useResumeStore } from '@/store/useResumeStore';

export default function MagicPaste() {
  const [rawText, setRawText] = useState('');
  const [isParsing, setIsParsing] = useState(false);
  const updatePersonalInfo = useResumeStore((state) => state.updatePersonalInfo);

  const handleMagicPaste = async () => {
    if (!rawText) return;
    setIsParsing(true);
    
    try {
      const response = await fetch('http://127.0.0.1:8000/api/parse-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ raw_text: rawText }),
      });
      
      const parsedData = await response.json();
      
      // Instantly inject the extracted data into your global store!
      if (parsedData.personalInfo) {
        updatePersonalInfo(parsedData.personalInfo);
      }
      
      // Clear the box after successful extraction
      setRawText('');
      
    } catch (error) {
      console.error("Magic paste failed:", error);
    } finally {
      setIsParsing(false);
    }
  };

  return (
    <div className="p-6 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl shadow-sm border border-purple-100 mb-6 relative overflow-hidden">
      {/* Decorative background flair */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
      
      <div className="relative z-10">
        <h3 className="text-lg font-bold text-purple-900 flex items-center gap-2 mb-2">
          ✨ Magic Paste
        </h3>
        <p className="text-sm text-purple-700 mb-4">
          Dump your messy LinkedIn bio, an old resume, or contact info here. Our AI will instantly extract and organize it.
        </p>
        
        <textarea  
  placeholder="e.g., Hi I'm Satyasheel Raman..."
  value={rawText}
  onChange={(e) => setRawText(e.target.value)}
  className="w-full p-3 border border-purple-200 rounded-md h-24
             focus:ring-2 focus:ring-purple-500 focus:outline-none
             text-sm bg-white text-gray-900 mb-3
             placeholder:text-gray-400"
/>
        <button 
          onClick={handleMagicPaste}
          disabled={isParsing || !rawText}
          className="w-full bg-purple-600 text-white font-medium px-4 py-2 rounded-md hover:bg-purple-700 transition-colors disabled:opacity-50 shadow-sm"
        >
          {isParsing ? 'Extracting Data...' : 'Extract & Auto-Fill'}
        </button>
      </div>
    </div>
  );
}