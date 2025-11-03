const Subscriber = require('../models/Subscriber');
const crypto = require('crypto');
const sendEmail = require('../utils/email');
const logger = require('../utils/logger');

exports.subscribe = async (req, res) => {
    try {
        const { email } = req.body;

        // Check if subscriber already exists
        let subscriber = await Subscriber.findOne({ email });

        if (subscriber) {
            if (subscriber.status === 'active') {
                return res.status(400).json({
                    success: false,
                    message: 'This email is already subscribed to our newsletter.'
                });
            } else if (subscriber.status === 'pending') {
                // Resend confirmation email
                await sendConfirmationEmail(subscriber);
                return res.status(200).json({
                    success: true,
                    message: 'Confirmation email has been resent. Please check your inbox.'
                });
            }
        }

        // Create new subscriber
        const confirmationToken = crypto.randomBytes(32).toString('hex');
        subscriber = new Subscriber({
            email,
            confirmationToken
        });

        await subscriber.save();
        await sendConfirmationEmail(subscriber);

        res.status(201).json({
            success: true,
            message: 'Please check your email to confirm your subscription.'
        });

    } catch (error) {
        logger.error('Newsletter subscription error:', error);
        res.status(500).json({
            success: false,
            message: 'An error occurred while processing your subscription.'
        });
    }
};

exports.confirmSubscription = async (req, res) => {
    try {
        const { token } = req.params;

        const subscriber = await Subscriber.findOne({ confirmationToken: token });

        if (!subscriber) {
            return res.status(400).json({
                success: false,
                message: 'Invalid or expired confirmation token.'
            });
        }

        subscriber.status = 'active';
        subscriber.confirmationToken = undefined;
        subscriber.confirmedAt = new Date();
        await subscriber.save();

        // Send welcome email
        await sendWelcomeEmail(subscriber);

        res.status(200).json({
            success: true,
            message: 'Your subscription has been confirmed. Welcome to Milano Spices newsletter!'
        });

    } catch (error) {
        logger.error('Subscription confirmation error:', error);
        res.status(500).json({
            success: false,
            message: 'An error occurred while confirming your subscription.'
        });
    }
};

exports.unsubscribe = async (req, res) => {
    try {
        const { email } = req.body;

        const subscriber = await Subscriber.findOne({ email });

        if (!subscriber || subscriber.status === 'unsubscribed') {
            return res.status(400).json({
                success: false,
                message: 'This email is not subscribed to our newsletter.'
            });
        }

        subscriber.status = 'unsubscribed';
        subscriber.unsubscribedAt = new Date();
        await subscriber.save();

        res.status(200).json({
            success: true,
            message: 'You have been successfully unsubscribed from our newsletter.'
        });

    } catch (error) {
        logger.error('Unsubscribe error:', error);
        res.status(500).json({
            success: false,
            message: 'An error occurred while processing your unsubscribe request.'
        });
    }
};

async function sendConfirmationEmail(subscriber) {
    const confirmationUrl = `${process.env.FRONTEND_URL}/confirm-subscription/${subscriber.confirmationToken}`;
    
    await sendEmail({
        to: subscriber.email,
        subject: 'Confirm Your Milano Spices Newsletter Subscription',
        html: `
            <h2>Welcome to Milano Spices Newsletter!</h2>
            <p>Thank you for subscribing to our newsletter. Please confirm your subscription by clicking the button below:</p>
            <a href="${confirmationUrl}" style="display: inline-block; padding: 10px 20px; background-color: #007bff; color: white; text-decoration: none; border-radius: 5px;">Confirm Subscription</a>
            <p>If the button doesn't work, you can copy and paste this link into your browser:</p>
            <p>${confirmationUrl}</p>
            <p>If you didn't request this subscription, you can ignore this email.</p>
        `
    });
}

async function sendWelcomeEmail(subscriber) {
    await sendEmail({
        to: subscriber.email,
        subject: 'Welcome to Milano Spices Newsletter!',
        html: `
            <h2>Thank you for confirming your subscription!</h2>
            <p>We're excited to have you join our community. You'll now receive updates about:</p>
            <ul>
                <li>New products and seasonal specials</li>
                <li>Cooking tips and recipes</li>
                <li>Exclusive offers and discounts</li>
                <li>Company news and updates</li>
            </ul>
            <p>Follow us on social media for more updates:</p>
            <p>
                <a href="https://facebook.com/milanospices">Facebook</a> |
                <a href="https://instagram.com/milanospices">Instagram</a> |
                <a href="https://twitter.com/milanospices">Twitter</a>
            </p>
        `
    });
}