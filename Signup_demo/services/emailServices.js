const SibApiV3Sdk = require('sib-api-v3-sdk');

const defaultClient = SibApiV3Sdk.ApiClient.instance;

const apiKey = defaultClient.authentications['api-key'];
apiKey.apiKey = process.env.SEB_API_KEY;

// Create transactional email API instance
const emailApi = new SibApiV3Sdk.TransactionalEmailsApi();

const sendEmail = async (userEmail, resetUrl) => {
    const email = new SibApiV3Sdk.SendSmtpEmail();

    email.sender = {
        name: process.env.SEB_SENDER_NAME,
        email: process.env.SEB_SENDER_EMAIL
    };

    email.to = [{ email: userEmail }];
    email.subject = "Expense Tracker - Reset Password";

    email.textContent = `Hello! You requested to reset your password. Click the link below to reset it: 
                            ${resetUrl}

                        If you did not request this, please ignore this email.`;

    const response = await emailApi.sendTransacEmail(email);
    return response;
};

module.exports = { sendEmail };
