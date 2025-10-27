// ============================
// Global Variables & Data Setup
// ============================

// Global variable
const BANK_NAME = "My Bank Inc.";

// Array of customer account objects
let customerAccounts = [
    {
        accountId: 1001,
        accountHolder: "Alice Ogunjimi",
        balance: 500.00,
        type: "Savings"
    },
    {
        accountId: 1002,
        accountHolder: "David Okoro",
        balance: 1000.00,
        type: "Checking"
    }
];

// ============================
// Core Banking Functions
// ============================

// Helper: Find account by ID
function findAccount(accountId) {
    return customerAccounts.find(acc => acc.accountId === accountId);
}

// Check balance
function checkBalance(accountId) {
    const account = findAccount(accountId);
    if (account) {
        console.log(`📘 Account [${account.accountHolder}] Balance: ₦${account.balance.toFixed(2)}`);
    } else {
        console.log("❌ Account not found!");
    }
}

// Deposit
function deposit(accountId, amount) {
    const account = findAccount(accountId);
    if (account) {
        if (amount > 0) {
            account.balance += amount;
            console.log(`✅ Deposit successful! ₦${amount.toFixed(2)} added to ${account.accountHolder}'s account at ${BANK_NAME}.`);
        } else {
            console.log("❌ Deposit amount must be positive.");
        }
    } else {
        console.log("❌ Account not found!");
    }
}

// Withdraw
function withdraw(accountId, amount) {
    const account = findAccount(accountId);
    const FEE_RATE = 0.01; // Local variable

    if (account) {
        const fee = amount * FEE_RATE;
        const total = amount + fee;

        if (amount <= 0) {
            console.log("❌ Withdrawal amount must be positive.");
        } else if (total > account.balance) {
            console.log(`❌ Insufficient funds! Tried to withdraw ₦${amount.toFixed(2)} + ₦${fee.toFixed(2)} fee.`);
        } else {
            account.balance -= total;
            console.log(`✅ Withdrawal successful! ₦${amount.toFixed(2)} withdrawn (₦${fee.toFixed(2)} fee applied).`);
        }
    } else {
        console.log("❌ Account not found!");
    }
}

// ============================
// Demonstration Sequence
// ============================

console.log("🏦 Welcome to My Bank Inc.!");
console.log("=== Initial Balances ===");
checkBalance(1001);
checkBalance(1002);

// Deposit
console.log("\n=== Deposit Transaction ===");
deposit(1001, 200.00);

// Successful Withdrawal
console.log("\n=== Successful Withdrawal ===");
withdraw(1001, 100.00);

// Failed Withdrawal
console.log("\n=== Failed Withdrawal (Insufficient Funds) ===");
withdraw(1002, 10000.00);

// Final Balances
console.log("\n=== Final Balances ===");
checkBalance(1001);
checkBalance(1002);

// Scope Check
console.log("\n=== Scope Check ===");
try {
    console.log(FEE_RATE); // Should throw error
} catch (error) {
    console.log("❌ FEE_RATE is not accessible outside withdraw() (local scope confirmed).");
}
