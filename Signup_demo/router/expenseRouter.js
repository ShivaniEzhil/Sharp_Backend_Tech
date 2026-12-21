const express = require('express');
const router = express.Router();

const expenseController = require('../controller/expenseController');

router.get('/',expenseController.getExpense);

router.get('/:id', expenseController.getExpenseById);

router.post('/', expenseController.postExpense);

router.put('/:id', expenseController.updateExpense);

router.delete('/:id', expenseController.deleteExpense);

module.exports = router;