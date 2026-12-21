const Name = document.getElementById('username');
const Email = document.getElementById('email');
const Password = document.getElementById('password');

API = 'http://localhost:3000/users/signup';

const form = document.getElementById('signUpForm');
form.addEventListener('submit', async (event)=>{
    event.preventDefault();

    try{
        const usernameValue = Name.value;
        const emailValue = Email.value;
        const passwordValue = Password.value;

        const dataValue = {
            name: usernameValue,
            email: emailValue,
            password: passwordValue
        }

        const postResponse = await axios.post(API, dataValue);

        alert("signed up successfully!");

        console.log(postResponse.data.message);

        window.location.href = './tracker.html';

        Name.value = '';
        Email.value = '';
        Password.value = '';
    }
    catch(error){
        alert("signup failed");
        console.log(error.message);
    }
})