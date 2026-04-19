'use client';

import React from 'react';
import { useResumeStore } from '@/store/useResumeStore';

export default function SkillsInput() {
  const skills = useResumeStore((state) => state.data.skills);
  const updateSkills = useResumeStore((state) => state.updateSkills);

  return (
    <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
      <h1 className="text-lg font-semibold mb-4 text-gray-800">Technical Skills</h1>
      <p className="text-md text-gray-500 mb-4">Separate multiple skills with commas (e.g. React, Node.js, Python)</p>
      
      <div className="space-y-4 text-gray-700">
        <div>
          <label className="block text-md font-medium text-gray-700 mb-1">Languages</label>
          <input 
            type="text" placeholder="e.g. JavaScript, C++, Python" 
            value={skills.languages}
            onChange={(e) => updateSkills({ languages: e.target.value })}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500" 
          />
        </div>

        <div>
          <label className="block text-md font-medium text-gray-700 mb-1">Frameworks & Libraries</label>
          <input 
            type="text" placeholder="e.g. React, Next.js, Tailwind CSS" 
            value={skills.frameworks}
            onChange={(e) => updateSkills({ frameworks: e.target.value })}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500" 
          />
        </div>

        <div>
          <label className="block text-md font-medium text-gray-700 mb-1">Tools & Technologies</label>
          <input 
            type="text" placeholder="e.g. Git, Docker, AWS" 
            value={skills.tools}
            onChange={(e) => updateSkills({ tools: e.target.value })}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500" 
          />
        </div>
      </div>
    </div>
  );
}