import { useState } from "react";
// import { creditWallet, debitWallet } from "../services/api";
import { creditWallet, debitWallet } from "../api/apiInterceptor";

function AdminPanel() {
  const [clientId, setClientId] = useState("");

  const [amount, setAmount] = useState("");

  const [message, setMessage] = useState("");

  const handleCredit = async () => {
    try {
      const res = await creditWallet({
        client_id: clientId,
        amount: Number(amount),
      });

      setMessage(res.data.message);
    } catch (err) {
      setMessage(err.response?.data?.message);
    }
  };

  const handleDebit = async () => {
    try {
      const res = await debitWallet({
        client_id: clientId,
        amount: Number(amount),
      });

      setMessage(res.data.message);
    } catch (err) {
      setMessage(err.response?.data?.message);
    }
  };

  return (
    <div className="card">
      <h2>Admin Panel</h2>

      <input
        type="text"
        placeholder="Client ID"
        value={clientId}
        onChange={(e) => setClientId(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={handleCredit}>Credit Wallet</button>

      <button className="secondary-btn" onClick={handleDebit}>
        Debit Wallet
      </button>

      {message && <div className="message">{message}</div>}
    </div>
  );
}

export default AdminPanel;
