'use client';

import React, { useState } from 'react';
import { useResumeStore } from '@/store/useResumeStore';

export default function ATSScanner() {
  const resumeData = useResumeStore((state) => state.data);
  const [jobDescription, setJobDescription] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [results, setResults] = useState<{score: number, missing: string[]} | null>(null);

  const handleScan = async () => {
    if (!jobDescription) return;
    setIsScanning(true);
    
    try {
      // Compile all the user's resume text into one string to scan
      const fullResumeText = `
        ${resumeData.personalInfo.summary}
        ${resumeData.skills.languages} ${resumeData.skills.frameworks} ${resumeData.skills.tools}
        ${resumeData.experience.map(e => e.role + " " + e.description).join(' ')}
        ${resumeData.projects.map(p => p.techStack + " " + p.description).join(' ')}
      `;
       
      const response = await fetch('http://127.0.0.1:8000/api/ats-score', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          job_description: jobDescription,
          resume_text: fullResumeText 
        }),
      });
      
      const data = await response.json();
      setResults({ score: data.score, missing: data.missing_keywords });
    } catch (error) {
      console.error("Scan failed:", error);
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="p-6 bg-blue-50 rounded-xl shadow-sm border border-blue-100 mb-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-blue-900 flex items-center gap-2">
          🤖 ATS Match Maker
        </h3>
        {results && (
          <div className={`px-3 py-1 rounded-full font-bold text-sm ${results.score > 70 ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
            Match: {results.score}%
          </div>
        )}
      </div>
      
      <div className="space-y-3">
  <textarea 
  placeholder="Paste the Job Description here to check how well your resume matches..." 
  value={jobDescription}
  onChange={(e) => setJobDescription(e.target.value)}
  className="w-full p-3 border border-blue-200 rounded-md h-24 
             focus:ring-2 focus:ring-blue-500 focus:outline-none 
             text-sm bg-white text-gray-900 mb-3
             placeholder:text-gray-500"
/>
        <button 
          onClick={handleScan}
          disabled={isScanning || !jobDescription}
          className="w-full bg-blue-600 text-white font-medium px-4 py-2 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          {isScanning ? 'Scanning algorithms...' : 'Scan Resume vs Job Description'}
        </button>

        {/* Display Missing Keywords */}
        {results && results.missing.length > 0 && (
          <div className="mt-4 p-3 bg-white rounded-md border border-red-100">
            <h4 className="text-xs font-bold text-red-600 uppercase mb-2">Missing Keywords to Add:</h4>
            <div className="flex flex-wrap gap-2">
              {results.missing.map((word, i) => (
                <span key={i} className="bg-red-50 text-red-700 px-2 py-1 text-xs rounded border border-red-100">
                  {word}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}