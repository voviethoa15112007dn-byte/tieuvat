let expenses = JSON.parse(
    localStorage.getItem("expenses")
) || [];


// =========================
// FORMAT MONEY
// =========================

function formatMoney(number) {
    return number.toLocaleString("vi-VN") + "đ";
}


// =========================
// DATE
// =========================

function showCurrentDate() {

    const dateElement =
        document.getElementById("currentDate");

    const now = new Date();

    const date = now.toLocaleDateString(
        "vi-VN",
        {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );

    dateElement.textContent = date;
}


// =========================
// ADD EXPENSE
// =========================

document
    .getElementById("expenseForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const moneyInput =
            document.getElementById("money");

        const contentInput =
            document.getElementById("content");

        const money =
            Number(moneyInput.value);

        const content =
            contentInput.value.trim();


        if (money <= 0 || content === "") {

            showToast(
                "Vui lòng nhập đầy đủ thông tin!"
            );

            return;
        }


        const expense = {

            id: Date.now(),

            money: money,

            content: content,

            time: new Date().toLocaleTimeString(
                "vi-VN",
                {
                    hour: "2-digit",
                    minute: "2-digit"
                }
            )

        };


        expenses.unshift(expense);


        saveData();

        displayExpenses();


        moneyInput.value = "";

        contentInput.value = "";

        moneyInput.focus();


        showToast(
            "Đã thêm khoản chi thành công!"
        );

    });


// =========================
// DISPLAY
// =========================

function displayExpenses() {

    const list =
        document.getElementById("expenseList");

    const emptyState =
        document.getElementById("emptyState");

    const totalElement =
        document.getElementById("total");

    const countElement =
        document.getElementById("expenseCount");

    const averageElement =
        document.getElementById("average");

    const historyCount =
        document.getElementById("historyCount");


    list.innerHTML = "";


    let total = 0;


    expenses.forEach(function(expense) {

        total += expense.money;


        const li =
            document.createElement("li");

        li.className = "expense-item";


        li.innerHTML = `

            <div class="expense-left">

                <div class="expense-icon">
                    💸
                </div>

                <div class="expense-info">

                    <div class="expense-name">
                        ${escapeHTML(expense.content)}
                    </div>

                    <div class="expense-time">
                        Hôm nay • ${expense.time || "--:--"}
                    </div>

                </div>

            </div>


            <div class="expense-right">

                <span class="expense-money">
                    -${formatMoney(expense.money)}
                </span>

                <button
                    class="delete-button"
                    onclick="deleteExpense(${expense.id})"
                    title="Xóa khoản chi"
                >
                    ×
                </button>

            </div>

        `;


        list.appendChild(li);

    });


    // Tổng tiền

    totalElement.textContent =
        formatMoney(total);


    // Số giao dịch

    countElement.textContent =
        expenses.length;


    // Trung bình

    const average =
        expenses.length > 0
            ? total / expenses.length
            : 0;


    averageElement.textContent =
        formatMoney(Math.round(average));


    // Số khoản ở lịch sử

    historyCount.textContent =
        expenses.length + " khoản";


    // Empty state

    if (expenses.length === 0) {

        emptyState.style.display = "block";

    } else {

        emptyState.style.display = "none";

    }

}


// =========================
// DELETE
// =========================

function deleteExpense(id) {

    const expense =
        expenses.find(
            item => item.id === id
        );


    expenses =
        expenses.filter(
            item => item.id !== id
        );


    saveData();

    displayExpenses();


    if (expense) {

        showToast(
            `Đã xóa "${expense.content}"`
        );

    }

}


// =========================
// RESET
// =========================

function resetAll() {

    if (expenses.length === 0) {

        showToast(
            "Hiện chưa có dữ liệu để xóa."
        );

        return;
    }


    const confirmed =
        confirm(
            "Bạn có chắc chắn muốn xóa toàn bộ lịch sử chi tiêu?"
        );


    if (!confirmed) {
        return;
    }


    expenses = [];


    saveData();

    displayExpenses();


    showToast(
        "Đã xóa toàn bộ dữ liệu."
    );

}


// =========================
// SAVE
// =========================

function saveData() {

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );

}


// =========================
// TOAST
// =========================

let toastTimeout;

function showToast(message) {

    const toast =
        document.getElementById("toast");

    const toastMessage =
        document.getElementById("toastMessage");


    toastMessage.textContent =
        message;


    toast.classList.add("show");


    clearTimeout(toastTimeout);


    toastTimeout =
        setTimeout(function() {

            toast.classList.remove("show");

        }, 2500);

}


// =========================
// SECURITY
// =========================

function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}


// =========================
// START
// =========================

showCurrentDate();

displayExpenses();