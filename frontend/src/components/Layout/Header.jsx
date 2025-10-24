import React from 'react';
import { UserCircleIcon, ArrowLeftOnRectangleIcon, Squares2X2Icon } from '@heroicons/react/24/outline';

const Header = ({ user, onLogout }) => {
  return (
    <header className="bg-white/80 backdrop-blur-lg shadow-lg border-b border-gray-200/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-18 py-3">
          {/* Logo Section */}
          <div className="flex items-center">
            <div className="flex items-center space-x-3 group cursor-pointer">
              <div className="relative">
                <div className="w-11 h-11 bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-110 group-hover:rotate-3">
                  <Squares2X2Icon className="h-6 w-6 text-white" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 rounded-xl blur opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  TaskMaster
                </h1>
                <p className="text-xs text-gray-500 font-medium">Manage your tasks</p>
              </div>
            </div>
          </div>
          
          {/* User Section */}
          <div className="flex items-center space-x-3">
            <div className="hidden sm:flex items-center space-x-3 bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl px-5 py-2.5 border border-gray-200/50 shadow-sm hover:shadow-md transition-all duration-300">
              <div className="relative">
                <UserCircleIcon className="h-7 w-7 text-indigo-600" />
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-gray-900">{user?.name}</span>
                <span className="text-xs text-gray-500">Active now</span>
              </div>
            </div>
            
            <button
              onClick={onLogout}
              className="group inline-flex items-center px-4 py-2.5 border border-transparent text-sm font-semibold rounded-xl text-white bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95"
            >
              <ArrowLeftOnRectangleIcon className="h-5 w-5 mr-2 group-hover:rotate-12 transition-transform duration-300" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;