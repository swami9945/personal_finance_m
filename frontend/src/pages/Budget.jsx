import { useEffect, useState } from "react";
import Header from "../components/Header";
import { api } from "../services/api";
import "./Budget.css";

function Budget() {
  const [budget, setBudget] = useState(null);
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [actualExpense, setActualExpense] = useState(0);
  const [expenseLoading, setExpenseLoading] = useState(true);

  // Load saved budget
  const loadBudget = async () => {
    try {
      const data = await api.getBudget();
      setBudget(data);
    } catch (error) {
      console.error("Budget loading error:", error);
      setError("Unable to load budget.");
    }
  };

  // Load expenses from Transactions API
  const loadActualExpenses = async () => {
    try {
      setExpenseLoading(true);

      console.log("Fetching transactions...");

      const data = await api.getTransactions();

      console.log("Transactions API response:", data);

      if (!Array.isArray(data)) {
        throw new Error("Invalid transactions response.");
      }

      // Filter only expense transactions
      const expenses = data.filter(
        (transaction) =>
          transaction.type?.toUpperCase() === "EXPENSE"
      );

      console.log("Expense transactions:", expenses);

      // Calculate total expenses
      const total = expenses.reduce(
        (sum, expense) =>
          sum + Number(expense.amount || 0),
        0
      );

      console.log("Total expenses:", total);

      setActualExpense(total);

    } catch (error) {
      console.error("Expense loading error:", error);
      setError("Unable to load expenses: " + error.message);

    } finally {
      setExpenseLoading(false);
    }
  };

  // Load data when page opens
  useEffect(() => {
    loadBudget();
    loadActualExpenses();
  }, []);

  // Calculate budget values
  const budgetAmount = Number(budget?.amount || 0);

  const remainingBudget = budgetAmount - actualExpense;

  const usagePercentage =
    budgetAmount > 0
      ? (actualExpense / budgetAmount) * 100
      : 0;

  const progressWidth = Math.min(usagePercentage, 100);

  // Currency formatting
  const formatMoney = (value) => {
    return `₹${Number(value || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    })}`;
  };

  // Save budget
  const handleSubmit = async (event) => {
    event.preventDefault();

    const enteredBudget = Number(amount);

    if (
      !amount ||
      !Number.isFinite(enteredBudget) ||
      enteredBudget <= 0
    ) {
      setError("Please enter a valid budget amount.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await api.createBudget({
        amount: enteredBudget,
      });

      setAmount("");

      // Refresh data
      await loadBudget();
      await loadActualExpenses();

      alert("Budget saved successfully!");

    } catch (error) {
      console.error("Budget save error:", error);
      setError("Unable to save budget.");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="budget-page">

      <Header
        title="Budget"
        subtitle="Set and monitor your monthly budget"
      />

      {/* ERROR MESSAGE */}
      {error && (
        <div className="budget-error">
          {error}
        </div>
      )}

      {/* SET MONTHLY BUDGET */}
      <section className="budget-card">

        <div className="budget-card-header">
          <div>
            <h2>Set Monthly Budget</h2>
            <p>Create a spending limit for your month</p>
          </div>

          <div className="budget-icon">₹</div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="budget-form"
        >

          <div className="budget-input-group">
            <label>Monthly Budget Amount</label>

            <div className="budget-input-wrapper">
              <span>₹</span>

              <input
                type="number"
                min="0.01"
                step="0.01"
                placeholder="Enter amount"
                value={amount}
                onChange={(event) =>
                  setAmount(event.target.value)
                }
              />
            </div>
          </div>

          <button
            type="submit"
            className="budget-save-button"
            disabled={loading}
          >
            {loading ? "Saving..." : "Save Budget"}
          </button>

        </form>
      </section>

      {/* BUDGET SUMMARY */}
      <section className="budget-summary">

        <div className="summary-card">
          <span>Monthly Budget</span>
          <h2>{formatMoney(budgetAmount)}</h2>
        </div>

        <div className="summary-card">
          <span>Total Expenses</span>

          <h2>
            {expenseLoading
              ? "Loading..."
              : formatMoney(actualExpense)}
          </h2>
        </div>

        <div className="summary-card">
          <span>Remaining Budget</span>

          <h2 className={remainingBudget < 0 ? "negative" : "positive"}>
            {formatMoney(remainingBudget)}
          </h2>
        </div>

        <div className="summary-card">
          <span>Budget Used</span>

          <h2>
            {usagePercentage.toFixed(1)}%
          </h2>
        </div>

      </section>

      {/* BUDGET OVERVIEW */}
      <section className="budget-card">

        <h2>Budget Overview</h2>

        {budgetAmount > 0 ? (
          <>
            <div className="progress-info">
              <span>Spending Progress</span>

              <strong>
                {usagePercentage.toFixed(1)}%
              </strong>
            </div>

            <div className="progress-track">
              <div
                className={`progress-fill ${
                  usagePercentage > 100 ? "exceeded" : ""
                }`}
                style={{
                  width: `${progressWidth}%`,
                }}
              />
            </div>

            <div className="budget-details">
              <span>
                Spent: {formatMoney(actualExpense)}
              </span>

              <span>
                Budget: {formatMoney(budgetAmount)}
              </span>
            </div>

            {remainingBudget < 0 ? (
              <div className="budget-warning">
                ⚠️ Budget exceeded by{" "}
                {formatMoney(Math.abs(remainingBudget))}
              </div>
            ) : (
              <div className="budget-success">
                ✓ You have {formatMoney(remainingBudget)} remaining.
              </div>
            )}
          </>
        ) : (
          <p>Please set your budget to see spending progress.</p>
        )}

      </section>

    </div>
  );
}

export default Budget;