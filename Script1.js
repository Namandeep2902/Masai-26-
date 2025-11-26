console.log("Q20 (Part 2):");
function createBankAccount()
{
    let balance = 0;
    let transactions = [];
    return {
        deposit: function(amount)
        { if(amount > 0)
            {
                balance += amount;
                transactions.push(`Deposited: ${amount}`);
                console.log(`Output: ${amount}`);
            }
            else
            {
                console.log("Invalid Amount");
            }
        },
        withdraw: function(amount)
        { if(amount > balance)
            {
                console.log("Insufficient Balance");
            }
            else{
                balance -= amount;
                transactions.push(`Withdraw: ${amount}`);
                console.log(`Output: Withdraw ${amount}`);
            }
        },
        getBalance: function()
        {
            console.log(`Current Balance: ${balance}`);
        },
        getTransactions: function()
        {
            console.log("Transaction History:",transactions);
        }
    };
}
const account = createBankAccount();
account.deposit(500);
account.withdraw(200);
account.withdraw(400);
account.getBalance();
account.getTransactions();
console.log(account.balance);