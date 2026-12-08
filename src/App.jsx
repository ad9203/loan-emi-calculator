import React from 'react'
import './App.css'
import LoanForm from './components/LoanForm';

const App = () => {
  return (
    <div className="app-container">
      <h1>Loan EMI Calculator</h1>
      <p className="subtitle">
        Calculate your monthly loan payments easily
      </p>

      <LoanForm />
    </div>
  );
}

export default App