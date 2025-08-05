import express from 'express';
import { getExpenses, addExpense, deleteExpense } from '../controllers/expenseController.js';

const router = express.Router();

router.get('/expenses', getExpenses);
router.post('/expenses', addExpense);
router.delete('/expenses/:id', deleteExpense);

export default router;
