import '../styles/homepage.css';

function Homepage({ setCurrentPage }) {
  const handleGetStarted = () => {
    setCurrentPage('add-transaction');
  };

  const features = [
    {
      image: '/dashboard-visual.png',
      title: 'Visual Dashboard',
      description: 'Get a clear overview of your financial health with intuitive charts and cards showing income, expenses, and balance at a glance.'
    },
    {
      image: '/budget-management.png',
      title: 'Budget Management',
      description: 'Set budget goals for different categories and track your progress with visual indicators to stay on top of your spending.'
    },
    {
      image: '/transaction-entry.png',
      title: 'Easy Transaction Entry',
      description: 'Quickly add income and expenses with our user-friendly forms that include smart categorization and validation.'
    },
    {
      image: '/detailed-reports.png',
      title: 'Detailed Reports',
      description: 'Analyze your spending patterns with comprehensive reports, filtering, and sorting to understand where your money goes.'
    },
    {
      image: '/dark-mode.png',
      title: 'Dark Mode',
      description: 'Switch between light and dark themes for comfortable viewing any time of day, with your preference remembered.'
    },
    {
      image: '/responsive-design.png',
      title: 'Responsive Design',
      description: 'Access your finances on any device - desktop, tablet, or mobile - with a fully responsive interface that adapts to your screen.'
    }
  ];

  const benefits = [
    {
      title: 'Take Control',
      description: 'Stop wondering where your money goes. FinTrack gives you complete visibility into your financial habits.'
    },
    {
      title: 'Save More',
      description: 'Set realistic budgets and track your progress to identify areas where you can cut costs and save money.'
    },
    {
      title: 'Plan Better',
      description: 'Make informed financial decisions with detailed insights and analytics about your spending patterns.'
    }
  ];

  return (
    <div className="homepage">
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Take Control of Your 
            <span className="highlight"> Financial Future</span>
          </h1>
          <p className="hero-subtitle">
            FinTrack is a powerful yet simple personal finance manager that helps you track expenses, 
            manage budgets, and make smarter financial decisions. Start your journey to financial freedom today.
          </p>
          <div className="hero-actions">
            <button 
              className="cta-button primary"
              onClick={handleGetStarted}
            >
              Get Started Free
            </button>
            <button 
              className="cta-button secondary"
              onClick={() => setCurrentPage('dashboard')}
            >
              View Dashboard
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="finance-card">
            <div className="card-header">
              <h3>Your Financial Health</h3>
              <span className="status-indicator positive">●</span>
            </div>
            <div className="metric">
              <span className="label">Monthly Balance</span>
              <span className="value positive">+$3,339.51</span>
            </div>
            <div className="progress-demo">
              <div className="progress-item">
                <span>Budget Progress</span>
                <div className="progress-bar-demo">
                  <div className="progress-fill-demo" style={{width: '65%'}}></div>
                </div>
                <span>65%</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="section-header">
          <h2>Everything You Need to Manage Your Money</h2>
          <p>Powerful features designed to make personal finance management simple and effective</p>
        </div>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-image">
                <img 
                  src={feature.image} 
                  alt={feature.title}
                  loading="lazy"
                />
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="benefits-section">
        <div className="section-header">
          <h2>Why Choose FinTrack?</h2>
          <p>Join thousands of users who have transformed their financial lives</p>
        </div>
        
        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <div key={index} className="benefit-card">
              <div className="benefit-number">{String(index + 1).padStart(2, '0')}</div>
              <h3 className="benefit-title">{benefit.title}</h3>
              <p className="benefit-description">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-item">
            <div className="stat-number">10,000+</div>
            <div className="stat-label">Active Users</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">$2.5M+</div>
            <div className="stat-label">Money Tracked</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">85%</div>
            <div className="stat-label">Users Save More</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">4.9/5</div>
            <div className="stat-label">User Rating</div>
          </div>
        </div>
      </section>

      <section className="how-it-works-section">
        <div className="section-header">
          <h2>Get Started in 3 Easy Steps</h2>
          <p>Begin your financial journey in minutes, not hours</p>
        </div>
        
        <div className="steps-container">
          <div className="step-item">
            <div className="step-number">1</div>
            <h3>Add Your Transactions</h3>
            <p>Quickly log your income and expenses with our intuitive form. Categorize automatically for better insights.</p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step-item">
            <div className="step-number">2</div>
            <h3>Set Your Budgets</h3>
            <p>Define spending limits for each category. Our visual progress bars keep you on track throughout the month.</p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step-item">
            <div className="step-number">3</div>
            <h3>Track Your Progress</h3>
            <p>Monitor your financial health with detailed reports and analytics. Make data-driven decisions about your money.</p>
          </div>
        </div>
      </section>

      <section className="final-cta-section">
        <div className="cta-content">
          <h2>Ready to Transform Your Financial Life?</h2>
          <p>Join thousands of users who have already taken control of their finances with FinTrack</p>
          <button 
            className="cta-button primary large"
            onClick={handleGetStarted}
          >
            Start Managing Your Money Today
          </button>
          <p className="cta-subtext">
            No signup required • Free to use • Get started in seconds
          </p>
        </div>
      </section>
    </div>
  );
}

export default Homepage;