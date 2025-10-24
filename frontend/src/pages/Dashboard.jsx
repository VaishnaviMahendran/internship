import React, { useEffect, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTask } from '../context/TaskContext';
import Header from '../components/Layout/Header';
import TaskForm from '../components/Tasks/TaskForm';
import TaskList from '../components/Tasks/TaskList';
import LoadingSpinner from '../components/Layout/LoadingSpinner';
import { 
  CheckCircleIcon, 
  ClockIcon, 
  ExclamationTriangleIcon,
  ListBulletIcon 
} from '@heroicons/react/24/outline';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const { tasks, loading, getTasks } = useTask();

  useEffect(() => {
    getTasks();
  }, []);

  // Calculate statistics
  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = tasks.filter(t => !t.completed).length;
    const highPriority = tasks.filter(t => t.priority === 'high' && !t.completed).length;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    return { total, completed, pending, highPriority, completionRate };
  }, [tasks]);

  if (loading && tasks.length === 0) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Header user={user} onLogout={logout} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Task Dashboard
              </h1>
              <p className="text-gray-600 text-lg">Welcome back, <span className="font-semibold text-gray-900">{user?.name}</span>! Let's get things done.</p>
            </div>
            <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-5 py-2.5 rounded-full shadow-lg border border-gray-200">
              <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-gray-700">Online</span>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Tasks */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-gray-200 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg">
                <ListBulletIcon className="h-6 w-6 text-white" />
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
                <p className="text-sm text-gray-500 font-medium">Total Tasks</p>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-600">All tasks</span>
              <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full font-medium">
                100%
              </span>
            </div>
          </div>

          {/* Completed Tasks */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-gray-200 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl shadow-lg">
                <CheckCircleIcon className="h-6 w-6 text-white" />
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-gray-900">{stats.completed}</p>
                <p className="text-sm text-gray-500 font-medium">Completed</p>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-600">Done</span>
              <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full font-medium">
                {stats.completionRate}%
              </span>
            </div>
          </div>

          {/* Pending Tasks */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-gray-200 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl shadow-lg">
                <ClockIcon className="h-6 w-6 text-white" />
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-gray-900">{stats.pending}</p>
                <p className="text-sm text-gray-500 font-medium">Pending</p>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-600">In progress</span>
              <span className="px-2 py-1 bg-amber-100 text-amber-800 rounded-full font-medium">
                {stats.total > 0 ? Math.round((stats.pending / stats.total) * 100) : 0}%
              </span>
            </div>
          </div>

          {/* High Priority */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-gray-200 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-red-500 to-rose-600 rounded-xl shadow-lg">
                <ExclamationTriangleIcon className="h-6 w-6 text-white" />
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-gray-900">{stats.highPriority}</p>
                <p className="text-sm text-gray-500 font-medium">High Priority</p>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-600">Urgent</span>
              <span className="px-2 py-1 bg-red-100 text-red-800 rounded-full font-medium">
                {stats.pending > 0 ? Math.round((stats.highPriority / stats.pending) * 100) : 0}%
              </span>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <TaskList tasks={tasks} loading={loading} />
          </div>
          <div className="lg:col-span-1">
            <TaskForm />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;