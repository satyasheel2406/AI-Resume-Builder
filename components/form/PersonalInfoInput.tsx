'use client';

import React, { useState } from 'react';
import { useResumeStore } from '@/store/useResumeStore';

export default function PersonalInfoInput() {
  const personalInfo = useResumeStore((state) => state.data.personalInfo);
  const experience = useResumeStore((state) => state.data.experience); // <-- Grab experience for the AI to read
  const updatePersonalInfo = useResumeStore((state) => state.updatePersonalInfo);
  
  // State for the AI loading spinner
  const [isGenerating, setIsGenerating] = useState(false);

  // The function to call FastAPI
  const handleAutoSummary = async () => {
    setIsGenerating(true);
    try {
      // Mash all their experience descriptions into one big string for the AI to read
      const allExperienceText = experience
        .filter(exp => exp.company || exp.description) // Only grab non-empty blocks
        .map(exp => `${exp.role} at ${exp.company}: ${exp.description}`)
        .join('. ');

      const response = await fetch(`http://127.0.0.1:8000/api/summary`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          job_title: personalInfo.jobTitle || 'Professional',
          experience_text: allExperienceText 
        }),
      });
      
      if (!response.ok) throw new Error("Backend failed to generate summary");
      
      const data = await response.json();
      if (data.summary) {
        updatePersonalInfo({ summary: data.summary });
      }
    } catch (error) {
      console.error("Failed to generate summary:", error);
      alert("Make sure your FastAPI server is running!");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">Personal Details</h3>
      
      <div className="space-y-4 text-gray-700">
        <input 
          type="text" 
          placeholder="Full Name" 
          value={personalInfo.fullName}
          onChange={(e) => updatePersonalInfo({ fullName: e.target.value })}
          className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none" 
        />
        
        <input 
          type="text" 
          placeholder="Target Job Title (e.g. Full-Stack Developer)" 
          value={personalInfo.jobTitle}
          onChange={(e) => updatePersonalInfo({ jobTitle: e.target.value })}
          className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none" 
        />

        <div className="flex gap-4">
          <input 
            type="email" 
            placeholder="Email Address" 
            value={personalInfo.email}
            onChange={(e) => updatePersonalInfo({ email: e.target.value })}
            className="w-1/2 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none" 
          />
          <input 
            type="text" 
            placeholder="Phone Number" 
            value={personalInfo.phone}
            onChange={(e) => updatePersonalInfo({ phone: e.target.value })}
            className="w-1/2 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none" 
          />
        </div>

        <div className="flex gap-4">
          <input 
            type="text" 
            placeholder="LinkedIn URL" 
            value={personalInfo.linkedIn}
            onChange={(e) => updatePersonalInfo({ linkedIn: e.target.value })}
            className="w-1/2 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none" 
          />
          <input 
            type="text" 
            placeholder="GitHub URL" 
            value={personalInfo.github}
            onChange={(e) => updatePersonalInfo({ github: e.target.value })}
            className="w-1/2 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none" 
          />
        </div>

        {/* 👇 NEW: AI Auto-Summary Section 👇 */}
        <div className="relative pt-2">
          <div className="flex justify-between items-end mb-2">
            <label className="block text-sm font-medium text-gray-700">Professional Summary</label>
            <button 
              onClick={handleAutoSummary}
              disabled={isGenerating}
              className="text-xs bg-purple-100 text-purple-700 hover:bg-purple-200 px-3 py-1.5 rounded-md font-semibold transition-colors disabled:opacity-50 flex items-center gap-1 shadow-sm"
            >
              {isGenerating ? '✨ Thinking...' : '✨ Auto-Write Summary'}
            </button>
          </div>
          <textarea 
            placeholder="Professional Summary..." 
            value={personalInfo.summary}
            onChange={(e) => updatePersonalInfo({ summary: e.target.value })}
            className="w-full p-2 border border-gray-300 rounded-md h-32 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

      </div>
    </div>
  );
}