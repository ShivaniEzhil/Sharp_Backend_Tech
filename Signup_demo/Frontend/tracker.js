const amountInput = document.getElementById('expenseAmount');
const categoryInput = document.getElementById('category');

const premiumMessage = document.getElementById('premiumMessage');
const membershipPremium = document.getElementById('membershipPremium');

const leaderboardBtn = document.getElementById('leaderboardBtn');
const leaderboardSection = document.getElementById('leaderboardSection');
const leaderboardList = document.getElementById('leaderboardList');

const premiumReport = document.getElementById('premiumReport');
const reportContent = document.getElementById('reportContent');
const reportLocked = document.getElementById('reportLocked');

const reportFilter = document.getElementById('reportFilter');
const reportDate = document.getElementById('reportDate');

const reportTableBody = document.getElementById('reportTableBody');
const monthlyReportBody = document.getElementById('monthlyReportBody');

const downloadReport = document.getElementById('downloadReport');
const downloadMessage = document.getElementById('downloadMessage');

let isPremiumUser = false;

const reportYear = document.getElementById('reportYear');
const reportPeriodLabel = document.getElementById('reportPeriodLabel');

const addButton = document.getElementById('addExpense');
const ul = document.getElementById('expenseList');

const prevPageBtn = document.getElementById('prevPage');
const nextPageBtn = document.getElementById('nextPage');
const pageInfo = document.getElementById('pageInfo');
const totalExpenses = document.getElementById('totalExpenses');
const expensesPerPageSelect = document.getElementById('expensesPerPageSelect');

const noteInput = document.getElementById('note');

let currentPage = 1;

// Get the saved preference from localStorage
let expensesPerPage = Number(
    localStorage.getItem('expensesPerPage')
);

// Allowed page sizes
const allowedPageSizes = [5, 8, 10, 20, 25, 30, 40, 50, 100];

// If saved value is invalid, use 10
if (!allowedPageSizes.includes(expensesPerPage)) {
    expensesPerPage = 10;
}

// Set the dropdown to the saved value
expensesPerPageSelect.value = expensesPerPage;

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

        // Calculate total pages
        const totalPages = Math.max(
            1,
            Math.ceil(expenses.length / expensesPerPage)
        );

        // Make sure current page is valid
        if (currentPage > totalPages) {
            currentPage = totalPages;
        }

        // Calculate indexes
        const startIndex = (currentPage - 1) * expensesPerPage;
        const endIndex = startIndex + expensesPerPage;

        // Get expenses for current page
        const currentExpenses = expenses.slice(startIndex, endIndex);

        ul.innerHTML = '';

        currentExpenses.forEach((expense) => {
            const li = document.createElement('li');

            li.textContent = `₹ ${expense.expenseAmount} - ${expense.Description} - ${expense.Category} - Note: ${expense.note || 'No note'}`;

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
                        noteInput.value = '';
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
                noteInput.value = expense.note || '';
            });

            li.appendChild(editBtn);

            ul.appendChild(li);
        });

        // Display the current range
        const firstExpense = expenses.length === 0 ? 0 : startIndex + 1;

        const lastExpense = Math.min(
            endIndex,
            expenses.length
        );

        pageInfo.textContent =
            `${firstExpense}-${lastExpense} of ${expenses.length}`;

        // Update pagination buttons
        prevPageBtn.disabled = currentPage === 1;
        nextPageBtn.disabled = currentPage === totalPages;

        // Display total expenses
        totalExpenses.textContent =
            `Total Expenses: ${expenses.length}`;

        // Refresh premium report
        if (isPremiumUser) {
            renderPremiumReport();
        }

    } catch (error) {
        console.log(error);
    }
}

// Previous page
prevPageBtn.addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        displayExpenses();
    }
});

// Next page
nextPageBtn.addEventListener('click', () => {
    const totalPages = Math.ceil(expenses.length / expensesPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        displayExpenses();
    }
});

expensesPerPageSelect.addEventListener('change', () => {
    expensesPerPage = Number(expensesPerPageSelect.value);
    localStorage.setItem('expensesPerPage', expensesPerPage);
    currentPage = 1;
    displayExpenses();
});

