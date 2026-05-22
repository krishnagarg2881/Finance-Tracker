const form = document.getElementById("transactionForm");

const description = document.getElementById("description");

const amount = document.getElementById("amount");

const type = document.getElementById("type");

const transactionList = document.getElementById("transactionList");

const balance = document.getElementById("balance");

const income = document.getElementById("income");

const expense = document.getElementById("expense");

const showRecordsBtn = document.getElementById("showRecordsBtn");

const recordsSection = document.getElementById("recordsSection");

const recordsList = document.getElementById("recordsList");


/* ARRAYS */

let transactions = [];

let records = [];


/* LOAD SAVED DATA */

loadTransactions();

loadRecords();


/* ADD TRANSACTION */

form.addEventListener("submit", function(e){

    e.preventDefault();

    const transaction = {

        id: Date.now(),

        description: description.value,

        amount: Number(amount.value),

        type: type.value

    };

    /* ADD TO ACTIVE TRANSACTIONS */

    transactions.push(transaction);

    /* ADD TO PERMANENT RECORDS */

    records.push(transaction);

    /* SAVE RECORDS */

    saveRecords();

    /* SHOW RECORDS */

    addRecordToDOM(transaction);

    /* SHOW IN MAIN UI */

    addTransactionToDOM(transaction);

    /* UPDATE BALANCE */

    updateValues();

    /* SAVE ACTIVE TRANSACTIONS */

    saveTransactions();

    /* RESET FORM */

    form.reset();

});


/* SHOW TRANSACTION IN UI */

function addTransactionToDOM(transaction){

    const li = document.createElement("li");

    li.classList.add(

        transaction.type === "income"

        ? "income-item"

        : "expense-item"

    );

    li.innerHTML = `
    
        <div>

            <strong>${transaction.description}</strong>

        </div>

        <div>

            ${transaction.type === "income" ? "+" : "-"}

            ₹${transaction.amount}

            <button 
                class="delete-btn"
                onclick="deleteTransaction(${transaction.id})"
            >
                X
            </button>

        </div>

    `;

    transactionList.appendChild(li);

}


/* DELETE TRANSACTION */

function deleteTransaction(id){

    transactions = transactions.filter(transaction =>

        transaction.id !== id

    );

    refreshUI();

    saveTransactions();

}


/* REFRESH MAIN UI */

function refreshUI(){

    transactionList.innerHTML = "";

    transactions.forEach(transaction => {

        addTransactionToDOM(transaction);

    });

    updateValues();

}


/* UPDATE BALANCE */

function updateValues(){

    let totalIncome = 0;

    let totalExpense = 0;

    transactions.forEach(transaction => {

        if(transaction.type === "income"){

            totalIncome += transaction.amount;

        }
        else{

            totalExpense += transaction.amount;

        }

    });

    const totalBalance = totalIncome - totalExpense;

    income.innerText = `₹${totalIncome}`;

    expense.innerText = `₹${totalExpense}`;

    balance.innerText = `₹${totalBalance}`;

}


/* SAVE ACTIVE TRANSACTIONS */

function saveTransactions(){

    localStorage.setItem(

        "transactions",

        JSON.stringify(transactions)

    );

}


/* LOAD ACTIVE TRANSACTIONS */

function loadTransactions(){

    const data = localStorage.getItem("transactions");

    if(data){

        transactions = JSON.parse(data);

        refreshUI();

    }

}


/* SAVE RECORDS */

function saveRecords(){

    localStorage.setItem(

        "records",

        JSON.stringify(records)

    );

}


/* LOAD RECORDS */

function loadRecords(){

    const data = localStorage.getItem("records");

    if(data){

        records = JSON.parse(data);

        records.forEach(transaction => {

            addRecordToDOM(transaction);

        });

    }

}


/* SHOW RECORDS IN UI */

function addRecordToDOM(transaction){

    const li = document.createElement("li");

    li.classList.add(

        transaction.type === "income"

        ? "income-item"

        : "expense-item"

    );

    li.innerHTML = `
    
        <div>

            <strong>${transaction.description}</strong>

        </div>

        <div>

            ${transaction.type === "income" ? "+" : "-"}

            ₹${transaction.amount}

        </div>

    `;

    recordsList.prepend(li);

}


/* TOGGLE RECORD SECTION */

showRecordsBtn.addEventListener("click", () => {

    if(

        recordsSection.style.display === "none" ||

        recordsSection.style.display === ""

    ){

        recordsSection.style.display = "block";

        showRecordsBtn.innerText = "Hide Records";

    }
    else{

        recordsSection.style.display = "none";

        showRecordsBtn.innerText = "Show Records";

    }

});