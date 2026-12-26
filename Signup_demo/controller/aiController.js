const { suggestCategory } = require('../services/geminiServices');
const logger = require('../utils/logger');

const getCategory = async (req, res) => {
    try {
        const { description } = req.body;

        if (!description || !description.trim()) {
            return res.status(400).json({
                message: 'Expense description is required'
            });
        }

        const category = await suggestCategory(description.trim());

        const allowedCategories = [
            'Food',
            'Utilities',
            'Transportation',
            'Entertainment',
            'Personal',
            'Family',
            'Work',
            'Other'
        ];

        if (!allowedCategories.includes(category)) {
            return res.status(500).json({
                message: 'AI returned an invalid category'
            });
        }

        res.status(200).json({
            category: category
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

module.exports = {
    getCategory
};