class ATMMachine{
    constructor(withdrawnAmount){
        this.withdrawnAmount=withdrawnAmount;
    }
    #calculateBalance(){//THis is a private method and can only be accessed within the class
        let balance=10000
        let ledgerBalance=balance-this.withdrawnAmount
        return ledgerBalance
    }
    displayBalance(){
        let ledgerBalance=this.#calculateBalance()
        console.log("Ledger Balance is ",ledgerBalance)
    }
}
const atm1=new ATMMachine(2000)
//atm1.calculateBalance() // This will throw an error because #calculateBalance is a private method
atm1.displayBalance()       