const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const newsletterController = require('../controllers/newsletterController');
const validate = require('../middleware/validate');

// Validation middleware
const newsletterValidation = [
    body('email')
        .isEmail()
        .normalizeEmail()
        .withMessage('Please provide a valid email address')
];

// Routes
router.post('/subscribe', 
    newsletterValidation,
    validate,
    newsletterController.subscribe
);

router.get('/confirm/:token', 
    newsletterController.confirmSubscription
);

router.post('/unsubscribe', 
    newsletterValidation,
    validate,
    newsletterController.unsubscribe
);

module.exports = router;