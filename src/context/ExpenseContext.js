import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { expenseAPI } from '../services/api';
import toast from 'react-hot-toast';

// Initial state
const initialState = {
  expenses: [],
  summary: null,
  categories: [],
  loading: false,
  error: null,
  filters: {
    category: 'all',
    startDate: '',
    endDate: '',
    sortBy: 'date',
    sortOrder: 'desc'
  }
};

// Action types
const ActionTypes = {
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  SET_EXPENSES: 'SET_EXPENSES',
  ADD_EXPENSE: 'ADD_EXPENSE',
  DELETE_EXPENSE: 'DELETE_EXPENSE',
  SET_SUMMARY: 'SET_SUMMARY',
  SET_CATEGORIES: 'SET_CATEGORIES',
  SET_FILTERS: 'SET_FILTERS',
  CLEAR_ERROR: 'CLEAR_ERROR'
};

// Reducer
const expenseReducer = (state, action) => {
  switch (action.type) {
    case ActionTypes.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
        error: null
      };

    case ActionTypes.SET_ERROR:
      return {
        ...state,
        loading: false,
        error: action.payload
      };

    case ActionTypes.SET_EXPENSES:
      return {
        ...state,
        loading: false,
        expenses: action.payload,
        error: null
      };

    case ActionTypes.ADD_EXPENSE:
      return {
        ...state,
        expenses: [action.payload, ...state.expenses],
        loading: false,
        error: null
      };

    case ActionTypes.DELETE_EXPENSE:
      return {
        ...state,
        expenses: state.expenses.filter(expense => expense._id !== action.payload),
        loading: false,
        error: null
      };

    case ActionTypes.SET_SUMMARY:
      return {
        ...state,
        summary: action.payload,
        loading: false,
        error: null
      };

    case ActionTypes.SET_CATEGORIES:
      return {
        ...state,
        categories: action.payload
      };

    case ActionTypes.SET_FILTERS:
      return {
        ...state,
        filters: { ...state.filters, ...action.payload }
      };

    case ActionTypes.CLEAR_ERROR:
      return {
        ...state,
        error: null
      };

    default:
      return state;
  }
};

// Context
const ExpenseContext = createContext();

// Provider component
export const ExpenseProvider = ({ children }) => {
  const [state, dispatch] = useReducer(expenseReducer, initialState);

  // Load initial data
  useEffect(() => {
    loadExpenses();
    loadCategories();
    loadSummary();
  }, [loadExpenses, loadCategories, loadSummary]);

  // Load expenses with current filters
  const loadExpenses = async () => {
    try {
      dispatch({ type: ActionTypes.SET_LOADING, payload: true });
      const response = await expenseAPI.getExpenses(state.filters);
      dispatch({ type: ActionTypes.SET_EXPENSES, payload: response.data });
    } catch (error) {
      const errorMessage = error.message || 'Failed to load expenses';
      dispatch({ type: ActionTypes.SET_ERROR, payload: errorMessage });
      toast.error(errorMessage);
    }
  };

  // Load categories
  const loadCategories = async () => {
    try {
      const response = await expenseAPI.getCategories();
      dispatch({ type: ActionTypes.SET_CATEGORIES, payload: response.data });
    } catch (error) {
      console.error('Failed to load categories:', error);
    }
  };

  // Load summary
  const loadSummary = async () => {
    try {
      const response = await expenseAPI.getSummary({
        startDate: state.filters.startDate,
        endDate: state.filters.endDate
      });
      dispatch({ type: ActionTypes.SET_SUMMARY, payload: response.data });
    } catch (error) {
      console.error('Failed to load summary:', error);
    }
  };

  // Add expense
  const addExpense = async (expenseData) => {
    try {
      dispatch({ type: ActionTypes.SET_LOADING, payload: true });
      const response = await expenseAPI.addExpense(expenseData);
      dispatch({ type: ActionTypes.ADD_EXPENSE, payload: response.data });
      toast.success('Expense added successfully!');
      
      // Reload summary to reflect new data
      loadSummary();
      
      return response.data;
    } catch (error) {
      const errorMessage = error.message || 'Failed to add expense';
      dispatch({ type: ActionTypes.SET_ERROR, payload: errorMessage });
      toast.error(errorMessage);
      throw error;
    }
  };

  // Delete expense
  const deleteExpense = async (id) => {
    try {
      dispatch({ type: ActionTypes.SET_LOADING, payload: true });
      await expenseAPI.deleteExpense(id);
      dispatch({ type: ActionTypes.DELETE_EXPENSE, payload: id });
      toast.success('Expense deleted successfully!');
      
      // Reload summary to reflect new data
      loadSummary();
    } catch (error) {
      const errorMessage = error.message || 'Failed to delete expense';
      dispatch({ type: ActionTypes.SET_ERROR, payload: errorMessage });
      toast.error(errorMessage);
      throw error;
    }
  };

  // Update filters
  const updateFilters = (newFilters) => {
    dispatch({ type: ActionTypes.SET_FILTERS, payload: newFilters });
  };

  // Apply filters and reload data
  const applyFilters = async (filters) => {
    updateFilters(filters);
    // The useEffect will handle reloading when filters change
  };

  // Clear error
  const clearError = () => {
    dispatch({ type: ActionTypes.CLEAR_ERROR });
  };

  // Reload all data
  const refreshData = async () => {
    await Promise.all([
      loadExpenses(),
      loadSummary()
    ]);
  };

  // Effect to reload data when filters change
  useEffect(() => {
    loadExpenses();
    loadSummary();
  }, [state.filters, loadExpenses, loadSummary]);

  const value = {
    ...state,
    addExpense,
    deleteExpense,
    updateFilters,
    applyFilters,
    clearError,
    refreshData,
    loadExpenses,
    loadSummary
  };

  return (
    <ExpenseContext.Provider value={value}>
      {children}
    </ExpenseContext.Provider>
  );
};

// Custom hook to use the context
export const useExpense = () => {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error('useExpense must be used within an ExpenseProvider');
  }
  return context;
};

export default ExpenseContext;
