const express = require('express');
const router = express.Router();
const newsletterRoutes = require('./newsletter');

router.use('/newsletter', newsletterRoutes);

// Health check endpoint
router.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK' });
});

module.exports = router;