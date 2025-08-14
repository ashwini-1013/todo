import { useState } from 'react';
import { updateTodo, deleteTodo } from '../api/api';
import { CheckIcon, PencilIcon, TrashIcon, XMarkIcon, CheckCircleIcon } from '@heroicons/react/24/solid';

const TodoItem = ({ todo, onTodoUpdated, onTodoDeleted }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(todo.title);
  const [editedDescription, setEditedDescription] = useState(todo.description);
  const [isCompleted, setIsCompleted] = useState(todo.completed);

  const handleUpdate = async () => {
    try {
      const updatedTodo = await updateTodo(todo._id, {
        title: editedTitle,
        description: editedDescription,
        completed: isCompleted,
      });
      onTodoUpdated(updatedTodo);
      setIsEditing(false);
    } catch (err) {
      console.error('Error updating todo:', err);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteTodo(todo._id);
      onTodoDeleted(todo._id);
    } catch (err) {
      console.error('Error deleting todo:', err);
    }
  };

  const toggleComplete = async () => {
    const newCompletedStatus = !isCompleted;
    setIsCompleted(newCompletedStatus);
    try {
      const updatedTodo = await updateTodo(todo._id, {
        title: todo.title,
        description: todo.description,
        completed: newCompletedStatus,
      });
      onTodoUpdated(updatedTodo);
    } catch (err) {
      console.error('Error updating todo:', err);
      setIsCompleted(!newCompletedStatus);
    }
  };

  return (
    <div className={`bg-white p-5 rounded-xl shadow-md mb-4 border-l-4 ${isCompleted ? 'border-green-500 opacity-80' : 'border-blue-500'}`}>
      {isEditing ? (
        <div className="space-y-4">
          <input
            type="text"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500"
            autoFocus
          />
          <textarea
            value={editedDescription}
            onChange={(e) => setEditedDescription(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 min-h-[100px]"
          />
          <div className="flex justify-end space-x-3">
            <button
              onClick={() => setIsEditing(false)}
              className="flex items-center px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
            >
              <XMarkIcon className="h-4 w-4 mr-1" />
              Cancel
            </button>
            <button
              onClick={handleUpdate}
              className="flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            >
              <CheckIcon className="h-4 w-4 mr-1" />
              Save
            </button>
          </div>
        </div>
      ) : (
        <div>
          <div className="flex items-start mb-3">
            <button
              onClick={toggleComplete}
              className={`mt-1 mr-3 flex-shrink-0 ${isCompleted ? 'text-green-500' : 'text-gray-300'}`}
            >
              <CheckCircleIcon className="h-6 w-6" />
            </button>
            <div className="flex-grow">
              <h3 className={`text-lg font-medium ${isCompleted ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                {todo.title}
              </h3>
              {todo.description && (
                <p className={`mt-1 ${isCompleted ? 'line-through text-gray-400' : 'text-gray-600'}`}>
                  {todo.description}
                </p>
              )}
            </div>
          </div>
          
          <div className="flex justify-between items-center mt-4">
            <span className="text-xs text-gray-400">
              {new Date(todo.createdAt).toLocaleString()}
            </span>
            <div className="flex space-x-2">
              <button
                onClick={() => setIsEditing(true)}
                className="p-2 text-blue-500 hover:bg-blue-50 rounded-full"
                title="Edit"
              >
                <PencilIcon className="h-5 w-5" />
              </button>
              <button
                onClick={handleDelete}
                className="p-2 text-red-500 hover:bg-red-50 rounded-full"
                title="Delete"
              >
                <TrashIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TodoItem;