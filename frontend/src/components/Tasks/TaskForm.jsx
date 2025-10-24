import React, { useState } from 'react';
import { useTask } from '../../context/TaskContext';
import { PlusIcon } from '@heroicons/react/24/outline';

const TaskForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: ''
  });
  const [loading, setLoading] = useState(false);
  const { createTask } = useTask();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const result = await createTask(formData);
    
    if (result.success) {
      setFormData({
        title: '',
        description: '',
        priority: 'medium',
        dueDate: ''
      });
    }
    
    setLoading(false);
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm shadow-2xl rounded-2xl p-6 border border-gray-200/50 sticky top-24">
      <div className="flex items-center space-x-3 mb-6">
        <div className="relative">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg transform hover:scale-110 hover:rotate-3 transition-all duration-300">
            <PlusIcon className="h-6 w-6 text-white" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 rounded-xl blur opacity-50"></div>
        </div>
        <div>
          <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Create New Task</h2>
          <p className="text-xs text-gray-500 font-medium">Add a task to your list</p>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
            <span className="mr-2">📝</span> Task Title
          </label>
          <input
            type="text"
            id="title"
            name="title"
            required
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 bg-white/80 hover:bg-white hover:border-blue-400"
            placeholder="What needs to be done?"
            value={formData.title}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
            <span className="mr-2">📄</span> Description
          </label>
          <textarea
            id="description"
            name="description"
            required
            rows={4}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 bg-white/80 hover:bg-white hover:border-blue-400 resize-none"
            placeholder="Add details about your task..."
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="priority" className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
              <span className="mr-2">⚡</span> Priority
            </label>
            <select
              id="priority"
              name="priority"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 bg-white/80 hover:bg-white cursor-pointer hover:border-blue-400"
              value={formData.priority}
              onChange={handleChange}
            >
              <option value="low">🟢 Low</option>
              <option value="medium">🟡 Medium</option>
              <option value="high">🔴 High</option>
            </select>
          </div>

          <div>
            <label htmlFor="dueDate" className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
              <span className="mr-2">📅</span> Due Date
            </label>
            <input
              type="date"
              id="dueDate"
              name="dueDate"
              required
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 bg-white/80 hover:bg-white hover:border-blue-400"
              value={formData.dueDate}
              onChange={handleChange}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full flex justify-center items-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg text-sm font-bold text-white bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-600 hover:from-blue-600 hover:via-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] hover:shadow-2xl"
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2"></div>
              <span>Creating...</span>
            </>
          ) : (
            <>
              <PlusIcon className="h-5 w-5 mr-2" />
              <span>Create Task</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default TaskForm;