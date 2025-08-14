import { useState } from 'react';
import '../styles/addTransaction.css';

function AddTransaction({ onAddTransaction }) {
  const [formData, setFormData] = useState({
    type: 'expense',
    category: '',
    amount: '',
    description: '',
    subcategory: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showSubcategory, setShowSubcategory] = useState(false);

  const expenseCategories = [
    { name: 'Food', subcategories: ['Groceries', 'Restaurants', 'Fast Food', 'Coffee'] },
    { name: 'Transportation', subcategories: ['Fuel', 'Public Transit', 'Parking', 'Maintenance'] },
    { name: 'Entertainment', subcategories: ['Movies', 'Dining', 'Games', 'Events'] },
    { name: 'Utilities', subcategories: ['Electricity', 'Water', 'Internet', 'Phone'] },
    { name: 'Shopping', subcategories: ['Clothing', 'Electronics', 'Home', 'Personal Care'] }
  ];

  const incomeCategories = [
    { name: 'Salary', subcategories: ['Job', 'Overtime', 'Bonus'] },
    { name: 'Freelance', subcategories: ['Contract Work', 'Consulting', 'Side Projects'] },
    { name: 'Investment', subcategories: ['Dividends', 'Interest', 'Capital Gains'] },
    { name: 'Other', subcategories: ['Gifts', 'Refunds', 'Miscellaneous'] }
  ];

  const getCurrentCategories = () => {
    return formData.type === 'expense' ? expenseCategories : incomeCategories;
  };

  const getCurrentSubcategories = () => {
    const categories = getCurrentCategories();
    const selectedCategory = categories.find(cat => cat.name === formData.category);
    return selectedCategory ? selectedCategory.subcategories : [];
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.type) {
      newErrors.type = 'Please select a transaction type';
    }

    if (!formData.category) {
      newErrors.category = 'Please select a category';
    }

    if (!formData.amount) {
      newErrors.amount = 'Amount is required';
    } else {
      const amount = parseFloat(formData.amount);
      if (isNaN(amount)) {
        newErrors.amount = 'Please enter a valid number';
      } else if (amount <= 0) {
        newErrors.amount = 'Amount must be greater than 0';
      } else if (amount > 999999) {
        newErrors.amount = 'Amount cannot exceed $999,999';
      }
    }

    // Description validation
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.trim().length < 3) {
      newErrors.description = 'Description must be at least 3 characters';
    } else if (formData.description.trim().length > 100) {
      newErrors.description = 'Description cannot exceed 100 characters';
    }

    if (showSubcategory && !formData.subcategory) {
      newErrors.subcategory = 'Please select a subcategory';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }

    if (name === 'category') {
      setFormData(prev => ({
        ...prev,
        subcategory: ''
      }));
      
      
      setShowSubcategory(value !== '');
    }

    
    if (name === 'type') {
      setFormData(prev => ({
        ...prev,
        category: '',
        subcategory: ''
      }));
      setShowSubcategory(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const transaction = {
        ...formData,
        amount: parseFloat(formData.amount),
        description: formData.description.trim()
      };
      
      onAddTransaction(transaction);
      
      
      setFormData({
        type: 'expense',
        category: '',
        amount: '',
        description: '',
        subcategory: ''
      });
      setShowSubcategory(false);
      setErrors({});
      setIsSubmitted(true);
      
      
      setTimeout(() => setIsSubmitted(false), 3000);
    }
  };

  const formatCurrency = (amount) => {
    if (!amount) return '';
    const num = parseFloat(amount);
    if (isNaN(num)) return amount;
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(num);
  };

  return (
    <div className="add-transaction">
      <div className="page-header">
        <h2>Add New Transaction</h2>
        <p className="page-subtitle">Record your income and expenses</p>
      </div>

      {isSubmitted && (
        <div className="success-message" role="alert">
          ✓ Transaction added successfully!
        </div>
      )}

      <div className="transaction-form-container">
        <form onSubmit={handleSubmit} className="transaction-form" noValidate>
          <div className="form-section">
            <h3>Transaction Type</h3>
            <div className="radio-group">
              <div className="radio-option">
                <input
                  type="radio"
                  id="expense"
                  name="type"
                  value="expense"
                  checked={formData.type === 'expense'}
                  onChange={handleInputChange}
                />
                <label htmlFor="expense" className="radio-label">
                  <img 
                    src="/expense.png" 
                    alt="Expense" 
                    className="radio-image"
                  />
                  <span className="radio-text">Expense</span>
                </label>
              </div>
              <div className="radio-option">
                <input
                  type="radio"
                  id="income"
                  name="type"
                  value="income"
                  checked={formData.type === 'income'}
                  onChange={handleInputChange}
                />
                <label htmlFor="income" className="radio-label">
                  <img 
                    src="/income.png" 
                    alt="Income" 
                    className="radio-image"
                  />
                  <span className="radio-text">Income</span>
                </label>
              </div>
            </div>
            {errors.type && (
              <div className="error-message" role="alert">{errors.type}</div>
            )}
          </div>

          <div className="form-section">
            <div className="form-group">
              <label htmlFor="category">Category</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className={errors.category ? 'error' : ''}
              >
                <option value="">Select a category</option>
                {getCurrentCategories().map(category => (
                  <option key={category.name} value={category.name}>
                    {category.name}
                  </option>
                ))}
              </select>
              {errors.category && (
                <div className="error-message" role="alert">{errors.category}</div>
              )}
            </div>

            {showSubcategory && (
              <div className="form-group">
                <label htmlFor="subcategory">Subcategory</label>
                <select
                  id="subcategory"
                  name="subcategory"
                  value={formData.subcategory}
                  onChange={handleInputChange}
                  className={errors.subcategory ? 'error' : ''}
                >
                  <option value="">Select a subcategory</option>
                  {getCurrentSubcategories().map(subcategory => (
                    <option key={subcategory} value={subcategory}>
                      {subcategory}
                    </option>
                  ))}
                </select>
                {errors.subcategory && (
                  <div className="error-message" role="alert">{errors.subcategory}</div>
                )}
              </div>
            )}
          </div>

          <div className="form-section">
            <div className="form-group">
              <label htmlFor="amount">Amount</label>
              <div className="amount-input-wrapper">
                <span className="currency-symbol">$</span>
                <input
                  type="text"
                  id="amount"
                  name="amount"
                  value={formData.amount}
                  onChange={handleInputChange}
                  placeholder="0.00"
                  className={errors.amount ? 'error' : ''}
                />
              </div>
              {formData.amount && !errors.amount && (
                <div className="amount-preview">
                  {formatCurrency(formData.amount)}
                </div>
              )}
              {errors.amount && (
                <div className="error-message" role="alert">{errors.amount}</div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="description">Description</label>
              <input
                type="text"
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Enter transaction description"
                className={errors.description ? 'error' : ''}
                maxLength={100}
              />
              <div className="character-count">
                {formData.description.length}/100 characters
              </div>
              {errors.description && (
                <div className="error-message" role="alert">{errors.description}</div>
              )}
            </div>
          </div>

          <div className="form-actions">
            <button 
              type="button" 
              className="cancel-btn"
              onClick={() => {
                setFormData({
                  type: 'expense',
                  category: '',
                  amount: '',
                  description: '',
                  subcategory: ''
                });
                setShowSubcategory(false);
                setErrors({});
              }}
            >
              Clear Form
            </button>
            <button type="submit" className="submit-btn">
              Add Transaction
            </button>
          </div>
        </form>

        <div className="form-help">
          <h4>Tips for Adding Transactions</h4>
          <ul>
            <li>Be specific in your descriptions to track spending patterns</li>
            <li>Select appropriate categories to generate better reports</li>
            <li>Double-check amounts before submitting</li>
            <li>Use subcategories for more detailed tracking</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default AddTransaction;