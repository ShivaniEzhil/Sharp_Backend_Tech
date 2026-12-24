const Email = document.getElementById('loginEmail');
const Password = document.getElementById('loginPassword');

const forgotPasswordLink = document.getElementById('forgotPasswordLink');
const forgotPasswordForm = document.getElementById('forgotPasswordForm');

const API = 'http://localhost:3000/users/login';

const form = document.getElementById('loginForm');

form.addEventListener('submit', async (event) => {
    event.preventDefault();

    try {
        const dataValue = {
            email: Email.value,
            password: Password.value
        };

        const response = await axios.post(API, dataValue);

        localStorage.setItem('token', response.data.token);
        localStorage.setItem('userId', response.data.userId);

        console.log("Token:", localStorage.getItem('token'));
        
        alert("Logged in successfully!");

        console.log(response.data.message);

        window.location.href = './tracker.html';

    } catch (error) {
        alert("Login failed");
        console.log(error.message);
    }
});

forgotPasswordLink.addEventListener('click', (event) => {
    event.preventDefault();

    forgotPasswordForm.style.display = 'block';
});

forgotPasswordForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const email = document.getElementById('forgotEmail').value.trim();

    try {
        const response = await axios.post(
            'http://localhost:3000/password/forgotpassword',
            { email: email }
        );

        alert(response.data.message);

        forgotPasswordForm.reset();

    } catch (error) {
        console.log(error);

        alert(error.response?.data?.message || 'Something went wrong');
    }
});