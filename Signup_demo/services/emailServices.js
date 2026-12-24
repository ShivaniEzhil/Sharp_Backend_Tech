const SibApiV3Sdk = require('sib-api-v3-sdk');

const defaultClient = SibApiV3Sdk.ApiClient.instance;

const apiKey = defaultClient.authentications['api-key'];
apiKey.apiKey = process.env.SEB_API_KEY;

// Create transactional email API instance
const emailApi = new SibApiV3Sdk.TransactionalEmailsApi();

const sendEmail = async (userEmail) => {

    const email = new SibApiV3Sdk.SendSmtpEmail();

    email.sender = {
        name: process.env.SEB_SENDER_NAME,
        email: process.env.SEB_SENDER_EMAIL
    };

    email.to = [
        {
            email: userEmail
        }
    ];

    email.subject = "Forgot Password - Expense Tracker";

    email.textContent =
        "Hello! This is a test email from Expense Tracker. Your forgot password request was received.";

    const response = await emailApi.sendTransacEmail(email);

    return response;
};

module.exports = { sendEmail };
