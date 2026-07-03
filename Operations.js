const BankOPs=require('./BankOperations');
const bankOperation1=new BankOPs(123456, "John Doe", 1000);
console.log(bankOperation1.deposit(500));
console.log(bankOperation1.withdraw(200));
console.log(bankOperation1.getBalance());