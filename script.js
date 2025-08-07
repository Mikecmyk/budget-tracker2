//track total income and expenses
let totalIncome = 0;
let totalExpenses = 0;

// Function to add a new income row
function addIncomeRow() {
    const transaction = document.getElementById("income-transaction").value;
    const description = document.getElementById("income-description").value;
    const amount = parseFloat(document.getElementById("income-amount").value);

    //check if all fields are filled
    if (transaction && description && !isNaN(amount)) {
        const tableBody = document.getElementById("income-table").getElementsByTagName("tbody")[0];
        const newRow = document.createElement("tr");

// Create a new row with the input values
        newRow.innerHTML = `
            <td>${transaction}</td>
            <td>${description}</td>
            <td>${amount.toFixed(2)}</td>
             <td><button onclick="deleteRow(this)">Delete</button></td> 
        `;

        tableBody.appendChild(newRow);

        // Update total income
        totalIncome += amount;
        updateSummary();

        alert("Income added successfully!");

        // Clear inputs
        document.getElementById("income-transaction").value = '';
        document.getElementById("income-description").value = '';
        document.getElementById("income-amount").value = '';
    } else {
        alert("Please fill in all income fields.");
    }
}

// Function to add a new expense row
function addExpenseRow() {
    const transaction = document.getElementById("expense-transaction").value;
    const description = document.getElementById("expense-description").value;
    const amount = parseFloat(document.getElementById("expense-amount").value);

    //check if all fields are filled
    if (transaction && description && !isNaN(amount)) {
        const tableBody = document.getElementById("expense-table").getElementsByTagName("tbody")[0];
        const newRow = document.createElement("tr");

// Create a new row with the input values
        newRow.innerHTML = `
            <td>${transaction}</td>
            <td>${description}</td>
            <td>${amount.toFixed(2)}</td>
            <td><button onclick="deleteRow(this)">Delete</button></td>
        `;

        tableBody.appendChild(newRow);

        // Update total expenses
        totalExpenses += amount;
        updateSummary();

        alert("Expense added successfully!");

        document.getElementById("expense-transaction").value = '';
        document.getElementById("expense-description").value = '';
        document.getElementById("expense-amount").value = '';
    } else {
        alert("Please fill in all expense fields.");
    }
}

// Function to update the summary section
function updateSummary() {
    document.getElementById("total-income").innerText = totalIncome.toFixed(2);
    document.getElementById("total-expenses").innerText = totalExpenses.toFixed(2);
    document.getElementById("current-balance").innerText = (totalIncome - totalExpenses).toFixed(2);
}

// Function to delete a row
function deleteRow(button) {
    const row = button.parentNode.parentNode;
    const table = row.parentNode;
    const amount = parseFloat(row.cells[2].innerText);

    // Update total income or expenses based on the table
    if (table.id === "income-table") {
        totalIncome -= amount;
    } else if (table.id === "expense-table") {
        totalExpenses -= amount;
    }

    row.remove();
    updateSummary();
}

// Set a cookie to store the budget tracker name
document.cookie = "name=BudgetTracker; expires=Wed, 10 August 2025 12:00:00:00 UTC; path=/";
document.addEventListener("DOMContentLoaded", () => {
    updateSummary();
});