addButton.addEventListener('click', async (event) => {

    event.preventDefault();

    const expenseAmount = Number(amountInput.value);
    const Description = descriptionInput.value.trim();
    const Category = categoryInput.value;

    if (!expenseAmount || expenseAmount < 0 || !Description) {
        alert('Please enter a valid amount and description');
        return;
    }

    const note = noteInput.value.trim();

    const expenseData = {
        expenseAmount,
        Description,
        Category,
        note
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
        categoryInput.value = 'Personal';
        noteInput.value = '';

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

        isPremiumUser = response.data.user.isPremium;

        if (isPremiumUser) {
            premiumMessage.style.display = 'block';
            membershipPremium.style.display = 'none';

            reportLocked.style.display = 'none';
            reportContent.style.display = 'block';

            downloadReport.disabled = false;
            downloadMessage.textContent = '';

            renderPremiumReport();

        } else {
            premiumMessage.style.display = 'none';
            membershipPremium.style.display = 'block';

            reportLocked.style.display = 'block';
            reportContent.style.display = 'none';

            downloadReport.disabled = true;
            downloadMessage.textContent =
                'Upgrade to Premium to download your report.';
        }

    } catch (error) {
        console.log(error.response?.data || error.message);

        isPremiumUser = false;
        reportLocked.style.display = 'block';
        reportContent.style.display = 'none';
        downloadReport.disabled = true;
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

                li.textContent = `${user.name} - ₹${Number(user.totalExpense).toFixed(2)}`;

                leaderboardList.appendChild(li);
            });
        }

        leaderboardSection.style.display = 'block';
    } catch (error) {
        console.log(error.response?.data || error.message);
        alert('Unable to load leaderboard');
    }
})

// Set today's date as the default report date
reportDate.value = new Date().toLocaleDateString('en-CA');

function getExpenseDate(expense) {
    if (!expense.createdAt) {
        return null;
    }

    const date = new Date(expense.createdAt);

    if (isNaN(date.getTime())) {
        return null;
    }

    return date;
}


// Filter expenses based on daily, weekly or monthly selection
function getFilteredExpenses() {

    const selectedDate = new Date(reportDate.value + 'T00:00:00');

    if (isNaN(selectedDate.getTime())) {
        return [];
    }

    const filter = reportFilter.value;

    return expenses.filter(expense => {

        const expenseDate = getExpenseDate(expense);

        if (!expenseDate) {
            return false;
        }

        const sameDay =
            expenseDate.getFullYear() === selectedDate.getFullYear() &&
            expenseDate.getMonth() === selectedDate.getMonth() &&
            expenseDate.getDate() === selectedDate.getDate();

        if (filter === 'daily') {
            return sameDay;
        }

        if (filter === 'weekly') {

            const startOfWeek = new Date(selectedDate);
            const day = startOfWeek.getDay();

            const difference = day === 0 ? 6 : day - 1;

            startOfWeek.setDate(startOfWeek.getDate() - difference);
            startOfWeek.setHours(0, 0, 0, 0);

            const endOfWeek = new Date(startOfWeek);
            endOfWeek.setDate(endOfWeek.getDate() + 7);

            return expenseDate >= startOfWeek &&
                   expenseDate < endOfWeek;
        }

        if (filter === 'monthly') {

            return expenseDate.getFullYear() === selectedDate.getFullYear() &&
                   expenseDate.getMonth() === selectedDate.getMonth();
        }

        return false;
    });
}


// Display the selected report
function renderPremiumReport() {

    if (!isPremiumUser) {
        return;
    }

    const filteredExpenses = getFilteredExpenses();

    const selectedDate = new Date(reportDate.value + 'T00:00:00');

    if (isNaN(selectedDate.getTime())) {
        return;
    }

    reportYear.textContent = selectedDate.getFullYear();

    const filter = reportFilter.value;

    if (filter === 'daily') {
        reportPeriodLabel.textContent =
            selectedDate.toLocaleDateString();
    } else if (filter === 'weekly') {
        reportPeriodLabel.textContent = 'Weekly Report';
    } else {
        reportPeriodLabel.textContent =
            selectedDate.toLocaleString('default', {
                month: 'long',
                year: 'numeric'
            });
    }

    reportTableBody.innerHTML = '';

    let totalExpenseAmount = 0;

    filteredExpenses.forEach(expense => {

        const expenseDate = getExpenseDate(expense);

        const amount = Number(expense.expenseAmount) || 0;

        totalExpenseAmount += amount;

        const row = document.createElement('tr');

        const values = [
            expenseDate.toLocaleDateString(),
            expense.Description,
            expense.Category,
            '₹0.00',
            `₹${amount.toFixed(2)}`
        ];

        values.forEach(value => {
            const td = document.createElement('td');
            td.textContent = value;
            row.appendChild(td);
        });

        reportTableBody.appendChild(row);
    });

    if (filteredExpenses.length === 0) {
        reportTableBody.innerHTML = `
            <tr>
                <td colspan="5">No transactions found for this period.</td>
            </tr>
        `;
    }

    // Income is zero until income records are connected
    const totalIncomeAmount = 0;
    const savings = totalIncomeAmount - totalExpenseAmount;

    document.getElementById('totalIncome').textContent =
        `₹${totalIncomeAmount.toFixed(2)}`;

    document.getElementById('totalExpense').textContent =
        `₹${totalExpenseAmount.toFixed(2)}`;

    document.getElementById('totalSavings').textContent =
        `₹${savings.toFixed(2)}`;

    document.getElementById('tableIncome').textContent =
        `₹${totalIncomeAmount.toFixed(2)}`;

    document.getElementById('tableExpense').textContent =
        `₹${totalExpenseAmount.toFixed(2)}`;

    renderMonthlyReport();
}


// Display monthly expense summary for the selected year
function renderMonthlyReport() {

    monthlyReportBody.innerHTML = '';

    const selectedYear = new Date(
        reportDate.value + 'T00:00:00'
    ).getFullYear();

    const monthlyExpenses = {};

    for (let month = 0; month < 12; month++) {
        monthlyExpenses[month] = 0;
    }

    expenses.forEach(expense => {

        const date = getExpenseDate(expense);

        if (!date || date.getFullYear() !== selectedYear) {
            return;
        }

        monthlyExpenses[date.getMonth()] +=
            Number(expense.expenseAmount) || 0;
    });

    Object.keys(monthlyExpenses).forEach(month => {

        const expenseAmount = monthlyExpenses[month];

        const row = document.createElement('tr');

        const monthName = new Date(
            selectedYear,
            Number(month)
        ).toLocaleString('default', {
            month: 'long'
        });

        const values = [
            monthName,
            '₹0.00',
            `₹${expenseAmount.toFixed(2)}`,
            `₹${(-expenseAmount).toFixed(2)}`
        ];

        values.forEach(value => {
            const td = document.createElement('td');
            td.textContent = value;
            row.appendChild(td);
        });

        monthlyReportBody.appendChild(row);
    });
}


// Change report when filter or date changes
reportFilter.addEventListener('change', renderPremiumReport);
reportDate.addEventListener('change', renderPremiumReport);

downloadReport.addEventListener('click', () => {

    if (!isPremiumUser) {
        return;
    }

    const filteredExpenses = getFilteredExpenses();

    let csv = 'Date,Description,Category,Income,Expense\n';

    filteredExpenses.forEach(expense => {

        const date = getExpenseDate(expense);

        const description = `"${String(expense.Description || '').replace(/"/g, '""')}"`;
        const category = `"${String(expense.Category || '').replace(/"/g, '""')}"`;

        csv += `${date.toLocaleDateString()},${description},${category},0,${Number(expense.expenseAmount) || 0}\n`;
    });

    const blob = new Blob([csv], {
        type: 'text/csv;charset=utf-8;'
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');

    link.href = url;
    link.download = 'Expense_Report.csv';

    link.click();

    URL.revokeObjectURL(url);
});