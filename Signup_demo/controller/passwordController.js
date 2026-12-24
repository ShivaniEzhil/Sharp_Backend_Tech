const { sendEmail } = require('../services/emailServices');

const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        // Check whether email is provided
        if (!email || !email.trim()) {
            return res.status(400).json({
                message: "Email is required"
            });
        }

        // Send dummy email using Brevo
        await sendEmail(email.trim());

        res.status(200).json({
            message: "Email sent successfully. Please check your inbox."
        });

    } catch (error) {
        console.log("Email sending error:", error);

        res.status(500).json({
            message: "Unable to send email"
        });
    }
};

module.exports = { forgotPassword };