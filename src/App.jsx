import { useState } from 'react';
import './App.css'
function App(){
  const [expenses, setExpenses] = useState([]);
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  return (
    <div className="app">
      <h1>SpendWise</h1>
      <p>Track your spending. Stay in control.</p>
      <div className="summary-card">
        <h2>Total Spending</h2>
        <p>₹0</p>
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
        <select>
          <option>Food</option>
          <option>Travel</option>
          <option>Shopping</option>
          <option>Education</option>
          <option>Other</option>
        </select>
        <button onClick={() => alert("Expense button clicked!")}>
          Add Expense
          </button>
      </div>
       <div className="recent-expenses">
        <h2>Recent Expenses</h2>
        <p>No expenses added yet.</p>
      </div>
    </div>
    
  );
}
export default App;