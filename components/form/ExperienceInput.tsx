'use client';

import React, { useState } from 'react';
import { useResumeStore } from '@/store/useResumeStore';

export default function ExperienceInput() {
  // Grab the array and all three functions from the store
  const experienceList = useResumeStore((state) => state.data.experience);
  const updateExperience = useResumeStore((state) => state.updateExperience);
  const addExperience = useResumeStore((state) => state.addExperience);
  const removeExperience = useResumeStore((state) => state.removeExperience);

  const [isOptimizing, setIsOptimizing] = useState<string | null>(null);

  const handleOptimize = async (id: string, currentDescription: string) => {
    if (!currentDescription) return;
    setIsOptimizing(id); // Track which specific block is loading
    
    try {
      const response = await fetch('http://localhost:8000/api/enhance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Find the full block to send to the backend
        body: JSON.stringify(experienceList.find(exp => exp.id === id)),
      });
      
      const data = await response.json();
      if (data.optimized_text) {
        updateExperience(id, { description: data.optimized_text });
      }
    } catch (error) {
      console.error("Failed to optimize:", error);
    } finally {
      setIsOptimizing(null);
    }
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Experience</h3>
        {/* ADD BUTTON */}
        <button 
          onClick={addExperience}
          className="text-sm bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-1.5 rounded-md font-semibold transition-colors"
        >
          + Add Role
        </button>
      </div>
      
      <div className="space-y-8 text-gray-700">
        {/* LOOP THROUGH EVERY EXPERIENCE BLOCK */}
        {experienceList.map((exp, index) => (
          <div key={exp.id} className="relative border border-gray-200 p-4 rounded-lg bg-gray-50/50">
            
            {/* DELETE BUTTON (Only show if there is more than 1 block) */}
            {experienceList.length > 1 && (
              <button 
                onClick={() => removeExperience(exp.id)}
                className="absolute -top-3 -right-3 bg-red-100 text-red-600 hover:bg-red-200 w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm shadow-sm transition-colors"
                title="Remove Experience"
              >
                ✕
              </button>
            )}

            <div className="space-y-4">
              <div className="flex gap-4">
                <input 
                  type="text" placeholder="Company Name" 
                  value={exp.company}
                  onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                  className="w-1/2 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white" 
                />
                <input 
                  type="text" placeholder="Role / Job Title" 
                  value={exp.role}
                  onChange={(e) => updateExperience(exp.id, { role: e.target.value })}
                  className="w-1/2 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white" 
                />
              </div>

              <div className="flex gap-4">
                <input 
                  type="text" placeholder="Location (e.g. Remote, NY)" 
                  value={exp.location}
                  onChange={(e) => updateExperience(exp.id, { location: e.target.value })}
                  className="w-1/3 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white" 
                />
                <input 
                  type="text" placeholder="Start Date" 
                  value={exp.startDate}
                  onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })}
                  className="w-1/3 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white" 
                />
                <input 
                  type="text" placeholder="End Date" 
                  value={exp.endDate}
                  onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })}
                  className="w-1/3 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white" 
                />
              </div>

              <div className="relative">
                <div className="flex justify-between items-end mb-2">
                  <label className="block text-sm font-medium text-gray-700">Description</label>
                  <button 
                    onClick={() => handleOptimize(exp.id, exp.description)}
                    disabled={isOptimizing === exp.id || !exp.description}
                    className="text-xs bg-blue-100 text-blue-700 hover:bg-blue-200 px-3 py-1 rounded-md font-semibold transition-colors disabled:opacity-50 flex items-center gap-1 shadow-sm"
                  >
                    {isOptimizing === exp.id ? '⚡ Rewriting...' : '⚡ AI Rewrite'}
                  </button>
                </div>
                <textarea 
                  placeholder="What did you do? (e.g. built a fast web app using React...)" 
                  value={exp.description}
                  onChange={(e) => updateExperience(exp.id, { description: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-md h-24 focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}