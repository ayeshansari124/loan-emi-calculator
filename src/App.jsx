import { useState } from "react";
import "./App.css";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function App() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("10");
  const [tenure, setTenure] = useState("5");
  const [errors, setErrors] = useState({});
  const [calculated, setCalculated] = useState(true);

  function validateValues() {
    const validationErrors = {};

    const principal = Number(amount);
    const interestRate = Number(rate);
    const years = Number(tenure);

    if (
      amount.trim() === "" ||
      !Number.isFinite(principal) ||
      principal <= 0 ||
      principal > 100000000
    ) {
      validationErrors.amount = "Enter an amount between ₹1 and ₹10 crore.";
    }

    if (
      rate.trim() === "" ||
      !Number.isFinite(interestRate) ||
      interestRate < 0 ||
      interestRate > 100
    ) {
      validationErrors.rate = "Enter an interest rate between 0% and 100%.";
    }

    if (
      tenure.trim() === "" ||
      !Number.isFinite(years) ||
      years <= 0 ||
      years > 30
    ) {
      validationErrors.tenure =
        "Enter a tenure greater than 0 and up to 30 years.";
    }

    return validationErrors;
  }

  const validationErrors = validateValues();
  const isValid = Object.keys(validationErrors).length === 0;

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = validateValues();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setCalculated(true);
    } else {
      setCalculated(false);
    }
  }

  let emi = 0;
  let totalPayment = 0;
  let totalInterest = 0;

  if (isValid && calculated) {
    const principal = Number(amount);
    const monthlyRate = Number(rate) / 12 / 100;
    const months = Number(tenure) * 12;

    if (monthlyRate === 0) {
      emi = principal / months;
    } else {
      const factor = Math.pow(1 + monthlyRate, months);
      emi = (principal * monthlyRate * factor) / (factor - 1);
    }

    totalPayment = emi * months;
    totalInterest = totalPayment - principal;
  }

  return (
    <main className="page">
      <section className="calculator">
        <header className="header">
          <div className="logo">₹</div>
          <p className="eyebrow">SMART FINANCIAL PLANNING</p>
          <h1>Loan EMI Calculator</h1>
          <p className="subtitle">
            Calculate your monthly payments and plan your finances better.
          </p>
        </header>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="amount">Loan Amount (₹)</label>
            <input
              id="amount"
              type="number"
              min="1"
              max="100000000"
              step="1000"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                setErrors({});
                setCalculated(false);
              }}
              placeholder="Enter loan amount"
            />
            {errors.amount && <span className="error">{errors.amount}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="rate">Interest Rate (% per annum)</label>
            <input
              id="rate"
              type="number"
              min="0"
              max="100"
              step="0.1"
              value={rate}
              onChange={(e) => {
                setRate(e.target.value);
                setErrors({});
                setCalculated(false);
              }}
              placeholder="Enter annual interest rate"
            />
            {errors.rate && <span className="error">{errors.rate}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="tenure">Loan Tenure (Years)</label>
            <input
              id="tenure"
              type="number"
              min="0.1"
              max="30"
              step="0.5"
              value={tenure}
              onChange={(e) => {
                setTenure(e.target.value);
                setErrors({});
                setCalculated(false);
              }}
              placeholder="Enter loan tenure"
            />
            {errors.tenure && <span className="error">{errors.tenure}</span>}
          </div>

          <button type="submit" className="calculate-btn">
            Calculate EMI
          </button>
        </form>

        <section className="results" aria-live="polite">
          <p className="result-label">YOUR MONTHLY EMI</p>
          <h2>{isValid && calculated ? currency.format(emi) : "—"}</h2>

          <div className="result-grid">
            <div className="result-card">
              <span>Total Interest</span>
              <strong>
                {isValid && calculated ? currency.format(totalInterest) : "—"}
              </strong>
            </div>

            <div className="result-card">
              <span>Total Payment</span>
              <strong>
                {isValid && calculated ? currency.format(totalPayment) : "—"}
              </strong>
            </div>
          </div>

          {isValid && calculated && (
            <div className="breakdown">
              <div>
                <span>Principal Amount</span>
                <strong>{currency.format(Number(amount))}</strong>
              </div>
              <div>
                <span>Interest Payable</span>
                <strong>{currency.format(totalInterest)}</strong>
              </div>
              <div>
                <span>Loan Duration</span>
                <strong>{Number(tenure) * 12} months</strong>
              </div>
            </div>
          )}
        </section>

        <footer>
          <p>
            This calculator provides estimates for planning purposes. Actual
            loan terms may vary by lender.
          </p>
        </footer>
      </section>
    </main>
  );
}

export default App;
