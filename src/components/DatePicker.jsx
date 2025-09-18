// DatePicker.jsx
import React from "react";

export default function DatePicker({ dueDate, setDueDate }) {
  const today = new Date().toISOString().split("T")[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];
  const nextWeek = new Date(Date.now() + 7 * 86400000).toISOString().split("T")[0];

  const quickOptions = [
    { label: "Today", value: today },
    { label: "Tomorrow", value: tomorrow },
    { label: "Next week", value: nextWeek },
  ];

  return (
    <div className="relative">
      {/* Quick select buttons */}
      <div className="flex gap-2 mb-2">
        {quickOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => setDueDate(option.value)}
            className="px-2.5 py-1 text-xs bg-gray-100 hover:bg-gray-200 
                       dark:bg-gray-700 dark:hover:bg-gray-600 
                       rounded-lg transition-colors"
          >
            {option.label}
          </button>
        ))}
      </div>

      {/* Date picker input */}
      <div className="flex items-center gap-2">
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="flex-1 px-3 py-1.5 border border-gray-200 
                     dark:border-gray-700 rounded-lg 
                     focus:ring-2 focus:ring-indigo-400 
                     focus:border-transparent 
                     bg-white dark:bg-gray-800 
                     text-gray-900 dark:text-white"
          min={today}
        />

        {/* Clear button */}
        {dueDate && (
          <button
            type="button"
            onClick={() => setDueDate("")}
            className="p-1.5 text-gray-400 hover:text-red-500 
                       rounded-full hover:bg-gray-100 
                       dark:hover:bg-gray-700"
            aria-label="Clear date"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
}
