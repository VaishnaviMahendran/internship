// frontend/src/context/TaskContext.jsx
import React, { createContext, useContext, useReducer, useEffect } from 'react';

const TaskContext = createContext();

// Sample tasks data
const sampleTasks = [
  {
    _id: '1',
    title: 'Complete project documentation',
    description: 'Write detailed documentation for the project',
    priority: 'high',
    completed: false,
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date().toISOString()
  },
  {
    _id: '2',
    title: 'Review pull requests',
    description: 'Review and merge open pull requests',
    priority: 'medium',
    completed: false,
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date().toISOString()
  }
];

const taskReducer = (state, action) => {
  switch (action.type) {
    case 'SET_TASKS':
      return { ...state, tasks: action.payload, loading: false };
    case 'ADD_TASK':
      return { ...state, tasks: [action.payload, ...state.tasks] };
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task._id === action.payload._id ? { ...task, ...action.payload } : task
        )
      };
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(task => task._id !== action.payload)
      };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    default:
      return state;
  }
};

export const TaskProvider = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, {
    tasks: [],
    loading: true
  });

  // Load tasks
  const getTasks = async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      dispatch({ type: 'SET_TASKS', payload: sampleTasks });
    } catch (error) {
      console.error('Error fetching tasks:', error);
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const createTask = async (taskData) => {
    const newTask = {
      ...taskData,
      _id: Date.now().toString(),
      completed: false,
      createdAt: new Date().toISOString(),
      dueDate: taskData.dueDate || new Date().toISOString()
    };
    dispatch({ type: 'ADD_TASK', payload: newTask });
    return { success: true, data: newTask };
  };

  const updateTask = async (id, updates) => {
    dispatch({ type: 'UPDATE_TASK', payload: { _id: id, ...updates } });
    return { success: true };
  };

  const deleteTask = async (id) => {
    dispatch({ type: 'DELETE_TASK', payload: id });
    return { success: true };
  };

  // Load tasks on component mount
  useEffect(() => {
    getTasks();
  }, []);

  return (
    <TaskContext.Provider
      value={{
        tasks: state.tasks,
        loading: state.loading,
        getTasks,
        createTask,
        updateTask,
        deleteTask
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTask = () => useContext(TaskContext);