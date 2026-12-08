
import React, { useState } from "react";
import EMIResult from "./EMIResult";

const LoanForm = () => {

    const [loanAmount, setLoanAmount] = useState("");
    const [interestRate, setInterestRate] = useState("");
    const [tenure, setTenure] = useState("");
    const [errors, setErrors] = useState({});
    const [result, setResult] = useState(null);


const validateForm = () => {
  let newErrors = {};

  if (loanAmount === "") {
    newErrors.loanAmount = "Loan amount is required";
  } else if (Number(loanAmount) <= 0) {
    newErrors.loanAmount = "Loan amount must be greater than 0";
  }

  if (interestRate === "") {
    newErrors.interestRate = "Interest rate is required";
  } else if (Number(interestRate) < 0) {
    newErrors.interestRate = "Interest rate cannot be negative";
  }

  if (tenure === "") {
    newErrors.tenure = "Tenure is required";
  } else if (Number(tenure) <= 0) {
    newErrors.tenure = "Tenure must be greater than 0";
  }

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
};


const handleSubmit = (e) => {
  e.preventDefault();

  const isValid = validateForm();

  if (isValid) {

    const calculateresult = calculateEMI(
      Number(loanAmount),
      Number(interestRate),
      Number(tenure)
    );

    setResult(calculateresult);

  }
};


const calculateEMI = (principal, annualRate, years) => {

  const monthlyRate = annualRate / (12 * 100);

  const months = years * 12;

  let emi;

  if (monthlyRate === 0) {
    emi = principal / months;
  } 
  else {
    const power = Math.pow(1 + monthlyRate, months);

    emi = (principal * monthlyRate * power) / (power - 1);
  }


  const totalPayment = emi * months;

  const totalInterest = totalPayment - principal;

  return {
    emi: Number(emi.toFixed(2)),
    totalPayment: Number(totalPayment.toFixed(2)),
    totalInterest: Number(totalInterest.toFixed(2))
  };
};

const handleReset = () => {
  setLoanAmount("");
  setInterestRate("");
  setTenure("");

  setErrors({});
  setResult(null);
};


  return (
    <div className="loan-form">
      <h2>Loan Details</h2>

      <form onSubmit={handleSubmit}>

        <div className="form-group">
          <label>Loan Amount (₹)</label>
          <input
            type="number"
            min="1"
            step="1"
            placeholder="Enter loan amount"
            value={loanAmount}
            onChange={(e) => setLoanAmount(e.target.value)}
          />

          <input
            type="range"
            min="10000"
            max="5000000"
            step="10000"
            value={Math.min(5000000, Math.max(10000, Number(loanAmount) || 10000))}
            onChange={(e) => setLoanAmount(e.target.value)}
          />

          <div className="range-labels">
            <span>₹10,000</span>
            <span>₹50,00,000</span>
          </div>

          {errors.loanAmount && (
            <p className="error">{errors.loanAmount}</p>
          )}

        </div>

        <div className="form-group">
          <label>Interest Rate (% per annum)</label>
          <input
            type="number"
            min="0"
            max="20"
            step="any"
            placeholder="Enter annual interest rate"
            value={interestRate}
            onChange={(e)=> setInterestRate(e.target.value)}
          />

          <input
            type="range"
            min="0"
            max="20"
            step="0.1"
            value={Math.min(20, Math.max(0, Number(interestRate) || 0))}
            onChange={(e) => setInterestRate(e.target.value)}
          />

          <div className="range-labels">
            <span>0%</span>
            <span>20%</span>
          </div>

          {errors.interestRate && (
            <p className="error">{errors.interestRate}</p>
          )}
        </div>

        <div className="form-group">
          <label>Loan Tenure (Years)</label>
          <input
            type="number"
            min="1"
            max="30"
            step="1"
            placeholder="Enter loan tenure"
            value={tenure}
            onChange={(e) => setTenure(e.target.value)}
          />
          <input
            type="range"
            min="1"
            max="30"
            step="1"
            value={Math.min(30, Math.max(1, Number(tenure) || 1))}
            onChange={(e) => setTenure(e.target.value)}
          />

          <div className="range-labels">
            <span>1 Year</span>
            <span>30 Years</span>
          </div>
          
          {errors.tenure && (
            <p className="error">{errors.tenure}</p>
          )}
        </div>

        <div className="button-group">
          <button type="submit">
            Calculate EMI
          </button>

          <button type="button" onClick={handleReset}>
            Reset
          </button>
        </div>

      </form>
        
      <EMIResult result={result} />
        
    </div>
  );
};

export default LoanForm;

