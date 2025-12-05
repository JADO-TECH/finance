import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Tag } from 'lucide-react';

const CategoryManager = () => {
  const [incomeCategories, setIncomeCategories] = useState([
    { id: 1, name: 'Salary', color: '#10b981' },
    { id: 2, name: 'Freelance', color: '#3b82f6' }
  ]);

  const [expenseCategories, setExpenseCategories] = useState([
    { id: 1, name: 'Food', color: '#ef4444' },
    { id: 2, name: 'Entertainment', color: '#f59e0b' },
    { id: 3, name: 'Transportation', color: '#dc2626' },
    { id: 4, name: 'Utilities', color: '#991b1b' }
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [modalType, setModalType] = useState('income');
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryColor, setNewCategoryColor] = useState('#10b981');

  const handleAddCategory = () => {
    setEditingCategory(null);
    setNewCategoryName('');
    setNewCategoryColor(modalType === 'income' ? '#10b981' : '#ef4444');
    setShowAddModal(true);
  };

  const handleEditCategory = (category, type) => {
    setEditingCategory({ ...category, type });
    setNewCategoryName(category.name);
    setNewCategoryColor(category.color);
    setModalType(type);
    setShowAddModal(true);
  };

  const handleDeleteCategory = (id, type) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      if (type === 'income') {
        setIncomeCategories(incomeCategories.filter(cat => cat.id !== id));
      } else {
        setExpenseCategories(expenseCategories.filter(cat => cat.id !== id));
      }
    }
  };

  const handleSaveCategory = () => {
    if (!newCategoryName.trim()) return;

    if (editingCategory) {
      if (editingCategory.type === 'income') {
        setIncomeCategories(incomeCategories.map(cat =>
          cat.id === editingCategory.id
            ? { ...cat, name: newCategoryName, color: newCategoryColor }
            : cat
        ));
      } else {
        setExpenseCategories(expenseCategories.map(cat =>
          cat.id === editingCategory.id
            ? { ...cat, name: newCategoryName, color: newCategoryColor }
            : cat
        ));
      }
    } else {
      const newCategory = {
        id: Date.now(),
        name: newCategoryName,
        color: newCategoryColor
      };

      if (modalType === 'income') {
        setIncomeCategories([...incomeCategories, newCategory]);
      } else {
        setExpenseCategories([...expenseCategories, newCategory]);
      }
    }

    setShowAddModal(false);
    setEditingCategory(null);
    setNewCategoryName('');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Categories</h1>
            <p className="text-lg text-gray-600">Manage your transaction categories</p>
          </div>
          <button
            onClick={handleAddCategory}
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 font-medium transition-colors"
          >
            <Plus size={20} />
            Add Category
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Income Categories */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6">
              <Tag className="text-emerald-600" size={24} />
              <h2 className="text-2xl font-bold text-emerald-600">
                Income Categories ({incomeCategories.length})
              </h2>
            </div>

            <div className="space-y-3">
              {incomeCategories.map(category => (
                <div
                  key={category.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: category.color }}
                    />
                    <span className="font-medium text-gray-900">{category.name}</span>
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">
                      Income
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleEditCategory(category, 'income')}
                      className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                    >
                      <Edit2 size={18} className="text-gray-600" />
                    </button>
                    <button
                      onClick={() => handleDeleteCategory(category.id, 'income')}
                      className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                    >
                      <Trash2 size={18} className="text-gray-600" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Expense Categories */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6">
              <Tag className="text-red-600" size={24} />
              <h2 className="text-2xl font-bold text-red-600">
                Expense Categories ({expenseCategories.length})
              </h2>
            </div>

            <div className="space-y-3">
              {expenseCategories.map(category => (
                <div
                  key={category.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: category.color }}
                    />
                    <span className="font-medium text-gray-900">{category.name}</span>
                    <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">
                      Expense
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleEditCategory(category, 'expense')}
                      className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                    >
                      <Edit2 size={18} className="text-gray-600" />
                    </button>
                    <button
                      onClick={() => handleDeleteCategory(category.id, 'expense')}
                      className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                    >
                      <Trash2 size={18} className="text-gray-600" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {editingCategory ? 'Edit Category' : 'Add New Category'}
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category Name
                </label>
                <input
                  type="text"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="Enter category name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type
                </label>
                <div className="flex gap-3">
                  <button
                    onClick={() => setModalType('income')}
                    className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                      modalType === 'income'
                        ? 'bg-emerald-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Income
                  </button>
                  <button
                    onClick={() => setModalType('expense')}
                    className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                      modalType === 'expense'
                        ? 'bg-red-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Expense
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Color
                </label>
                <input
                  type="color"
                  value={newCategoryColor}
                  onChange={(e) => setNewCategoryColor(e.target.value)}
                  className="w-full h-12 rounded-lg cursor-pointer"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveCategory}
                className="flex-1 px-4 py-2 bg-emerald-500 text-white rounded-lg font-medium hover:bg-emerald-600 transition-colors"
              >
                {editingCategory ? 'Update' : 'Add'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryManager;