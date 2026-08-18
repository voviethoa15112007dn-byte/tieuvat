let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function formatMoney(number) {
    return number.toLocaleString("vi-VN") + "đ";
}

function addExpense() {
    const moneyInput = document.getElementById("money");
    const contentInput = document.getElementById("content");

    const money = Number(moneyInput.value);
    const content = contentInput.value.trim();

    if (money <= 0 || content === "") {
        alert("Vui lòng nhập đầy đủ số tiền và nội dung!");
        return;
    }

    const expense = {
        id: Date.now(),
        money: money,
        content: content
    };

    expenses.push(expense);

    saveData();
    displayExpenses();

    moneyInput.value = "";
    contentInput.value = "";
}

function displayExpenses() {
    const list = document.getElementById("expenseList");
    const totalElement = document.getElementById("total");

    list.innerHTML = "";

    let total = 0;

    expenses.forEach(function(expense) {
        total += expense.money;

        const li = document.createElement("li");

        li.innerHTML = `
            <span>
                ${expense.content}
                <strong>${formatMoney(expense.money)}</strong>
            </span>

            <button class="delete" onclick="deleteExpense(${expense.id})">
                Xóa
            </button>
        `;

        list.appendChild(li);
    });

    totalElement.textContent = formatMoney(total);
}

function deleteExpense(id) {
    expenses = expenses.filter(function(expense) {
        return expense.id !== id;
    });

    saveData();
    displayExpenses();
}

function resetAll() {
    if (confirm("Bạn có chắc muốn xóa tất cả khoản chi?")) {
        expenses = [];

        saveData();
        displayExpenses();
    }
}

function saveData() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

displayExpenses();