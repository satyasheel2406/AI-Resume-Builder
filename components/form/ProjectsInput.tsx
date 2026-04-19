'use client';

import React from 'react';
import { useResumeStore } from '@/store/useResumeStore';

export default function ProjectsInput() {
  const projectsList = useResumeStore((state) => state.data.projects);
  const updateProject = useResumeStore((state) => state.updateProject);
  const addProject = useResumeStore((state) => state.addProject);
  const removeProject = useResumeStore((state) => state.removeProject);

  return (
    <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Projects</h3>
        <button 
          onClick={addProject}
          className="text-sm bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-1.5 rounded-md font-semibold transition-colors"
        >
          + Add Project
        </button>
      </div>
      
      <div className="space-y-8 text-gray-700">
        {projectsList.map((project, index) => (
          <div key={project.id} className="relative border border-gray-200 p-4 rounded-lg bg-gray-50/50">
            
            {projectsList.length > 1 && (
              <button 
                onClick={() => removeProject(project.id)}
                className="absolute -top-3 -right-3 bg-red-100 text-red-600 hover:bg-red-200 w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm shadow-sm transition-colors"
                title="Remove Project"
              >
                ✕
              </button>
            )}

            <div className="space-y-4">
              <div className="flex gap-4">
                <input 
                  type="text" placeholder="Project Title" 
                  value={project.title}
                  onChange={(e) => updateProject(project.id, { title: e.target.value })}
                  className="w-1/2 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white" 
                />
                <input 
                  type="text" placeholder="Live Link / GitHub" 
                  value={project.link}
                  onChange={(e) => updateProject(project.id, { link: e.target.value })}
                  className="w-1/2 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white" 
                />
              </div>

              <input 
                type="text" placeholder="Tech Stack (e.g. React, Node.js, MongoDB)" 
                value={project.techStack}
                onChange={(e) => updateProject(project.id, { techStack: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white" 
              />

              <div className="flex gap-4">
                <input 
                  type="text" placeholder="Start Date" 
                  value={project.startDate}
                  onChange={(e) => updateProject(project.id, { startDate: e.target.value })}
                  className="w-1/2 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white" 
                />
                <input 
                  type="text" placeholder="End Date" 
                  value={project.endDate}
                  onChange={(e) => updateProject(project.id, { endDate: e.target.value })}
                  className="w-1/2 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white" 
                />
              </div>

              <textarea 
                placeholder="Describe the project and your contributions..." 
                value={project.description}
                onChange={(e) => updateProject(project.id, { description: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md h-24 focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}