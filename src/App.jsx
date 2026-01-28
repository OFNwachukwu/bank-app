import { FaMoneyBill, FaFolderOpen } from "react-icons/fa";
import { useState, useEffect } from "react";

const App = () => {
  const [balance, setBalance] = useState(() => {
    return parseFloat(localStorage.getItem("balance")) || 0;
  });
  const [transactions, setTransactions] = useState(() => {
    return JSON.parse(localStorage.getItem("transactions")) || [];
  });

  const [message, setMessage] = useState("");

  useEffect(() => {
    localStorage.setItem("balance", balance);
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [balance, transactions]);

  const handleDeposit = (e) => {
    e.preventDefault();

    const amount = parseFloat(e.target.amount.value);
    const description = e.target.description.value;

    if (isNaN(amount) || amount <= 0) return;

    setBalance(balance + amount);
    setTransactions([
      ...transactions,
      {
        type: "deposit",
        amount,
        description,
        date: new Date().toLocaleDateString(),
      },
    ]);

    setMessage(`You deposited $${amount} into your account.`);
    setTimeout(() => {
      setMessage("");
    }, 3000);

    e.target.reset();
  };

  const handleWithdrawal = (e) => {
    e.preventDefault();

    const amount = parseFloat(e.target.amount.value);
    const description = e.target.description.value;

    if (isNaN(amount) || amount <= 0) return;

    setBalance(balance - amount);
    setTransactions([
      ...transactions,
      {
        type: "withdrawal",
        amount,
        description,
        date: new Date().toLocaleDateString(),
      },
    ]);

    setMessage(`You withdrew $${amount} from your account.`);
    setTimeout(() => {
      setMessage("");
    }, 3000);

    e.target.reset();
  };

  const handleClearTransactions = () => {
    setTransactions([]);
    setMessage("Transaction history cleared.");
    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  return (
    <div className="app">
      <div className="top">
        <div className="glow"></div>
        <div className="glow-secondary"></div>
      </div>

      <div className="container">
        <aside className="sidebar">
          <h2>Manage your acccount</h2>

          <form onSubmit={handleDeposit}>
            <h3>Deposit</h3>
            <input type="number" placeholder="Deposit amount" name="amount" />
            <textarea name="description" placeholder="Description ,,,"></textarea>
            <button className="deposit-btn">Deposit</button>
          </form>

          <form onSubmit={handleWithdrawal}>
            <h3>Withdrawal</h3>
            <input type="number" name="amount" placeholder="withdrawal amunt" />
            <textarea name="description" placeholder="Description ,,,"></textarea>
            <button className="withdraw-btn">Withdraw</button>
          </form>

          <button className="clear-btn" onClick={handleClearTransactions}>Clear Transaction History</button>
        </aside>

        <div className="main">
          <div className="main-header">
            <div className="balance">
              <p>
                <FaMoneyBill />
                Your current balance
              </p>
              <h1>${balance.toLocaleString()}</h1>
            </div>
            <div className="message">
              <p>{message}</p>
            </div>
          </div>

          {/* Transaction */}
          <div className="transactions">
             {transactions.length > 0 ? (
              transactions.map((t, index) => (
                <div key={index} className={`transaction ${t.type}`}>
              <h2>{t.type === "deposit" ? "Deposit" : "Withdrawal"}</h2>
              <p>{t.type === "deposit" ? "+" : "-"} ${t.amount}</p>
              <p>Payment Description: {t.description}</p>
              <p className="date">{t.date}</p>
            </div>
              ))
            ): (
              <p className="no-transaction">
              <span>
                <FaFolderOpen />
              </span>
              You have no transfer history
            </p>
            )}
            

            
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
