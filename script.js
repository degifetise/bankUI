let balance = 0;

const balanceDisplay = document.getElementById("currentBalance");
const depositBtn = document.getElementById("depositBtn");
const depositValue = document.getElementById("depositAmount");

const withdrawalBtn = document.getElementById("withdrawalBtn");
const withdrawalValue = document.getElementById("withdrawalAmount"); 
const messageArea = document.getElementById("messageArea");



//intial update balance value onload 

updateBalanceDisplay();

function updateBalanceDisplay() {
balanceDisplay.textContent = `$${balance.toFixed(2)}`

}


//function to show message success or error

function showMessage(msg, isError = false) {
messageArea.textContent = msg;

messageArea.className = isError ? "message-area-error" : "message-area-success";


  setTimeout(() => {
messageArea.textContent = "";

messageArea.className = 'message-area';
}, 3000);
}


//deposit button event listener 

depositBtn.addEventListener("click", () => {
const amount = parseFloat(depositValue.value);

if(isNaN(amount) || amount <= 0) {
showMessage("please enter valid amount", true);
return;
}

balance += amount;

//updte UI and provide feedback
updateBalanceDisplay();
showMessage(`SuccessFully deposited $${(amount.toFixed(2))}.`);

depositValue.value = "";



});

//withdrawl btn event listenrers

withdrawalBtn.addEventListener("click", () => {

const amount = parseFloat(withdrawalValue.value);

if(isNaN(amount) || amount <= 0) {
showMessage("please enter valid amount", true);
return;
}

else if(amount > balance) {
showMessage("YOUR Current balance is Insufficient to withdraw", true);
return;

}

balance -= amount;

//update UI and provide feedback
updateBalanceDisplay();
showMessage(`successfully withdrawal $${amount.toFixed(2)}.`);

withdrawalValue.value = "";

});