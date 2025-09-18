// TodoItem.jsx
import React, { useState } from "react";

export default function TodoItem({ 
  todo, 
  toggleTodo, 
  deleteTodo, 
  editTodo, 
  isEditing, 
  setEditingId, 
  projects 
}) {
  const [editText, setEditText] = useState(todo.text);
  const [editPriority, setEditPriority] = useState(todo.priority || "medium");
  const [editDueDate, setEditDueDate] = useState(todo.dueDate || "");
  const [editDescription, setEditDescription] = useState(todo.description || "");
  const [editProject, setEditProject] = useState(todo.projectId || "");

  const handleSave = () => {
    editTodo(todo.id, {
      text: editText.trim(),
      priority: editPriority,
      dueDate: editDueDate,
      description: editDescription.trim(),
      projectId: editProject
    });
    setEditingId(null);
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setEditPriority(todo.priority || "medium");
    setEditDueDate(todo.dueDate || "");
    setEditDescription(todo.description || "");
    setEditProject(todo.projectId || "");
    setEditingId(null);
  };

  const priorityColors = {
    high: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-100",
    medium: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-100",
    low: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-100",
    none: "bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-100"
  };

  const priorityEmojis = {
    high: "🔥",
    medium: "⚠️",
    low: "💤",
    none: "🔸"
  };

  if (isEditing) {
    return (
      <li className="bg-white dark:bg-gray-800 border border-indigo-200 dark:border-indigo-800 rounded-lg shadow-sm p-4 mb-3">
        <div className="space-y-3">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-medium"
            autoFocus
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSave();
              if (e.key === 'Escape') handleCancel();
            }}
          />
          
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            placeholder="Add description..."
            rows={2}
            className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Priority</label>
              <select
                value={editPriority}
                onChange={(e) => setEditPriority(e.target.value)}
                className="w-full px-3 py-1.5 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
                <option value="none">None</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Due Date</label>
              <input
                type="date"
                value={editDueDate}
                onChange={(e) => setEditDueDate(e.target.value)}
                className="w-full px-3 py-1.5 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Project</label>
            <select
              value={editProject}
              onChange={(e) => setEditProject(e.target.value)}
              className="w-full px-3 py-1.5 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            >
              <option value="">Inbox</option>
              {projects.filter(p => !['today', 'upcoming'].includes(p.id)).map(project => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>
          </div>
          
          <div className="flex justify-end gap-2 pt-2">
            <button
              onClick={handleCancel}
              className="px-3 py-1.5 bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300 rounded-lg text-sm hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700 transition-colors"
            >
              Save
            </button>
          </div>
        </div>
      </li>
    );
  }

  return (
    <li className={`flex items-start p-4 border rounded-lg shadow-sm transition-all duration-200 ${
      todo.completed 
        ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800/50' 
        : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700'
    }`}>
      <button
        onClick={() => toggleTodo(todo.id)}
        className={`flex-shrink-0 w-5 h-5 rounded-full border-2 mt-0.5 flex items-center justify-center ${
          todo.completed
            ? 'bg-indigo-600 border-indigo-600 text-white'
            : 'border-gray-300 dark:border-gray-600 hover:border-indigo-400'
        }`}
        aria-label={todo.completed ? "Mark as incomplete" : "Mark as complete"}
      >
        {todo.completed && '✓'}
      </button>
      
      <div className="flex-1 ml-3 min-w-0">
        <div 
          onClick={() => toggleTodo(todo.id)}
          className={`cursor-pointer ${todo.completed ? 'line-through text-gray-500 dark:text-gray-500' : 'text-gray-900 dark:text-white'}`}
        >
          {todo.text}
        </div>
        
        {todo.description && (
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 whitespace-pre-wrap">
            {todo.description}
          </p>
        )}
        
        <div className="flex flex-wrap items-center gap-2 mt-2">
          {todo.priority && todo.priority !== 'none' && (
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${priorityColors[todo.priority]}`}>
              {priorityEmojis[todo.priority]} {todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1)}
            </span>
          )}
          
          {todo.dueDate && (
            <span className={`px-2 py-0.5 rounded-full text-xs ${
              new Date(todo.dueDate) < new Date() && !todo.completed
                ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-100'
                : 'bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-100'
            }`}>
              📅 {new Date(todo.dueDate).toLocaleDateString()}
            </span>
          )}
          
          {todo.projectId && projects.find(p => p.id === todo.projectId) && (
            <span className="px-2 py-0.5 rounded-full text-xs bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-100">
              {projects.find(p => p.id === todo.projectId)?.icon} {projects.find(p => p.id === todo.projectId)?.name}
            </span>
          )}
        </div>
      </div>
      
      <div className="flex gap-2 ml-3">
        <button
          onClick={() => setEditingId(todo.id)}
          className="p-1.5 text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          aria-label="Edit task"
        >
          ✏️
        </button>
        <button
          onClick={() => deleteTodo(todo.id)}
          className="p-1.5 text-gray-400 hover:text-red-600 dark:hover:text-red-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          aria-label="Delete task"
        >
          🗑️
        </button>
      </div>
    </li>
  );
}