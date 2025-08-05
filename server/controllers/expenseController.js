import Expense from '../models/expenseModel.js';

export const getExpenses = async (req, res) => {
  const expenses = await Expense.find();
  res.json(expenses);
};

export const addExpense = async (req, res) => {
  const { title, amount } = req.body;
  const newExpense = new Expense({ title, amount });
  await newExpense.save();
  res.json(newExpense);
};

export const deleteExpense = async (req, res) => {
  const { id } = req.params;
  await Expense.findByIdAndDelete(id);
  res.json({ message: 'Expense Deleted' });
};
