import { useState } from 'react';
import '../styles/reports.css';

function Reports({ transactions }) {
  const [filterType, setFilterType] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [activeTab, setActiveTab] = useState('transactions');
  
  const categories = [...new Set(transactions.map(t => t.category))];
  
  const filteredTransactions = transactions.filter(transaction => {
    const typeMatch = filterType === 'all' || transaction.type === filterType;
    const categoryMatch = filterCategory === 'all' || transaction.category === filterCategory;
    return typeMatch && categoryMatch;
  });

  const sortedTransactions = [...filteredTransactions].sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];

    if (sortBy === 'amount') {
      aValue = parseFloat(aValue);
      bValue = parseFloat(bValue);
    } else if (sortBy === 'date') {
      aValue = new Date(aValue);
      bValue = new Date(bValue);
    }

    if (sortOrder === 'asc') {
      return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
    } else {
      return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
    }
  });

  const analytics = {
    totalTransactions: filteredTransactions.length,
    totalIncome: filteredTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0),
    totalExpenses: filteredTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0),
    averageTransaction: filteredTransactions.length > 0
      ? filteredTransactions.reduce((sum, t) => sum + t.amount, 0) / filteredTransactions.length
      : 0
  };

  const categoryBreakdown = filteredTransactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const categoryBreakdownArray = Object.entries(categoryBreakdown)
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const clearFilters = () => {
    setFilterType('all');
    setFilterCategory('all');
    setSortBy('date');
    setSortOrder('desc');
  };

  return (
    <div className="reports">
      <div className="page-header">
        <h2>Financial Reports</h2>
        <p className="page-subtitle">Analyze your spending patterns and financial trends</p>
      </div>

      <div className="reports-tabs">
        <button 
          className={`tab-button ${activeTab === 'transactions' ? 'active' : ''}`}
          onClick={() => setActiveTab('transactions')}
        >
          Transaction History
        </button>
        <button 
          className={`tab-button ${activeTab === 'analytics' ? 'active' : ''}`}
          onClick={() => setActiveTab('analytics')}
        >
          Analytics
        </button>
      </div>

      {activeTab === 'transactions' && (
        <div className="transactions-section">
          <div className="filters-section">
            <h3>Filter & Sort Transactions</h3>
            
            <div className="filters-grid">
              <div className="filter-group">
                <label htmlFor="filter-type">Transaction Type</label>
                <select
                  id="filter-type"
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                >
                  <option value="all">All Types</option>
                  <option value="income">Income Only</option>
                  <option value="expense">Expenses Only</option>
                </select>
              </div>

              <div className="filter-group">
                <label htmlFor="filter-category">Category</label>
                <select
                  id="filter-category"
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                >
                  <option value="all">All Categories</option>
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label htmlFor="sort-by">Sort By</label>
                <select
                  id="sort-by"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="date">Date</option>
                  <option value="amount">Amount</option>
                  <option value="category">Category</option>
                  <option value="description">Description</option>
                </select>
              </div>

              <div className="filter-group">
                <label htmlFor="sort-order">Order</label>
                <select
                  id="sort-order"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                >
                  <option value="desc">Descending</option>
                  <option value="asc">Ascending</option>
                </select>
              </div>
            </div>

            <div className="filter-actions">
              <button onClick={clearFilters} className="clear-filters-btn">
                Clear All Filters
              </button>
              <div className="results-count">
                Showing {sortedTransactions.length} of {transactions.length} transactions
              </div>
            </div>
          </div>

          <div className="transactions-list">
            {sortedTransactions.length === 0 ? (
              <div className="no-transactions">
                <p>No transactions match your current filters.</p>
                <button onClick={clearFilters} className="clear-filters-btn">
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="transactions-grid">
                {sortedTransactions.map(transaction => (
                  <div key={transaction.id} className="transaction-card">
                    <div className="transaction-header">
                      <div className="transaction-type">
                        <span className={`type-badge ${transaction.type}`}>
                          {transaction.type === 'income' ? '+' : '-'}
                          {transaction.type}
                        </span>
                        <span className="transaction-category">
                          {transaction.category}
                        </span>
                      </div>
                      <div className={`transaction-amount ${transaction.type}`}>
                        {transaction.type === 'income' ? '+' : '-'}
                        {formatCurrency(transaction.amount)}
                      </div>
                    </div>
                    
                    <div className="transaction-body">
                      <div className="transaction-description">
                        {transaction.description}
                      </div>
                      {transaction.subcategory && (
                        <div className="transaction-subcategory">
                          {transaction.subcategory}
                        </div>
                      )}
                    </div>
                    
                    <div className="transaction-footer">
                      <div className="transaction-date">
                        {formatDate(transaction.date)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className="analytics-section">
          <div className="analytics-summary">
            <h3>Financial Summary</h3>
            <div className="summary-stats">
              <div className="stat-card">
                <div className="stat-label">Total Transactions</div>
                <div className="stat-value">{analytics.totalTransactions}</div>
              </div>
              <div className="stat-card income">
                <div className="stat-label">Total Income</div>
                <div className="stat-value">{formatCurrency(analytics.totalIncome)}</div>
              </div>
              <div className="stat-card expense">
                <div className="stat-label">Total Expenses</div>
                <div className="stat-value">{formatCurrency(analytics.totalExpenses)}</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Net Balance</div>
                <div className={`stat-value ${analytics.totalIncome - analytics.totalExpenses >= 0 ? 'positive' : 'negative'}`}>
                  {formatCurrency(analytics.totalIncome - analytics.totalExpenses)}
                </div>
              </div>
            </div>
          </div>

          <div className="category-breakdown">
            <h3>Spending by Category</h3>
            {categoryBreakdownArray.length === 0 ? (
              <p className="no-data">No expense data available with current filters.</p>
            ) : (
              <div className="category-chart">
                {categoryBreakdownArray.map((item, index) => {
                  const percentage = analytics.totalExpenses > 0 
                    ? (item.amount / analytics.totalExpenses) * 100 
                    : 0;
                  
                  return (
                    <div key={item.category} className="category-bar">
                      <div className="category-info">
                        <span className="category-name">{item.category}</span>
                        <span className="category-amount">
                          {formatCurrency(item.amount)} ({percentage.toFixed(1)}%)
                        </span>
                      </div>
                      <div className="progress-bar">
                        <div 
                          className="progress-fill"
                          style={{ 
                            width: `${percentage}%`,
                            backgroundColor: `hsl(${index * 60}, 60%, 50%)`
                          }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="insights-section">
            <h3>Financial Insights</h3>
            <div className="insights-grid">
              <div className="insight-card">
                <h4>Savings Rate</h4>
                <div className="insight-value">
                  {analytics.totalIncome > 0 
                    ? `${(((analytics.totalIncome - analytics.totalExpenses) / analytics.totalIncome) * 100).toFixed(1)}%`
                    : 'N/A'
                  }
                </div>
                <div className="insight-description">
                  Percentage of income saved
                </div>
              </div>
              
              <div className="insight-card">
                <h4>Average Transaction</h4>
                <div className="insight-value">
                  {formatCurrency(analytics.averageTransaction)}
                </div>
                <div className="insight-description">
                  Mean transaction amount
                </div>
              </div>
              
              <div className="insight-card">
                <h4>Largest Expense</h4>
                <div className="insight-value">
                  {categoryBreakdownArray.length > 0 
                    ? formatCurrency(categoryBreakdownArray[0].amount)
                    : 'N/A'
                  }
                </div>
                <div className="insight-description">
                  {categoryBreakdownArray.length > 0 
                    ? `${categoryBreakdownArray[0].category} category`
                    : 'No expenses recorded'
                  }
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Reports;