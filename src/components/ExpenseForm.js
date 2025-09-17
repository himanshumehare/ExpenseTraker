import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Plus, Calendar, DollarSign, Tag, FileText } from 'lucide-react';
import { useExpense } from '../context/ExpenseContext';
import { format } from 'date-fns';

const ExpenseForm = ({ onClose }) => {
  const { addExpense, categories, loading } = useExpense();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    defaultValues: {
      title: '',
      amount: '',
      category: '',
      date: format(new Date(), 'yyyy-MM-dd'),
      description: ''
    }
  });

  const onSubmit = async (data) => {
    try {
      setIsSubmitting(true);
      await addExpense({
        ...data,
        amount: parseFloat(data.amount)
      });
      reset();
      onClose?.();
    } catch (error) {
      console.error('Error adding expense:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="card animate-slide-up">
      <div className="card-header">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-primary-100 rounded-lg">
            <Plus className="h-5 w-5 text-primary-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Add New Expense</h3>
            <p className="text-sm text-gray-500">Track your spending with ease</p>
          </div>
        </div>
      </div>

      <div className="card-content">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Title Field */}
          <div className="space-y-2">
            <label htmlFor="title" className="text-sm font-medium text-gray-700">
              Expense Title *
            </label>
            <div className="relative">
              <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                id="title"
                type="text"
                placeholder="e.g., Coffee, Groceries, Gas"
                className={`input pl-10 ${errors.title ? 'border-danger-500 focus:ring-danger-500' : ''}`}
                {...register('title', {
                  required: 'Title is required',
                  maxLength: {
                    value: 100,
                    message: 'Title cannot exceed 100 characters'
                  }
                })}
              />
            </div>
            {errors.title && (
              <p className="text-sm text-danger-600">{errors.title.message}</p>
            )}
          </div>

          {/* Amount Field */}
          <div className="space-y-2">
            <label htmlFor="amount" className="text-sm font-medium text-gray-700">
              Amount *
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                id="amount"
                type="number"
                step="0.01"
                min="0.01"
                max="999999.99"
                placeholder="0.00"
                className={`input pl-10 ${errors.amount ? 'border-danger-500 focus:ring-danger-500' : ''}`}
                {...register('amount', {
                  required: 'Amount is required',
                  min: {
                    value: 0.01,
                    message: 'Amount must be greater than 0'
                  },
                  max: {
                    value: 999999.99,
                    message: 'Amount cannot exceed 999,999.99'
                  }
                })}
              />
            </div>
            {errors.amount && (
              <p className="text-sm text-danger-600">{errors.amount.message}</p>
            )}
          </div>

          {/* Category Field */}
          <div className="space-y-2">
            <label htmlFor="category" className="text-sm font-medium text-gray-700">
              Category *
            </label>
            <div className="relative">
              <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <select
                id="category"
                className={`select pl-10 ${errors.category ? 'border-danger-500 focus:ring-danger-500' : ''}`}
                {...register('category', {
                  required: 'Category is required'
                })}
              >
                <option value="">Select a category</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
            {errors.category && (
              <p className="text-sm text-danger-600">{errors.category.message}</p>
            )}
          </div>

          {/* Date Field */}
          <div className="space-y-2">
            <label htmlFor="date" className="text-sm font-medium text-gray-700">
              Date *
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                id="date"
                type="date"
                className={`input pl-10 ${errors.date ? 'border-danger-500 focus:ring-danger-500' : ''}`}
                {...register('date', {
                  required: 'Date is required'
                })}
              />
            </div>
            {errors.date && (
              <p className="text-sm text-danger-600">{errors.date.message}</p>
            )}
          </div>

          {/* Description Field */}
          <div className="space-y-2">
            <label htmlFor="description" className="text-sm font-medium text-gray-700">
              Description (Optional)
            </label>
            <textarea
              id="description"
              rows={3}
              placeholder="Add any additional notes..."
              className={`input resize-none ${errors.description ? 'border-danger-500 focus:ring-danger-500' : ''}`}
              {...register('description', {
                maxLength: {
                  value: 500,
                  message: 'Description cannot exceed 500 characters'
                }
              })}
            />
            {errors.description && (
              <p className="text-sm text-danger-600">{errors.description.message}</p>
            )}
          </div>

          {/* Form Actions */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary flex-1"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary flex-1"
              disabled={isSubmitting || loading}
            >
              {isSubmitting ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Adding...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Add Expense
                </div>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ExpenseForm;
