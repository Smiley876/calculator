/*deposit*/
const depositInput = document.getElementById("deposit");
const depositOutput = document.getElementById("depositOutput");
/*balance*/
const balanceInput= document.getElementById("balance");
const balanceOutput = document.getElementById("balanceOutput");
/*withdraw*/
const withdrawInput = document.getElementById("withdraw");
const withdrawOutput = document.getElementById("withdrawOutput");

let balance = 0;/*initial balance*/

/*deposit*/
function deposit() {
    const amount = Number(depositInput.value);
    if (amount > 0) {
        balance += amount;/*adding the amount to the balance*/
        balanceOutput.textContent = `$${balance}`;/*updating the balance display*/
        depositOutput.textContent = `$${amount}`;/*updating the deposit display*/
        depositInput.value = "";/*clearing the input field*/
    }
}
document.getElementById("depositBtn").addEventListener("click", deposit);




function withdraw() {
    const amount= Number(withdrawInput.value);
    /*subtract from balance*/
    if (amount > 0 && amount <= balance) {
        balance -= amount;
        balanceOutput.textContent = `$${balance}`;/*updating the balance display*/
        withdrawOutput.textContent = `$${amount}`;/*updating the withdraw display*/
        withdrawInput.value = "";/*clearing the input field*/
    }
    else {
        alert("Insufficient funds or invalid amount");
    }
}
document.getElementById("withdrawBtn").addEventListener("click", withdraw);