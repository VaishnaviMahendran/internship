import React, { useState } from 'react';
import { useTask } from '../../context/TaskContext';
import { 
  PencilIcon, 
  TrashIcon, 
  CheckCircleIcon, 
  XCircleIcon,
  ChevronDownIcon,
  ChevronUpIcon
} from '@heroicons/react/24/outline';

const TaskItem = ({ task }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: task.title,
    description: task.description,
    priority: task.priority,
    dueDate: task.dueDate.split('T')[0]
  });
  const [loading, setLoading] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showCompletionCelebration, setShowCompletionCelebration] = useState(false);
  const { updateTask, deleteTask } = useTask();

  const handleEdit = async () => {
    setLoading(true);
    const result = await updateTask(task._id, editData);
    if (result.success) {
      setIsEditing(false);
    }
    setLoading(false);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      await deleteTask(task._id);
    }
  };

  const handleToggleComplete = async () => {
    setLoading(true);
    const wasCompleted = task.completed;
    await updateTask(task._id, { completed: !task.completed });
    setLoading(false);
    
    // Show celebration animation when marking as complete (not when uncompleting)
    if (!wasCompleted) {
      setShowCompletionCelebration(true);
      setTimeout(() => setShowCompletionCelebration(false), 3000);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className={`group bg-white/80 backdrop-blur-sm rounded-xl shadow-md border border-gray-200/50 p-5 transition-all duration-300 hover:shadow-2xl hover:border-indigo-200 transform hover:-translate-y-1 relative overflow-hidden ${
      task.completed ? 'opacity-70 hover:opacity-90' : ''
    }`}>
      {/* Completion Celebration */}
      {showCompletionCelebration && (
        <div className="absolute inset-0 pointer-events-none z-50 flex items-center justify-center">
          <div className="animate-celebration-bounce">
            <div className="relative">
              {/* Success checkmark with glow */}
              <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-2xl animate-scale-in">
                <CheckCircleIcon className="h-16 w-16 text-white" strokeWidth={2.5} />
              </div>
              {/* Glow effect */}
              <div className="absolute inset-0 w-24 h-24 bg-green-400 rounded-full blur-xl opacity-50 animate-pulse"></div>
              {/* Celebration text */}
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                <span className="text-lg font-bold text-green-600 animate-bounce">✨ Completed! ✨</span>
              </div>
            </div>
          </div>
          {/* Confetti particles */}
          <div className="absolute top-0 left-1/4 w-3 h-3 bg-yellow-400 rounded-full animate-confetti-1"></div>
          <div className="absolute top-0 left-1/2 w-3 h-3 bg-blue-400 rounded-full animate-confetti-2"></div>
          <div className="absolute top-0 right-1/4 w-3 h-3 bg-pink-400 rounded-full animate-confetti-3"></div>
          <div className="absolute top-0 left-1/3 w-2 h-2 bg-purple-400 rounded-full animate-confetti-4"></div>
          <div className="absolute top-0 right-1/3 w-2 h-2 bg-green-400 rounded-full animate-confetti-5"></div>
        </div>
      )}
      {isEditing ? (
        <div className="space-y-4 animate-fadeIn">
          <input
            type="text"
            value={editData.title}
            onChange={(e) => setEditData({ ...editData, title: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/80"
            placeholder="Task title"
          />
          <textarea
            value={editData.description}
            onChange={(e) => setEditData({ ...editData, description: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/80"
            rows={3}
            placeholder="Task description"
          />
          <div className="grid grid-cols-2 gap-3">
            <select
              value={editData.priority}
              onChange={(e) => setEditData({ ...editData, priority: e.target.value })}
              className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/80"
            >
              <option value="low">Low Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="high">High Priority</option>
            </select>
            <input
              type="date"
              value={editData.dueDate}
              onChange={(e) => setEditData({ ...editData, dueDate: e.target.value })}
              className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/80"
            />
          </div>
          <div className="flex space-x-3">
            <button
              onClick={handleEdit}
              disabled={loading}
              className="flex-1 px-4 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl hover:from-blue-600 hover:to-indigo-700 disabled:opacity-50 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]"
            >
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="px-6 py-2.5 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-all duration-300 font-semibold transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex justify-between items-start mb-4">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-3">
                <button
                  onClick={handleToggleComplete}
                  className={`p-2 rounded-xl transition-all duration-300 transform hover:scale-110 active:scale-95 ${
                    task.completed 
                      ? 'bg-green-100 text-green-600 hover:bg-green-200 shadow-md' 
                      : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                  }`}
                >
                  {task.completed ? (
                    <CheckCircleIcon className="h-6 w-6" />
                  ) : (
                    <XCircleIcon className="h-6 w-6" />
                  )}
                </button>
                
                <h3 className={`text-lg font-bold ${
                  task.completed ? 'line-through text-gray-500' : 'text-gray-900 group-hover:text-indigo-600 transition-colors duration-300'
                }`}>
                  {task.title}
                </h3>
              </div>
              
              <div className="flex flex-wrap items-center gap-3 ml-14">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border-2 shadow-sm ${getPriorityColor(task.priority)}`}>
                  {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                </span>
                <div className="flex items-center text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                  <svg className="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="font-medium">{formatDate(task.dueDate)}</span>
                </div>
              </div>
            </div>
            
            <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button
                onClick={() => setShowDetails(!showDetails)}
                className="p-2 text-gray-600 hover:bg-indigo-100 hover:text-indigo-600 rounded-xl transition-all duration-300 transform hover:scale-110 active:scale-95"
                title={showDetails ? "Hide details" : "Show details"}
              >
                {showDetails ? (
                  <ChevronUpIcon className="h-5 w-5" />
                ) : (
                  <ChevronDownIcon className="h-5 w-5" />
                )}
              </button>
              
              <button
                onClick={() => setIsEditing(true)}
                className="p-2 text-blue-600 hover:bg-blue-100 rounded-xl transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-sm hover:shadow-md"
                title="Edit task"
              >
                <PencilIcon className="h-5 w-5" />
              </button>
              
              <button
                onClick={handleDelete}
                className="p-2 text-red-600 hover:bg-red-100 rounded-xl transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-sm hover:shadow-md"
                title="Delete task"
              >
                <TrashIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
          
          {showDetails && (
            <div className="mt-4 pt-4 border-t border-gray-200 animate-fadeIn">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100">
                <p className={`text-sm leading-relaxed ${
                  task.completed ? 'line-through text-gray-500' : 'text-gray-700'
                }`}>
                  {task.description}
                </p>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default TaskItem;