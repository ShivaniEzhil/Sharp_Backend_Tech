const express = require('express');
const router = express.Router();

const authenticateUser = require('../middleware/authMiddleware');
const expenseController = require('../controller/expenseController');

router.get('/', authenticateUser, expenseController.getExpense);

router.get('/:id', authenticateUser, expenseController.getExpenseById);

router.post('/', authenticateUser, expenseController.postExpense);

router.put('/:id', authenticateUser, expenseController.updateExpense);

router.delete('/:id', authenticateUser, expenseController.deleteExpense);

module.exports = router;