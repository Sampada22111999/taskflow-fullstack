import React, { createContext, useContext, useReducer, useCallback } from 'react';
import { taskAPI } from '../services/api';
import toast from 'react-hot-toast';

const TaskContext = createContext(null);

const initialState = {
  tasks: [],
  pagination: null,
  summary: null,
  loading: false,
  error: null,
  filters: { status: 'all', priority: '', search: '', page: 1, limit: 10, sortBy: 'createdAt', order: 'desc' },
};

const taskReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_TASKS':
      return { ...state, tasks: action.payload.data || [], pagination: action.payload.pagination, summary: action.payload.summary, loading: false, error: null };
    case 'ADD_TASK':
      return { ...state, tasks: [action.payload, ...state.tasks] };
    case 'UPDATE_TASK':
      return { ...state, tasks: state.tasks.map(t => t._id === action.payload._id ? action.payload : t) };
    case 'DELETE_TASK':
      return { ...state, tasks: state.tasks.filter(t => t._id !== action.payload) };
    case 'SET_FILTERS':
      return { ...state, filters: { ...state.filters, ...action.payload, page: action.payload.page || 1 } };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
};

export const TaskProvider = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  const fetchTasks = useCallback(async (params = {}) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const res = await taskAPI.getAll(params);
      dispatch({ type: 'SET_TASKS', payload: res.data });
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to fetch tasks' });
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  const createTask = async (taskData) => {
    try {
      const res = await taskAPI.create(taskData);
      dispatch({ type: 'ADD_TASK', payload: res.data.data });
      toast.success('Task created!');
      fetchTasks(state.filters);
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to create task';
      toast.error(message);
      return { success: false, message };
    }
  };

  const updateTask = async (id, taskData) => {
    try {
      const res = await taskAPI.update(id, taskData);
      dispatch({ type: 'UPDATE_TASK', payload: res.data.data });
      toast.success('Task updated!');
      fetchTasks(state.filters);
      return { success: true };
    } catch (err) {
      toast.error('Failed to update task');
      return { success: false };
    }
  };

  const toggleTask = async (id) => {
    try {
      const res = await taskAPI.toggle(id);
      dispatch({ type: 'UPDATE_TASK', payload: res.data.data });
      fetchTasks(state.filters);
      return { success: true };
    } catch (err) {
      toast.error('Failed to update task status');
      return { success: false };
    }
  };

  const deleteTask = async (id) => {
    try {
      await taskAPI.delete(id);
      dispatch({ type: 'DELETE_TASK', payload: id });
      toast.success('Task deleted');
      fetchTasks(state.filters);
      return { success: true };
    } catch (err) {
      toast.error('Failed to delete task');
      return { success: false };
    }
  };

  const clearCompleted = async () => {
    try {
      const res = await taskAPI.clearCompleted();
      toast.success(res.data.message);
      fetchTasks(state.filters);
      return { success: true };
    } catch (err) {
      toast.error('Failed to clear completed tasks');
      return { success: false };
    }
  };

  const setFilters = (newFilters) => {
    dispatch({ type: 'SET_FILTERS', payload: newFilters });
  };

  return (
    <TaskContext.Provider value={{
      ...state, fetchTasks, createTask, updateTask, toggleTask, deleteTask, clearCompleted, setFilters,
    }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) throw new Error('useTasks must be used within TaskProvider');
  return context;
};