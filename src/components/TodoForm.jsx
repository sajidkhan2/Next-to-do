// TodoForm.jsx
import React, { useState } from "react";
import PrioritySelector from "./PrioritySelector";
import DatePicker from "./DatePicker";
import RecurrenceSelector from "./RecurrenceSelector";

export default function TodoForm({ addTodo }) {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const [recurrence, setRecurrence] = useState("none");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text.trim()) return;

    const newTodo = {
      text: text.trim(),
      completed: false,
      priority,
      dueDate: dueDate || null,
      recurrence,
      description: description.trim() || null
    };

    addTodo(newTodo);

    // Reset form but keep advanced options open if they were used
    setText("");
    setPriority("medium");
    if (!dueDate) setDueDate("");
    if (recurrence !== "none") setRecurrence("none");
    if (description) setDescription("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-8 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4"
    >
      <div className="flex flex-col md:flex-row gap-3 mb-3">
        <input
          id="task-input"
          type="text"
          placeholder="What needs to be done? (Ctrl+N)"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="flex-1 px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          required
          autoComplete="off"
        />
        <button
          type="submit"
          className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-pink-500 text-white rounded-lg shadow hover:opacity-90 font-medium flex items-center justify-center gap-2"
        >
          <span>Add Task</span>
          <span>➕</span>
        </button>
      </div>
      
      <div className={`overflow-hidden transition-all duration-300 ${showAdvanced ? 'max-h-96' : 'max-h-0'}`}>
        <div className="pt-3 border-t border-gray-100 dark:border-gray-700 grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Priority</label>
            <PrioritySelector priority={priority} setPriority={setPriority} />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Due Date</label>
            <DatePicker dueDate={dueDate} setDueDate={setDueDate} />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Recurrence</label>
            <RecurrenceSelector recurrence={recurrence} setRecurrence={setRecurrence} />
          </div>
          
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add details..."
              rows={2}
              className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />
          </div>
        </div>
      </div>
      
      <button
        type="button"
        onClick={() => setShowAdvanced(!showAdvanced)}
        className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 mt-2 flex items-center"
      >
        {showAdvanced ? 'Hide options' : 'Show options'}
        <span className="ml-1 transform transition-transform duration-300">{showAdvanced ? '▲' : '▼'}</span>
      </button>
    </form>
  );
}