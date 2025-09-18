// App.jsx
import React, { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import ProjectSidebar from "./components/ProjectSidebar";
import CalendarView from "./components/CalendarView";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { TouchBackend } from 'react-dnd-touch-backend';
import { isMobile } from 'react-device-detect';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [projects, setProjects] = useState([
    { id: 'inbox', name: 'Inbox', icon: '📥' },
    { id: 'today', name: 'Today', icon: '📅' },
    { id: 'upcoming', name: 'Upcoming', icon: '⏳' }
  ]);
  const [activeProject, setActiveProject] = useState('inbox');
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [view, setView] = useState("list"); // 'list' or 'calendar'
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    return saved ? JSON.parse(saved) : window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Toggle dark mode
  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Load from localStorage on first render
  useEffect(() => {
    const storedTodos = localStorage.getItem("todos");
    const storedProjects = localStorage.getItem("projects");
    
    if (storedTodos) {
      setTodos(JSON.parse(storedTodos));
    }
    
    if (storedProjects) {
      setProjects(() => {
        const parsed = JSON.parse(storedProjects);
        // Ensure default projects are always present
        const defaultProjects = [
          { id: 'inbox', name: 'Inbox', icon: '📥' },
          { id: 'today', name: 'Today', icon: '📅' },
          { id: 'upcoming', name: 'Upcoming', icon: '⏳' }
        ];
        
        const merged = [...defaultProjects];
        parsed.forEach(p => {
          if (!defaultProjects.some(dp => dp.id === p.id)) {
            merged.push(p);
          }
        });
        
        return merged;
      });
    }
  }, []);

  // Save todos and projects to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
    localStorage.setItem("projects", JSON.stringify(projects.filter(p => !['inbox', 'today', 'upcoming'].includes(p.id))));
  }, [todos, projects]);

  // Add new todo
  const addTodo = (todo) => {
    const newTodo = {
      ...todo,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      projectId: activeProject === 'inbox' ? null : activeProject
    };
    
    setTodos([...todos, newTodo]);
    toast.success("Task added successfully!");
  };

  // Toggle completed
  const toggleTodo = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed, completedAt: !t.completed ? new Date().toISOString() : null } : t
      )
    );
  };

  // Delete task
  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
    toast.info("Task deleted");
  };

  // Edit task
  const editTodo = (id, updates) => {
    setTodos(
      todos.map((t) => 
        t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t
      )
    );
    toast.success("Task updated successfully!");
  };

  // Move task between projects
  const moveTodo = (id, projectId) => {
    setTodos(
      todos.map((t) => 
        t.id === id ? { ...t, projectId } : t
      )
    );
  };

  // Add new project
  const addProject = (name) => {
    const newProject = {
      id: `project-${Date.now()}`,
      name,
      icon: '📁'
    };
    setProjects([...projects, newProject]);
    toast.success(`Project "${name}" created!`);
    return newProject.id;
  };

  // Delete project
  const deleteProject = (id) => {
    if (['inbox', 'today', 'upcoming'].includes(id)) {
      toast.error("Cannot delete default projects");
      return;
    }
    
    // Move todos from this project to Inbox
    setTodos(todos.map(t => 
      t.projectId === id ? { ...t, projectId: null } : t
    ));
    
    setProjects(projects.filter(p => p.id !== id));
    if (activeProject === id) setActiveProject('inbox');
    toast.info("Project deleted");
  };

  // Filtering logic
  const filteredTodos = todos.filter((t) => {
    // Filter by project
    if (activeProject === 'today') {
      const today = new Date().toDateString();
      if (!t.dueDate || new Date(t.dueDate).toDateString() !== today) return false;
    } else if (activeProject === 'upcoming') {
      if (!t.dueDate || new Date(t.dueDate) < new Date()) return false;
    } else if (activeProject !== 'inbox' && t.projectId !== activeProject) {
      return false;
    }
    
    // Filter by status
    if (filter === "completed" && !t.completed) return false;
    if (filter === "pending" && t.completed) return false;
    
    // Filter by search
    if (search && !t.text?.toLowerCase().includes(search.toLowerCase())) return false;
    
    return true;
  });

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
        e.preventDefault();
        document.getElementById('search-input').focus();
      }
      
      if (e.key === 'n' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        document.getElementById('task-input').focus();
      }
      
      if (e.key === 'Escape') {
        const activeElement = document.activeElement;
        if (activeElement.tagName === 'INPUT' || activeElement.tagName === 'TEXTAREA') {
          activeElement.blur();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <DndProvider backend={isMobile ? TouchBackend : HTML5Backend}>
      <div className={`min-h-screen flex transition-colors duration-300 ${darkMode ? 'dark bg-gray-900' : 'bg-gradient-to-br from-indigo-50 via-white to-pink-50'}`}>
        <ProjectSidebar 
          projects={projects}
          activeProject={activeProject}
          setActiveProject={setActiveProject}
          addProject={addProject}
          deleteProject={deleteProject}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />
        
        <div className="flex-1 flex flex-col lg:ml-64">
          <div className="p-6 max-w-5xl w-full mx-auto">
            <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-pink-500 text-transparent bg-clip-text">
                  {projects.find(p => p.id === activeProject)?.name || 'NexTask'}
                </h1>
                <p className="text-gray-500 dark:text-gray-400 mt-1">
                  {filteredTodos.length} task{filteredTodos.length !== 1 ? 's' : ''}
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="flex bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
                  <button 
                    onClick={() => setView('list')}
                    className={`px-4 py-2 text-sm font-medium ${view === 'list' ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-100' : 'text-gray-600 dark:text-gray-300'}`}
                  >
                    List
                  </button>
                  <button 
                    onClick={() => setView('calendar')}
                    className={`px-4 py-2 text-sm font-medium ${view === 'calendar' ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-100' : 'text-gray-600 dark:text-gray-300'}`}
                  >
                    Calendar
                  </button>
                </div>
                
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-2 rounded-lg bg-white dark:bg-gray-800 shadow-sm border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-750"
                  aria-label="Toggle dark mode"
                >
                  {darkMode ? '☀️' : '🌙'}
                </button>
              </div>
            </header>

            {/* Form */}
            <TodoForm addTodo={addTodo} activeProject={activeProject} />

            {/* Search + Filters */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-3">
              <div className="relative w-full md:w-1/2">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-gray-400">🔍</span>
                </div>
                <input
                  id="search-input"
                  type="text"
                  placeholder="Search tasks... (Press / to focus)"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
              </div>
              
              <div className="flex gap-2">
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option value="all">All Tasks</option>
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                </select>
                
                <button 
                  onClick={() => {
                    setSearch('');
                    setFilter('all');
                  }}
                  className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-750 text-gray-600 dark:text-gray-300"
                >
                  Clear
                </button>
              </div>
            </div>

            {/* Content */}
            {view === 'list' ? (
              <TodoList
                todos={filteredTodos}
                toggleTodo={toggleTodo}
                deleteTodo={deleteTodo}
                editTodo={editTodo}
                moveTodo={moveTodo}
                projects={projects}
              />
            ) : (
              <CalendarView 
                todos={filteredTodos}
                toggleTodo={toggleTodo}
                deleteTodo={deleteTodo}
                editTodo={editTodo}
              />
            )}
          </div>
        </div>
        
        <ToastContainer
          position="bottom-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme={darkMode ? "dark" : "light"}
        />
      </div>
    </DndProvider>
  );
}