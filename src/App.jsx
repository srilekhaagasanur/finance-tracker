import { useState } from 'react';
import Navbar from './components/Navbar';
import Homepage from './pages/Homepage';
import Dashboard from './pages/Dashboard';
import AddTransaction from './pages/AddTransaction';
import Reports from './pages/Reports';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [theme, setTheme] = useState('light');
  const [transactions, setTransactions] = useState([
    {
      id: 1,
      type: 'expense',
      category: 'Food',
      amount: 45.99,
      description: 'Grocery shopping',
      date: '2025-07-28',
      subcategory: 'Groceries'
    },
    {
      id: 2,
      type: 'expense',
      category: 'Transportation',
      amount: 25.00,
      description: 'Gas station',
      date: '2025-07-27',
      subcategory: 'Fuel'
    },
    {
      id: 3,
      type: 'income',
      category: 'Salary',
      amount: 3500.00,
      description: 'Monthly salary',
      date: '2025-07-25',
      subcategory: 'Job'
    },
    {
      id: 4,
      type: 'expense',
      category: 'Entertainment',
      amount: 89.50,
      description: 'Movie tickets and dinner',
      date: '2025-07-26',
      subcategory: 'Dining'
    }
  ]);

  const [budgetGoals, setBudgetGoals] = useState({
    Food: 400,
    Transportation: 200,
    Entertainment: 150,
    Utilities: 300,
    Shopping: 250
  });

  const addTransaction = (transactionData) => {
    const newTransaction = {
      ...transactionData,
      id: Date.now(),
      amount: parseFloat(transactionData.amount),
      date: new Date().toISOString().split('T')[0]
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const updateBudgetGoal = (category, amount) => {
    setBudgetGoals(prev => ({
      ...prev,
      [category]: amount
    }));
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Homepage 
            setCurrentPage={setCurrentPage}
          />
        );
      case 'dashboard':
        return (
          <Dashboard 
            transactions={transactions}
            budgetGoals={budgetGoals}
            updateBudgetGoal={updateBudgetGoal}
          />
        );
      case 'add-transaction':
        return (
          <AddTransaction 
            onAddTransaction={addTransaction}
          />
        );
      case 'reports':
        return (
          <Reports 
            transactions={transactions}
          />
        );
      default:
        return <Homepage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className={`app ${theme}-theme`}>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navbar 
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      <main id="main-content" className="main-content">
        {renderPage()}
      </main>
      <footer className="app-footer">
        <p>&copy; 2025 FinTrack. Manage your finances with confidence.</p>
      </footer>
    </div>
  );
}

export default App;