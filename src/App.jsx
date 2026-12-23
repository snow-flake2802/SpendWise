import { useState, useEffect } from 'react';
import './App.css'
function App(){

  const [expenses, setExpenses] = useState(() => {
  const savedExpenses = localStorage.getItem("expenses");
  return savedExpenses ? JSON.parse(savedExpenses) : [];
});
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [filter, setFilter] = useState("All");
  useEffect(() => {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}, [expenses]);
  const addExpense = () => {
  if (name.trim() === "" || amount === "" || Number(amount) <= 0) {
    alert("Please enter a valid expense.");
    return;
  }

  const newExpense = {
    id: Date.now(),
    name: name,
    amount: Number(amount),
    category: category
  };

  setExpenses([...expenses, newExpense]);

  setName("");
  setAmount("");
  setCategory("Food");
};
const deleteExpense = (id) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  };
  return (
    <div className="app">
    <h1>SpendWise</h1>
    <p>Track your spending. Stay in control.</p>
      <div className="summary-card">
    <h2>Total Spending</h2>
      <p>₹{expenses.reduce((total, expense) => total + expense.amount, 0)}</p>
      </div>
      <div className="expense-form">
        <h2>Add an Expense</h2>
        <input
  placeholder="Expense name"
  value={name}
  onChange={(e) => setName(e.target.value)}
/>

<input
  type="number"
  placeholder="Amount"
  value={amount}
  onChange={(e) => setAmount(e.target.value)}
/>
        <select
  value={category}
  onChange={(e) => setCategory(e.target.value)}
>
  <option>Food</option>
  <option>Travel</option>
  <option>Shopping</option>
  <option>Education</option>
  <option>Other</option>
</select>
        <button onClick={addExpense}>
           Add Expense
        </button>
      </div>
       <div className="recent-expenses">
  <h2>Recent Expenses</h2>
  <select
  value={filter}
  onChange={(e) => setFilter(e.target.value)}
>
  <option>All</option>
  <option>Food</option>
  <option>Travel</option>
  <option>Shopping</option>
  <option>Education</option>
  <option>Other</option>
</select>

  {expenses.length === 0 ? (
    <p>No expenses added yet.</p>
  ) : (
    expenses
  .filter((expense) => filter === "All" || expense.category === filter)
  .map((expense) => (
      <div className="expense-item" key={expense.id}>
        <span>{expense.name}</span>
        <span>₹{expense.amount}</span>
        <span>{expense.category}</span>
        <button
  className="delete-btn"
  onClick={() => deleteExpense(expense.id)}
>
  Delete
</button>
      </div>
    ))
  )}
</div>
    </div>
  );
}

export default App;