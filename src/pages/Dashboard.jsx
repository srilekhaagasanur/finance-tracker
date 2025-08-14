import { useState } from 'react';
import '../styles/dashboard.css';

function Dashboard({ transactions, budgetGoals, updateBudgetGoal }) {
  const [showBudgetModal, setShowBudgetModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [budgetAmount, setBudgetAmount] = useState('');
  const [budgetError, setBudgetError] = useState('');

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  // Calculate spending by category
  const categorySpending = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const categories = [
    { name: 'Food', color: '#e74c3c' },
    { name: 'Transportation', color: '#3498db' },
    { name: 'Entertainment', color: '#9b59b6' },
    { name: 'Utilities', color: '#f39c12' },
    { name: 'Shopping', color: '#2ecc71' }
  ];

  const openBudgetModal = (category) => {
    setSelectedCategory(category);
    setBudgetAmount(budgetGoals[category]?.toString() || '');
    setBudgetError('');
    setShowBudgetModal(true);
  };

  const closeBudgetModal = () => {
    setShowBudgetModal(false);
    setSelectedCategory('');
    setBudgetAmount('');
    setBudgetError('');
  };

  const handleBudgetSubmit = (e) => {
    e.preventDefault();
    setBudgetError('');

    const amount = parseFloat(budgetAmount);
    if (isNaN(amount) || amount <= 0) {
      setBudgetError('Please enter a valid amount greater than 0');
      return;
    }

    if (amount > 10000) {
      setBudgetError('Budget amount cannot exceed $10,000');
      return;
    }

    updateBudgetGoal(selectedCategory, amount);
    closeBudgetModal();
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const getProgressPercentage = (spent, budget) => {
    if (!budget) return 0;
    return Math.min((spent / budget) * 100, 100);
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 90) return '#e74c3c';
    if (percentage >= 75) return '#f39c12';
    return '#2ecc71';
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Financial Overview</h2>
        <p className="dashboard-subtitle">Track your spending and manage your budget</p>
      </div>

      <div className="summary-cards">
        <div className="summary-card income-card">
          <div className="card-header">
            <h3>Total Income</h3>
            <span className="card-icon">+</span>
          </div>
          <div className="card-amount">{formatCurrency(totalIncome)}</div>
          <div className="card-footer">This month</div>
        </div>

        <div className="summary-card expense-card">
          <div className="card-header">
            <h3>Total Expenses</h3>
            <span className="card-icon">-</span>
          </div>
          <div className="card-amount">{formatCurrency(totalExpenses)}</div>
          <div className="card-footer">This month</div>
        </div>

        <div className={`summary-card balance-card ${balance >= 0 ? 'positive' : 'negative'}`}>
          <div className="card-header">
            <h3>Balance</h3>
            <span className="card-icon">{balance >= 0 ? '+' : '-'}</span>
          </div>
          <div className="card-amount">{formatCurrency(balance)}</div>
          <div className="card-footer">Current balance</div>
        </div>
      </div>

      <div className="budget-section">
        <div className="section-header">
          <h3>Budget Categories</h3>
          <p>Click on a category to set or update your budget goal</p>
        </div>

        <div className="budget-cards">
          {categories.map(category => {
            const spent = categorySpending[category.name] || 0;
            const budget = budgetGoals[category.name] || 0;
            const percentage = getProgressPercentage(spent, budget);
            const progressColor = getProgressColor(percentage);

            return (
              <div 
                key={category.name} 
                className="budget-card"
                onClick={() => openBudgetModal(category.name)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openBudgetModal(category.name);
                  }
                }}
                aria-label={`Set budget for ${category.name}`}
              >
                <div className="budget-card-header">
                  <span 
                    className="category-icon"
                    style={{ backgroundColor: category.color }}
                  >
                    {category.name.charAt(0)}
                  </span>
                  <h4>{category.name}</h4>
                </div>

                <div className="budget-amounts">
                  <div className="spent-amount">
                    <span className="label">Spent:</span>
                    <span className="amount">{formatCurrency(spent)}</span>
                  </div>
                  <div className="budget-amount">
                    <span className="label">Budget:</span>
                    <span className="amount">
                      {budget > 0 ? formatCurrency(budget) : 'Not set'}
                    </span>
                  </div>
                </div>

                {budget > 0 && (
                  <div className="progress-section">
                    <div className="progress-bar">
                      <div 
                        className="progress-fill"
                        style={{ 
                          width: `${percentage}%`,
                          backgroundColor: progressColor
                        }}
                      ></div>
                    </div>
                    <div className="progress-text">
                      {percentage.toFixed(0)}% used
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="recent-transactions">
        <h3>Recent Transactions</h3>
        <div className="transactions-list">
          {transactions.slice(0, 5).map(transaction => (
            <div key={transaction.id} className="transaction-item">
              <div className="transaction-info">
                <div className="transaction-description">
                  {transaction.description}
                </div>
                <div className="transaction-meta">
                  {transaction.category} • {transaction.date}
                </div>
              </div>
              <div className={`transaction-amount ${transaction.type}`}>
                {transaction.type === 'income' ? '+' : '-'}
                {formatCurrency(transaction.amount)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {showBudgetModal && (
        <dialog className="budget-modal" open>
          <div className="modal-content">
            <div className="modal-header">
              <h3>Set Budget for {selectedCategory}</h3>
              <button 
                className="modal-close"
                onClick={closeBudgetModal}
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleBudgetSubmit} className="budget-form">
              <div className="form-group">
                <label htmlFor="budget-amount">Monthly Budget Amount</label>
                <input
                  id="budget-amount"
                  type="text"
                  value={budgetAmount}
                  onChange={(e) => setBudgetAmount(e.target.value)}
                  placeholder="Enter amount (e.g., 500)"
                  className={budgetError ? 'error' : ''}
                  autoFocus
                />
                {budgetError && (
                  <div className="error-message" role="alert">
                    {budgetError}
                  </div>
                )}
              </div>

              <div className="form-actions">
                <button type="button" onClick={closeBudgetModal} className="cancel-btn">
                  Cancel
                </button>
                <button type="submit" className="save-btn">
                  Save Budget
                </button>
              </div>
            </form>
          </div>
        </dialog>
      )}
    </div>
  );
}

export default Dashboard;