// TodoList.jsx
import React, { useState } from "react";
import { useDrag, useDrop } from 'react-dnd';
import TodoItem from "./TodoItem";

const DraggableTodoItem = ({ todo, index, moveTodo, ...props }) => {
  const [{ isDragging }, drag] = useDrag({
    type: 'TODO_ITEM',
    item: { id: todo.id, index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [, drop] = useDrop({
    accept: 'TODO_ITEM',
    hover: (draggedItem) => {
      if (draggedItem.index !== index) {
        moveTodo(draggedItem.index, index);
        draggedItem.index = index;
      }
    },
  });

  return (
    <div ref={(node) => drag(drop(node))} className={isDragging ? 'opacity-50' : 'opacity-100'}>
      <TodoItem todo={todo} {...props} />
    </div>
  );
};

export default function TodoList({ todos, toggleTodo, deleteTodo, editTodo, moveTodo, projects }) {
  const [editingId, setEditingId] = useState(null);

  const handleMoveTodo = (fromIndex, toIndex) => {
    moveTodo(fromIndex, toIndex);
  };

  if (todos.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-5xl mb-4">🎉</div>
        <h3 className="text-lg font-medium text-gray-500 dark:text-gray-400 mb-1">No tasks here</h3>
        <p className="text-gray-400 dark:text-gray-500">Everything's done or nothing's scheduled yet</p>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {todos.map((todo, index) => (
        <DraggableTodoItem
          key={todo.id}
          todo={todo}
          index={index}
          moveTodo={handleMoveTodo}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
          editTodo={editTodo}
          isEditing={editingId === todo.id}
          setEditingId={setEditingId}
          projects={projects}
        />
      ))}
    </ul>
  );
}