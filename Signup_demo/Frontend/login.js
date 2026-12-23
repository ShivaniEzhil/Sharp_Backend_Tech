const Email = document.getElementById('loginEmail');
const Password = document.getElementById('loginPassword');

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