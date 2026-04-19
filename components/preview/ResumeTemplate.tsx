'use client';

import React from 'react';
import { useResumeStore } from '@/store/useResumeStore';

export default function ResumeTemplate() {
  const resumeData = useResumeStore((state) => state.data);
  const { personalInfo, experience, projects, skills, education, achievements, certifications } = resumeData;

  return (
    <div className="bg-white w-full h-full text-gray-900 font-serif p-10 min-h-[29.7cm] text-[11pt] leading-snug">
      
      {/* 1. HEADER */}
      <header className="text-center border-b-[1.5px] border-gray-800 pb-3 mb-4">
        <h1 className="text-3xl font-bold uppercase tracking-wide mb-1">
          {personalInfo.fullName || 'YOUR NAME'}
        </h1>
        <h2 className="text-xl italic text-gray-700 mb-1">
          {personalInfo.jobTitle || 'Target Job Title'}
        </h2>
        <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-[10pt] text-gray-700">
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.email && <span>| {personalInfo.email}</span>}
          {personalInfo.linkedIn && <span>| <a href={personalInfo.linkedIn}>LinkedIn</a></span>}
          {personalInfo.github && <span>| <a href={personalInfo.github}>GitHub</a></span>}
        </div>
      </header>

      {/* 2. PROFESSIONAL SUMMARY */}
      {personalInfo.summary && (
        <section className="mb-4">
          <h2 className="text-[12pt] font-bold uppercase border-b border-gray-300 mb-2 pb-0.5">Professional Summary</h2>
          <p className="text-justify">{personalInfo.summary}</p>
        </section>
      )}

      {/* 3. EXPERIENCE */}
      {experience.length > 0 && experience[0].company !== '' && (
        <section className="mb-4">
          <h2 className="text-[12pt] font-bold uppercase border-b border-gray-300 mb-2 pb-0.5">Experience</h2>
          {experience.map((exp) => (
            <div key={exp.id} className="mb-3">
              <div className="flex justify-between items-baseline font-bold">
                {/* 👇 Fixed: Changed exp.jobTitle to exp.role to match your global store */}
                <span>{exp.role}</span>
                
                {/* Added a quick check so the dash only shows if dates exist */}
                <span className="font-normal text-[10pt]">
                  {exp.startDate} {exp.startDate && exp.endDate ? '–' : ''} {exp.endDate}
                </span>
              </div>
              
              <div className="flex justify-between items-baseline italic mb-1 text-[10.5pt]">
                <span>{exp.company}</span>
                <span>{exp.location}</span>
              </div>
              
              <p className="whitespace-pre-wrap pl-4 text-justify" style={{ textIndent: '-1rem' }}>
                <span className="mr-2">•</span>{exp.description}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* 4. PROJECTS */}
      {projects.length > 0 && projects[0].title !== '' && (
        <section className="mb-4">
          <h2 className="text-[12pt] font-bold uppercase border-b border-gray-300 mb-2 pb-0.5">Projects</h2>
          {projects.map((proj) => (
            <div key={proj.id} className="mb-3">
              <div className="flex justify-between items-baseline font-bold">
                <span>
                  {proj.title} {proj.link && <span className="font-normal text-[10pt] italic">| {proj.link}</span>}
                </span>
                <span className="font-normal text-[10pt]">{proj.startDate} – {proj.endDate}</span>
              </div>
              <div className="italic text-[10.5pt] mb-1">
                Tech Stack: {proj.techStack}
              </div>
              <p className="whitespace-pre-wrap pl-4 text-justify" style={{ textIndent: '-1rem' }}>
                <span className="mr-2">•</span>{proj.description}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* 5. SKILLS */}
      {(skills.languages || skills.frameworks || skills.tools) && (
        <section className="mb-4">
          <h2 className="text-[12pt] font-bold uppercase border-b border-gray-300 mb-2 pb-0.5">Technical Skills</h2>
          <div className="space-y-1">
            {skills.languages && <p><span className="font-bold">Languages:</span> {skills.languages}</p>}
            {skills.frameworks && <p><span className="font-bold">Frameworks/Libraries:</span> {skills.frameworks}</p>}
            {skills.tools && <p><span className="font-bold">Tools/Technologies:</span> {skills.tools}</p>}
          </div>
        </section>
      )}

      {/* 6. EDUCATION */}
      {education.length > 0 && education[0].degree !== '' && (
        <section className="mb-4">
          <h2 className="text-[12pt] font-bold uppercase border-b border-gray-300 mb-2 pb-0.5">Education</h2>
          {education.map((edu) => (
            <div key={edu.id} className="mb-2">
              <div className="flex justify-between items-baseline font-bold">
                <span>{edu.degree}</span>
                <span className="font-normal text-[10pt]">{edu.startYear} – {edu.endYear}</span>
              </div>
              <div className="flex justify-between items-baseline italic text-[10.5pt]">
                <span>{edu.college}</span>
                <span>{edu.score && `Score: ${edu.score}`}</span>
              </div>
            </div>
          ))}
        </section>
      )}

    </div>
  );
}