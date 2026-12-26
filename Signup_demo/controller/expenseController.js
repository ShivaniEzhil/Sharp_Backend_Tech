const Expense = require('../models/expense');
const SignUp = require('../models/signup');
const sequelize = require('../utils/db-connection');
const logger = require('../utils/logger');

const getExpense = async (req, res) => {
    try {
        const expense = await Expense.findAll({
            where: {
                signupTableId: req.user.id
            }
        });

        res.status(200).json({
            expense: expense
        });

    } catch (error) {
        logger.error('Error fetching expenses', {
            message: error.message,
            stack: error.stack
        });
        res.status(500).json({
            message: error.message
        });
    }
};


const getExpenseById = async (req, res) => {
    try {
        const id = req.params.id;

        const expense = await Expense.findOne({
            where: {
                id: id,
                signupTableId: req.user.id
            }
        });

        if (!expense) {
            return res.status(404).json({
                message: "Expense not Found"
            });
        }

        res.status(200).json({
            expense: expense
        });

    } catch (error) {
        logger.error('Error fetching expenses', {
            message: error.message,
            stack: error.stack
        });
        res.status(500).json({
            message: error.message
        });
    }
};


const postExpense = async (req, res) => {
    try {
        const { expenseAmount, Description, Category, note } = req.body;

        await sequelize.transaction(async (transaction) => {

            const expense = await Expense.create({
                expenseAmount,
                Description,
                Category,
                note,
                signupTableId: req.user.id
            }, { transaction });

            await SignUp.increment(
                { totalExpense: expenseAmount },
                {
                    where: {
                        id: req.user.id
                    },
                    transaction
                }
            );

        });

        res.status(201).json({
            message: "Expense created successfully"
        });

    } catch (error) {
        logger.error('Error fetching expenses', {
            message: error.message,
            stack: error.stack
        });
        res.status(500).json({
            message: error.message
        });
    }
};


const updateExpense = async (req, res) => {
    try {
        const { expenseAmount, Description, Category, note } = req.body;
        const id = req.params.id;

        await sequelize.transaction(async (transaction) => {

            const expense = await Expense.findOne({
                where: {
                    id: id,
                    signupTableId: req.user.id
                },
                transaction,
                lock: transaction.LOCK.UPDATE
            });

            if (!expense) {
                const error = new Error("Expense not found");
                error.statusCode = 404;
                throw error;
            }

            const oldAmount = Number(expense.expenseAmount);
            const newAmount = Number(expenseAmount);

            const difference = newAmount - oldAmount;

            if (difference > 0) {
                await SignUp.increment(
                    { totalExpense: difference },
                    {
                        where: { id: req.user.id },
                        transaction
                    }
                );
            } 
            else if (difference < 0) {
                await SignUp.decrement(
                    { totalExpense: Math.abs(difference) },
                    {
                        where: { id: req.user.id },
                        transaction
                    }
                );
            }

            expense.expenseAmount = expenseAmount;
            expense.Description = Description;
            expense.Category = Category;
            expense.note = note;

            await expense.save({ transaction });

        });

        res.status(200).json({
            message: "Expense updated successfully"
        });

    } catch (error) {
        logger.error('Error fetching expenses', {
            message: error.message,
            stack: error.stack
        });
        res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
};


const deleteExpense = async (req, res) => {
    try {
        const id = req.params.id;

        await sequelize.transaction(async (transaction) => {

            const expense = await Expense.findOne({
                where: {
                    id: id,
                    signupTableId: req.user.id
                },
                transaction,
                lock: transaction.LOCK.UPDATE
            });

            if (!expense) {
                const error = new Error("Expense not found");
                error.statusCode = 404;
                throw error;
            }

            await SignUp.decrement(
                { totalExpense: expense.expenseAmount },
                {
                    where: {
                        id: req.user.id
                    },
                    transaction
                }
            );

            await expense.destroy({ transaction });

        });

        res.status(200).json({
            message: "Expense deleted successfully"
        });

    } catch (error) {
        logger.error('Error fetching expenses', {
            message: error.message,
            stack: error.stack
        });
        res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
};


module.exports = {
    getExpense,
    getExpenseById,
    postExpense,
    updateExpense,
    deleteExpense
};