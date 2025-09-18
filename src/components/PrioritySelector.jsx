// PrioritySelector.jsx
import React from "react";

export default function PrioritySelector({ priority, setPriority }) {
  const priorityOptions = [
    { value: "high", label: "High", color: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-100", emoji: "🔥" },
    { value: "medium", label: "Medium", color: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-100", emoji: "⚠️" },
    { value: "low", label: "Low", color: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-100", emoji: "💤" },
    { value: "none", label: "None", color: "bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-100", emoji: "🔸" }
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {priorityOptions.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => setPriority(option.value)}
          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all flex items-center gap-1.5 ${
            priority === option.value
              ? `${option.color} ring-2 ring-opacity-50 ring-current`
              : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
          }`}
        >
          <span>{option.emoji}</span>
          <span>{option.label}</span>
        </button>
      ))}
    </div>
  );
}