let balance = 1000;
let system = "true";


let choice = prompt("Welcome to ATM. Please select an option:\n1. Deposit\n2. Withdraw\n3. Check Balance\n4. Exit");


switch (choice) {
  case "1":
    let depositAmount = Number(prompt("Enter the amount to deposit"));   
    balance += depositAmount;
    alert("Your new balance is " + balance);
    break;   
  case "2":
    let withdrawAmount = Number(prompt("Enter the amount to withdraw"));
    if (withdrawAmount > balance) {
      alert("Insufficient balance");
    } else {
      balance -= withdrawAmount;
      alert("Your new balance is " + balance);   
    }
    break;
  case "3":
    alert("Your balance is " + balance);
    break;
  case "4":
    alert("Thank you for using our service");
    break;
  default:
    alert("Invalid choice");
}   






function getTarget(arr){
  
}