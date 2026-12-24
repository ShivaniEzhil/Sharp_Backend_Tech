const amountInput = document.getElementById('expenseAmount');
const categoryInput = document.getElementById('category');

const premiumMessage = document.getElementById('premiumMessage');
const membershipPremium = document.getElementById('membershipPremium');

const leaderboardBtn = document.getElementById('leaderboardBtn');
const leaderboardSection = document.getElementById('leaderboardSection');
const leaderboardList = document.getElementById('leaderboardList');

const addButton = document.getElementById('addExpense');
const ul = document.getElementById('expenseList');

//AI Category
const descriptionInput = document.getElementById('description');
descriptionInput.addEventListener('change', async () => {
    const description = descriptionInput.value.trim();

    if (!description) {
        return;
    }

    try {
        const response = await axios.post('http://localhost:3000/ai/suggest-category',
            {
                description: description
            }
        );

        categoryInput.value = response.data.category;

        console.log("AI suggested category:", response.data.category);

    } catch (error) {
        console.log(
            "Category suggestion failed:",
            error.response?.data || error.message
        );
    }
});

const API = "http://localhost:3000/expenses";

let expenses = [];
let editExpenseId = null;

const token = localStorage.getItem('token');

if (!token) {
    alert("Please login first");
    window.location.href = './login.html';
}else{
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}

const ORDER_API = 'http://localhost:3000/orders/create-order';

async function displayExpenses() {
    try {
        const response = await axios.get(API);

        expenses = response.data.expense;

        ul.innerHTML = '';

        expenses.forEach((expense) => {
            const li = document.createElement('li');

            li.textContent = `₹ ${expense.expenseAmount} - ${expense.Description} - ${expense.Category}`;

            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Delete';
            deleteBtn.className = 'delete-btn';

            deleteBtn.addEventListener('click', async () => {
                try {
                    await axios.delete(`${API}/${expense.id}`);

                    if (editExpenseId === expense.id) {
                        editExpenseId = null;

                        amountInput.value = '';
                        descriptionInput.value = '';
                        categoryInput.value = '';
                    }

                    await displayExpenses();
                } catch (error) {
                    console.log(error);
                }
            });

            li.appendChild(deleteBtn);

            const editBtn = document.createElement('button');
            editBtn.textContent = 'Edit';
            editBtn.className = 'edit-btn';

            editBtn.addEventListener('click', () => {

                editExpenseId = expense.id;

                amountInput.value = expense.expenseAmount;
                descriptionInput.value = expense.Description;
                categoryInput.value = expense.Category;
            });

            li.appendChild(editBtn);

            ul.appendChild(li);
        });
    } catch (error) {
        console.log(error);
    }
}


addButton.addEventListener('click', async (event) => {

    event.preventDefault();

    const expenseAmount = Number(amountInput.value);
    const Description = descriptionInput.value.trim();
    const Category = categoryInput.value;

    if (!expenseAmount || expenseAmount < 0 || !Description) {
        alert('Please enter a valid amount and description');
        return;
    }

    const expenseData = {
        expenseAmount,
        Description,
        Category
    };

    try {
        if (editExpenseId) {
            await axios.put(`${API}/${editExpenseId}`, expenseData);

            editExpenseId = null;

            addButton.textContent = 'Add Expense';
        } else {
            await axios.post(API, expenseData);

        }

        amountInput.value = '';
        descriptionInput.value = '';
        categoryInput.value = 'personal';

        displayExpenses();

    } catch (error) {
        console.log(error);
    }

});

displayExpenses();



membershipPremium.addEventListener('click', async () => {
    try {
        const response = await axios.post(ORDER_API, {});

        const paymentSessionId = response.data.paymentSessionId;

        localStorage.setItem('pendingOrderId', response.data.orderId);

        const cashfree = Cashfree({
            mode: 'sandbox'
        });

        cashfree.checkout({
            paymentSessionId: paymentSessionId,
            redirectTarget: '_self'
        });

    } catch (error) {
        console.log(error.response?.data || error.message);
        alert('Unable to create order');
    }
});


async function verifyOrder(orderId) {
    try {
        const response = await axios.post(
            'http://localhost:3000/orders/verify-payment',
            { orderId }
        );

        if (response.data.status === 'SUCCESSFUL') {
            alert('Transaction successful');
        } 
        else if (response.data.status === 'FAILED') {
            alert('TRANSACTION FAILED');
        } 
        else {
            alert('Payment is still pending');
        }

    } catch (error) {
        console.log(error.response?.data || error.message);
        alert('Unable to verify payment');
    }
}


async function verifyPayment() {

    const urlParams = new URLSearchParams(window.location.search);

    // Get order ID from URL or localStorage
    const orderId = urlParams.get('order_id') ||
                    localStorage.getItem('pendingOrderId');

    if (!orderId) {
        return;
    }

    try {
        const response = await axios.post(
            'http://localhost:3000/orders/verify-payment',
            { orderId }
        );

        if (response.data.status === 'SUCCESSFUL') {

            alert('Transaction successful');

            localStorage.removeItem('pendingOrderId');

            await checkPremiumStatus();

        } else if (response.data.status === 'FAILED') {

            alert('TRANSACTION FAILED');

            localStorage.removeItem('pendingOrderId');

        } else {

            alert('Payment is still pending. Please check again.');
        }

    } catch (error) {

        console.log(error.response?.data || error.message);

        alert('Unable to verify payment');
    }

    window.history.replaceState(
        {},
        document.title,
        window.location.pathname
    );
}

window.addEventListener('pageshow', verifyPayment);

async function checkPremiumStatus() {
    try {
        const response = await axios.get('http://localhost:3000/users/profile');

        if (response.data.user.isPremium) {
            premiumMessage.style.display = 'block';
            membershipPremium.style.display = 'none';
        } else {
            premiumMessage.style.display = 'none';
            membershipPremium.style.display = 'block';
        }

    } catch (error) {
        console.log(error.response?.data || error.message);
    }
}
checkPremiumStatus();

leaderboardBtn.addEventListener('click', async()=>{
    try {
        const response = await axios.get('http://localhost:3000/premium/showleaderboard');

        const leaderboard = response.data.leaderboard;
        leaderboardList.innerHTML = '';

        if (leaderboard.length === 0) {
            leaderboardList.innerHTML = '<li>No expenses found.</li>';
        } 
        else {
            leaderboard.forEach((user, index) => {
                const li = document.createElement('li');

                li.textContent = `${index + 1}. ${user.name} - ₹${Number(user.totalExpense).toFixed(2)}`;

                leaderboardList.appendChild(li);
            });
        }

        leaderboardSection.style.display = 'block';
    } catch (error) {
        console.log(error.response?.data || error.message);
        alert('Unable to load leaderboard');
    }
})