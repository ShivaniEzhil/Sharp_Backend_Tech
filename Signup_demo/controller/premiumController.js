const sequelize = require('../utils/db-connection');
const { SignUp, Expense } = require('../models');
//const { QueryTypes } = require('sequelize');
const { fn, col, literal } = require('sequelize');
const logger = require('../utils/logger');

const showLeaderBoard = async (req, res) => {
    try {
        const user = await SignUp.findByPk(req.user.id);

        if (!user || !user.isPremium) {
            return res.status(403).json({
                message: 'Only premium users can access the leaderboard'
            });
        }

        // // Calculate total expenses for every user
        // const leaderboard = await sequelize.query(
        //     `SELECT s.name, SUM(e.expenseAmount) AS totalAmount
        //      FROM signupTables s
        //      INNER JOIN expenses e
        //         ON s.id = e.signupTableId
        //      GROUP BY s.id, s.name 
        //      ORDER BY totalAmount DESC`,
        //     {
        //         type: QueryTypes.SELECT
        //     }
        // );

        const leaderboard = await SignUp.findAll({
            attributes: ['name', 'totalExpense'],
            order: [['totalExpense', 'DESC']],
            raw: true
        });

        res.status(200).json({leaderboard: leaderboard});

    } catch (error) {
        logger.error('Error fetching expenses', {
            message: error.message,
            stack: error.stack
        });
        res.status(500).json({message: error.message});
    }
};

module.exports = {
    showLeaderBoard
};