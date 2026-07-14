let transactions =
    JSON.parse(localStorage.getItem("transactions")) || [];


function addTransaction() {

    let description =
        document.getElementById("description").value;

    let amount =
        Number(document.getElementById("amount").value);

    let type =
        document.getElementById("type").value;

    let category =
        document.getElementById("category").value;

    let date =
        document.getElementById("date").value;


    if (description === "" || amount <= 0 || date === "") {

        alert("Fill all fields correctly");

        return;

    }


    let transaction = {

        description: description,
        amount: amount,
        type: type,
        category: category,
        date: date

    };


    transactions.push(transaction);

    saveTransactions();

    displayTransactions();

    updateBalance();


    document.getElementById("description").value = "";

    document.getElementById("amount").value = "";

    document.getElementById("date").value = "";

}


function deleteTransaction(index) {

    transactions.splice(index, 1);

    saveTransactions();

    displayTransactions();

    updateBalance();

}


function saveTransactions() {

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}


function displayTransactions() {

    let list =
        document.getElementById("transactions");

    let filter =
        document.getElementById("filter").value;


    list.innerHTML = "";


    transactions.forEach(function(transaction, index) {


        if (
            filter !== "all" &&
            transaction.type !== filter
        ) {

            return;

        }


        let item =
            document.createElement("li");


        item.innerHTML = `

            <span>

                <strong>
                    ${transaction.description}
                    - $${transaction.amount}
                </strong>

                <br>

                🏷️ ${transaction.category || "Other"}

                |

                📅 ${transaction.date || "No Date"}

                <br>

                ${transaction.type}

            </span>


            <button onclick="deleteTransaction(${index})">

                Delete

            </button>

        `;


        list.appendChild(item);

    });

}


function updateBalance() {

    let balance = 0;

    let income = 0;

    let expense = 0;


    transactions.forEach(function(transaction) {


        if (transaction.type === "income") {

            income += transaction.amount;

            balance += transaction.amount;

        } else {

            expense += transaction.amount;

            balance -= transaction.amount;

        }

    });


    document.getElementById("balance").textContent =
        balance.toFixed(2);


    document.getElementById("income").textContent =
        income.toFixed(2);


    document.getElementById("expense").textContent =
        expense.toFixed(2);


    updateChart(income, expense);

}


function updateChart(income, expense) {

    let highest =
        Math.max(income, expense);


    let incomeWidth = 0;

    let expenseWidth = 0;


    if (highest > 0) {

        incomeWidth =
            (income / highest) * 100;

        expenseWidth =
            (expense / highest) * 100;

    }


    document.getElementById("incomeBar").style.width =
        incomeWidth + "%";


    document.getElementById("expenseBar").style.width =
        expenseWidth + "%";

}


displayTransactions();

updateBalance();