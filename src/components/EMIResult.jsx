
import React from "react";

const EMIResult = ({ result }) => {

  if (!result) {
    return null;
  }

  return (
    <div className="emi-result">

      <h2>EMI Calculation Results</h2>

      <div className="result-item">
        <p>Monthly EMI</p>
        <h3>₹{result.emi.toLocaleString("en-IN")}</h3>
      </div>

      <div className="result-item">
        <p>Total Interest Payable</p>
        <h3>₹{result.totalInterest.toLocaleString("en-IN")}</h3>
      </div>

      <div className="result-item">
        <p>Total Payment</p>
        <h3>₹{result.totalPayment.toLocaleString("en-IN")}</h3>
      </div>

    </div>
  );
};

export default EMIResult;
