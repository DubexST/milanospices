const logger = require('../utils/logger');

module.exports = (err, req, res, next) => {
    logger.error(err.stack);

    res.status(err.status || 500).json({
        success: false,
        message: process.env.NODE_ENV === 'production' 
            ? 'An unexpected error occurred'
            : err.message
    });
};