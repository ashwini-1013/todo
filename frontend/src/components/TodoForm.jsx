import { useState } from 'react';
import { createTodo } from '../api/api';
import { PlusCircleIcon } from '@heroicons/react/24/solid';

const TodoForm = ({ onTodoAdded }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    try {
      const newTodo = await createTodo({ title, description });
      onTodoAdded(newTodo);
      setTitle('');
      setDescription('');
    } catch (err) {
      console.error('Error creating todo:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full mb-8">
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl shadow-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
          <PlusCircleIcon className="h-6 w-6 text-blue-500 mr-2" />
          Add New Task
        </h2>
        
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Task Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            placeholder="What needs to be done?"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description <span className="text-gray-400">(optional)</span>
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all min-h-[100px]"
            placeholder="Add some details..."
          />
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-6 rounded-lg font-medium hover:shadow-lg transition-all flex items-center justify-center"
        >
          <PlusCircleIcon className="h-5 w-5 mr-2" />
          Add Task
        </button>
      </div>
    </form>
  );
};

export default TodoForm;