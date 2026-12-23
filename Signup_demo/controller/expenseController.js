const Expense = require('../models/expense');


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
        res.status(500).json({
            message: error.message
        });
    }
}

const getExpenseById = async (req, res) => {
    try {
        const id = req.params.id;
        const expense = await Expense.findOne({
            where: {
                id: id,
                signupTableId: req.user.id
            }
        });
        
        if(!expense){
            res.status(404).json({message: "Expense not Found"})
            return;
        }

        res.status(200).json({
            expense: expense
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
} 

const postExpense = async (req, res) => {
    try {
        const {expenseAmount, Description, Category} = req.body;
        const expense = await Expense.create({
            expenseAmount: expenseAmount,
            Description: Description,
            Category: Category,
            signupTableId: req.user.id
        })

        res.status(201).json({message: `Create expense: ${expense.expenseAmount} successfully`});
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}

const updateExpense = async (req, res) => {
    try {
        const {expenseAmount, Description, Category} = req.body;
        const id = req.params.id;
        const expense = await Expense.findOne({
            where: {
                id: id,
                signupTableId: req.user.id
            }
        });

        if(!expense){
            res.status(404).json({message: "expense not found"})
            return;
        }

        expense.expenseAmount = expenseAmount;
        expense.Description = Description;
        expense.Category = Category;
        await expense.save();

        res.status(200).json({
            expense: expense
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}

const deleteExpense = async (req, res) => {
    try {
        const id = req.params.id;
        const expense = await Expense.destroy({
            where:{
                id: id,
                signupTableId: req.user.id
            }
        })

        if(!expense){
            res.status(404).json({message: "expense not found"});
            return;
        }
        res.status(200).json({message: "expense deleted Successfully"});
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}

module.exports = {
    getExpense,
    getExpenseById,
    postExpense,
    updateExpense,
    deleteExpense
}