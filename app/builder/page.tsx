'use client';

import React, { useRef } from 'react';
import MagicPaste from '@/components/form/MagicPaste';
import ATSScanner from '@/components/form/ATSScanner';
import PersonalInfoInput from '@/components/form/PersonalInfoInput';
import ExperienceInput from '@/components/form/ExperienceInput';
import EducationInput from '@/components/form/EducationInput';
import ProjectsInput from '@/components/form/ProjectsInput';
import SkillsInput from '@/components/form/SkillsInput'; // <-- 1. Import it
import ResumeTemplate from '@/components/preview/ResumeTemplate';
import PDFExportBtn from '@/components/preview/PDFExportBtn';

export default function BuilderPage() {
  const resumeRef = useRef<HTMLDivElement>(null);

  return (
    <div className="flex h-screen w-full bg-gray-50 font-sans">
      
      {/* Left Column: Form Inputs */}
      <div className="w-1/2 p-8 overflow-y-auto border-r border-gray-200 bg-white custom-scrollbar">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Resume Details</h1>
        
        {/* Stack ALL your forms here! */}
        <div className="space-y-6 pb-20"> 
          <MagicPaste />
          <ATSScanner />
          <PersonalInfoInput />
          <ExperienceInput />
          <ProjectsInput />
          <SkillsInput /> {/* <-- 2. Add it to the stack */}
          <EducationInput />
        </div>
      </div>

      {/* Right Column: Live PDF Preview */}
      <div className="w-1/2 p-8 bg-gray-200 overflow-y-auto flex justify-center items-start relative">
        <PDFExportBtn contentRef={resumeRef} />
        
        <div 
          ref={resumeRef}
          className="w-full max-w-[21cm] min-h-[29.7cm] bg-white shadow-2xl rounded-sm ring-1 ring-gray-900/5 overflow-hidden"
        >
          <ResumeTemplate />
        </div>
      </div>
      
    </div>
  );
}