import React, { useEffect, useState } from 'react';
import axios from 'axios';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || '';

const App = () => {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');

  const fetchExpenses = async () => {
    try {
      const res = await axios.get(`${BACKEND_URL}/api/expenses`);
      setExpenses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const addExpense = async () => {
    if (!title || !amount) return;
    try {
      const res = await axios.post(`${BACKEND_URL}/api/expenses`, { title, amount });
      setExpenses([...expenses, res.data]);
      setTitle('');
      setAmount('');
    } catch (err) {
      console.error(err);
    }
  };

  const deleteExpense = async (id) => {
    try {
      await axios.delete(`${BACKEND_URL}/api/expenses/${id}`);
      setExpenses(expenses.filter(exp => exp._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Expense Version 3 Deployed</h1>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Expense Title"
      />
      <input
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Amount"
        type="number"
      />
      <button onClick={addExpense}>Add Expense</button>

      <ul>
        {expenses.map(exp => (
          <li key={exp._id}>
            {exp.title} - ${exp.amount}
            <button onClick={() => deleteExpense(exp._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
