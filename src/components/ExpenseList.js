import React, { useState } from 'react';
import { format } from 'date-fns';
import { 
  Trash2, 
  Calendar, 
  DollarSign, 
  FileText,
  Filter,
  Search,
  SortAsc,
  SortDesc
} from 'lucide-react';
import { useExpense } from '../context/ExpenseContext';
import DeleteConfirmDialog from './DeleteConfirmDialog';

const ExpenseList = () => {
  const { expenses, loading, deleteExpense, filters, applyFilters, categories } = useExpense();
  const [deleteDialog, setDeleteDialog] = useState({ isOpen: false, expense: null });
  const [showFilters, setShowFilters] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Filter expenses based on search term
  const filteredExpenses = expenses.filter(expense =>
    expense.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    expense.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (expense.description && expense.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleDelete = (expense) => {
    setDeleteDialog({ isOpen: true, expense });
  };

  const confirmDelete = async () => {
    if (deleteDialog.expense) {
      try {
        await deleteExpense(deleteDialog.expense._id);
        setDeleteDialog({ isOpen: false, expense: null });
      } catch (error) {
        console.error('Error deleting expense:', error);
      }
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      Food: 'bg-orange-100 text-orange-800',
      Transportation: 'bg-blue-100 text-blue-800',
      Entertainment: 'bg-purple-100 text-purple-800',
      Shopping: 'bg-pink-100 text-pink-800',
      Healthcare: 'bg-red-100 text-red-800',
      Education: 'bg-green-100 text-green-800',
      Utilities: 'bg-yellow-100 text-yellow-800',
      Other: 'bg-gray-100 text-gray-800'
    };
    return colors[category] || colors.Other;
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const handleSort = (field) => {
    const newOrder = filters.sortBy === field && filters.sortOrder === 'asc' ? 'desc' : 'asc';
    applyFilters({ sortBy: field, sortOrder: newOrder });
  };

  if (loading && expenses.length === 0) {
    return (
      <div className="card">
        <div className="card-content">
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-500">Loading expenses...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="card">
        <div className="card-header">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Expense History</h3>
              <p className="text-sm text-gray-500">
                {filteredExpenses.length} expense{filteredExpenses.length !== 1 ? 's' : ''} found
              </p>
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn btn-secondary btn-sm"
            >
              <Filter className="h-4 w-4" />
              Filters
            </button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="px-6 pb-4">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search expenses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10"
            />
          </div>

          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <select
                  value={filters.category}
                  onChange={(e) => applyFilters({ category: e.target.value })}
                  className="select"
                >
                  <option value="all">All Categories</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Start Date
                </label>
                <input
                  type="date"
                  value={filters.startDate}
                  onChange={(e) => applyFilters({ startDate: e.target.value })}
                  className="input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  End Date
                </label>
                <input
                  type="date"
                  value={filters.endDate}
                  onChange={(e) => applyFilters({ endDate: e.target.value })}
                  className="input"
                />
              </div>
            </div>
          )}
        </div>

        <div className="card-content pt-0">
          {filteredExpenses.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No expenses found</h3>
              <p className="text-gray-500">
                {searchTerm || filters.category !== 'all' || filters.startDate || filters.endDate
                  ? 'Try adjusting your search or filters'
                  : 'Start by adding your first expense'}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Desktop Table View */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-700">
                        <button
                          onClick={() => handleSort('title')}
                          className="flex items-center gap-1 hover:text-primary-600"
                        >
                          Title
                          {filters.sortBy === 'title' && (
                            filters.sortOrder === 'asc' ? <SortAsc className="h-4 w-4" /> : <SortDesc className="h-4 w-4" />
                          )}
                        </button>
                      </th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">
                        <button
                          onClick={() => handleSort('amount')}
                          className="flex items-center gap-1 hover:text-primary-600"
                        >
                          Amount
                          {filters.sortBy === 'amount' && (
                            filters.sortOrder === 'asc' ? <SortAsc className="h-4 w-4" /> : <SortDesc className="h-4 w-4" />
                          )}
                        </button>
                      </th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">
                        <button
                          onClick={() => handleSort('category')}
                          className="flex items-center gap-1 hover:text-primary-600"
                        >
                          Category
                          {filters.sortBy === 'category' && (
                            filters.sortOrder === 'asc' ? <SortAsc className="h-4 w-4" /> : <SortDesc className="h-4 w-4" />
                          )}
                        </button>
                      </th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">
                        <button
                          onClick={() => handleSort('date')}
                          className="flex items-center gap-1 hover:text-primary-600"
                        >
                          Date
                          {filters.sortBy === 'date' && (
                            filters.sortOrder === 'asc' ? <SortAsc className="h-4 w-4" /> : <SortDesc className="h-4 w-4" />
                          )}
                        </button>
                      </th>
                      <th className="text-right py-3 px-4 font-medium text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredExpenses.map((expense) => (
                      <tr key={expense._id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-4">
                          <div>
                            <div className="font-medium text-gray-900">{expense.title}</div>
                            {expense.description && (
                              <div className="text-sm text-gray-500 mt-1">{expense.description}</div>
                            )}
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="font-semibold text-gray-900">
                            {formatCurrency(expense.amount)}
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <span className={`badge ${getCategoryColor(expense.category)}`}>
                            {expense.category}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Calendar className="h-4 w-4" />
                            {format(new Date(expense.date), 'MMM dd, yyyy')}
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleDelete(expense)}
                              className="p-2 text-gray-400 hover:text-danger-600 hover:bg-danger-50 rounded-lg transition-colors"
                              title="Delete expense"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card View */}
              <div className="md:hidden space-y-4">
                {filteredExpenses.map((expense) => (
                  <div key={expense._id} className="bg-white border border-gray-200 rounded-lg p-4 shadow-soft">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{expense.title}</h4>
                        {expense.description && (
                          <p className="text-sm text-gray-500 mt-1">{expense.description}</p>
                        )}
                      </div>
                      <button
                        onClick={() => handleDelete(expense)}
                        className="p-2 text-gray-400 hover:text-danger-600 hover:bg-danger-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1 text-sm text-gray-600">
                          <DollarSign className="h-4 w-4" />
                          <span className="font-semibold">{formatCurrency(expense.amount)}</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-gray-600">
                          <Calendar className="h-4 w-4" />
                          {format(new Date(expense.date), 'MMM dd')}
                        </div>
                      </div>
                      <span className={`badge ${getCategoryColor(expense.category)}`}>
                        {expense.category}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <DeleteConfirmDialog
        isOpen={deleteDialog.isOpen}
        expense={deleteDialog.expense}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteDialog({ isOpen: false, expense: null })}
      />
    </>
  );
};

export default ExpenseList;
