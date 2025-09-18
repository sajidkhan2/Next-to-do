// ProjectSidebar.jsx
import React, { useState } from "react";

export default function ProjectSidebar({ 
  projects, 
  activeProject, 
  setActiveProject, 
  addProject, 
  deleteProject,
  darkMode,
  setDarkMode
}) {
  const [showAddProject, setShowAddProject] = useState(false);
  const [newProjectName, setNewProjectName] = useState("");

  const handleAddProject = (e) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;
    
    const newId = addProject(newProjectName.trim());
    setActiveProject(newId);
    setNewProjectName("");
    setShowAddProject(false);
  };

  return (
    <div className="fixed inset-y-0 left-0 z-10 w-64 bg-white dark:bg-gray-800 shadow-lg transform lg:translate-x-0 transition-transform duration-300 ease-in-out flex flex-col border-r border-gray-200 dark:border-gray-700">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
          <span>📋</span>
          <span>NexTask</span>
        </h2>
      </div>
      
      <nav className="flex-1 overflow-y-auto py-4 px-2">
        <div className="space-y-1">
          {projects.map((project) => (
            <button
              key={project.id}
              onClick={() => setActiveProject(project.id)}
              className={`w-full flex items-center px-3 py-2 rounded-lg text-left transition-colors duration-200 ${
                activeProject === project.id
                  ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-100'
                  : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
              }`}
            >
              <span className="mr-3">{project.icon}</span>
              <span className="flex-1 truncate">{project.name}</span>
              
              {!['inbox', 'today', 'upcoming'].includes(project.id) && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteProject(project.id);
                  }}
                  className="ml-2 p-1 text-gray-400 hover:text-red-500 rounded-full"
                  aria-label={`Delete ${project.name}`}
                >
                  ×
                </button>
              )}
            </button>
          ))}
        </div>
        
        <div className="mt-6">
          {showAddProject ? (
            <form onSubmit={handleAddProject} className="px-3">
              <input
                type="text"
                value={newProjectName}
                onChange={(e) => setNewProjectName(e.target.value)}
                placeholder="Project name"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white mb-2"
                autoFocus
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-sm"
                >
                  Add
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddProject(false)}
                  className="px-3 py-1 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg text-sm"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <button
              onClick={() => setShowAddProject(true)}
              className="w-full flex items-center px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
            >
              <span className="mr-3">+</span>
              <span>Add Project</span>
            </button>
          )}
        </div>
      </nav>
      
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
        >
          <span>Dark Mode</span>
          <div className="w-10 h-5 bg-gray-300 dark:bg-indigo-600 rounded-full relative">
            <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform duration-300 ${darkMode ? 'transform translate-x-5' : 'transform translate-x-0.5'}`}></div>
          </div>
        </button>
      </div>
    </div>
  );
}