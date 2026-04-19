'use client';

import React from 'react';
import { useResumeStore } from '@/store/useResumeStore';

export default function EducationInput() {
  const educationList = useResumeStore((state) => state.data.education);
  const updateEducation = useResumeStore((state) => state.updateEducation);
  const addEducation = useResumeStore((state) => state.addEducation);
  const removeEducation = useResumeStore((state) => state.removeEducation);

  return (
    <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Education</h3>
        <button 
          onClick={addEducation}
          className="text-sm bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-1.5 rounded-md font-semibold transition-colors"
        >
          + Add Education
        </button>
      </div>
      
      <div className="space-y-6 text-gray-700">
        {educationList.map((education, index) => (
          <div key={education.id} className="relative border border-gray-200 p-4 rounded-lg bg-gray-50/50">
            
            {educationList.length > 1 && (
              <button 
                onClick={() => removeEducation(education.id)}
                className="absolute -top-3 -right-3 bg-red-100 text-red-600 hover:bg-red-200 w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm shadow-sm transition-colors"
                title="Remove Education"
              >
                ✕
              </button>
            )}

            <div className="space-y-4">
              <input 
                type="text" placeholder="Degree (e.g. B.Tech Computer Science)" 
                value={education.degree}
                onChange={(e) => updateEducation(education.id, { degree: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white" 
              />
              <input 
                type="text" placeholder="College / University Name" 
                value={education.college}
                onChange={(e) => updateEducation(education.id, { college: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white" 
              />
              
              <div className="flex gap-4">
                <input 
                  type="text" placeholder="Start Year (e.g. 2021)" 
                  value={education.startYear}
                  onChange={(e) => updateEducation(education.id, { startYear: e.target.value })}
                  className="w-1/3 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white" 
                />
                <input 
                  type="text" placeholder="End Year (e.g. 2025)" 
                  value={education.endYear}
                  onChange={(e) => updateEducation(education.id, { endYear: e.target.value })}
                  className="w-1/3 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white" 
                />
                <input 
                  type="text" placeholder="CGPA / Percentage" 
                  value={education.score}
                  onChange={(e) => updateEducation(education.id, { score: e.target.value })}
                  className="w-1/3 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white" 
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}