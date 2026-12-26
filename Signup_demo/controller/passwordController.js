const { sendEmail } = require('../services/emailServices');
const { SignUp, ForgotPasswordRequest } = require('../models');
const bcrypt = require('bcrypt');
const signupModel = require('../models/signup');
const logger = require('../utils/logger');

const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        if (typeof email !== 'string' || !email.trim()) {
            return res.status(400).json({
                message: "Email is required"
            });
        }

        const user = await SignUp.findOne({
            where: { email: email.trim() }
        });

        if (!user) {
            return res.status(200).json({
                message: "If the email is registered, a reset link will be sent."
            });
        }

        // Generate a unique reset ID
        const { v4: uuidv4 } = await import('uuid');

        const requestId = uuidv4();

        // Save the reset request in the database
        await ForgotPasswordRequest.create({
            id: requestId,
            signupTableId: user.id,
            isActive: true
        });

        // Generate reset URL
        const resetUrl = `http://localhost:3000/password/resetpassword/${requestId}`;

        // Send reset link through email
        await sendEmail(user.email, resetUrl);

        res.status(200).json({
            message: "If the email is registered, a reset link will be sent."
        });

    } catch (error) {
        logger.error('Error fetching expenses', {
            message: error.message,
            stack: error.stack
        });

        res.status(500).json({
            message: "Unable to process your request"
        });
    }
};

const resetPasswordPage = async (req, res) => {
    try {
        const { requestId } = req.params;

        // Check whether the reset request exists and is active
        const request = await ForgotPasswordRequest.findOne({
            where: {
                id: requestId,
                isActive: true
            }
        });

        if (!request) {
            return res.status(400).send(`
                <h2>Invalid or expired password reset link.</h2>
                <p>Please request a new password reset link.</p>
            `);
        }

        // Display the new password form
        res.send(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Reset Password</title>
            </head>
            <body>
                <h2>Reset Your Password</h2>

                <form id="resetPasswordForm">
                    <label>Enter New Password:</label>
                    <input type="password" id="newPassword" required />

                    <button type="submit">Update Password</button>
                </form>

                <p id="message"></p>

                <script>
                    const form = document.getElementById('resetPasswordForm');

                    form.addEventListener('submit', async (event) => {
                        event.preventDefault();

                        const password = document.getElementById('newPassword').value;

                        try {
                            const response = await fetch('/password/resetpassword/${requestId}', {
                                method: 'POST',
                                headers: {
                                    'Content-Type': 'application/json'
                                },
                                body: JSON.stringify({ password })
                            });

                            const data = await response.json();

                            document.getElementById('message').innerText = data.message;

                            if (response.ok) {
                                form.style.display = 'none';
                            }

                        } catch (error) {
                            document.getElementById('message').innerText =
                                'Something went wrong. Please try again.';
                        }
                    });
                </script>
            </body>
            </html>
        `);

    } catch (error) {
        logger.error('Error fetching expenses', {
            message: error.message,
            stack: error.stack
        });
        res.status(500).send("Something went wrong");
    }
};

const updatePassword = async (req, res) => {
    try {
        const { requestId } = req.params;
        const { password } = req.body;

        if (typeof password !== 'string' || !password.trim()) {
            return res.status(400).json({
                message: "New password is required"
            });
        }

        // Check whether the reset request is valid and active
        const request = await ForgotPasswordRequest.findOne({
            where: {
                id: requestId,
                isActive: true
            }
        });

        if (!request) {
            return res.status(400).json({
                message: "Invalid or expired reset link"
            });
        }

        // Find the user associated with this reset request
        const user = await signupModel.findByPk(request.signupTableId);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Hash the new password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Update the user's password
        user.password = hashedPassword;
        await user.save();

        // Deactivate the reset request
        request.isActive = false;
        await request.save();

        res.status(200).json({
            message: "Password updated successfully. You can now log in."
        });

    } catch (error) {
        logger.error('Error fetching expenses', {
            message: error.message,
            stack: error.stack
        });

        res.status(500).json({
            message: "Unable to update password"
        });
    }
};

module.exports = { forgotPassword, resetPasswordPage, updatePassword };