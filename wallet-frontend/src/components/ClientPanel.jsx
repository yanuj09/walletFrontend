import { useState } from "react";

// import {
//   createOrder,
//   getWalletBalance,
//   getOrderDetails
// } from "../services/api";

import {
  createOrder,
  getWalletBalance,
  getOrderDetails,
} from "../api/apiInterceptor";

function ClientPanel() {
  const [clientId, setClientId] = useState("");

  const [amount, setAmount] = useState("");

  const [orderId, setOrderId] = useState("");

  const [message, setMessage] = useState("");

  const handleCreateOrder = async () => {
    try {
      const res = await createOrder(clientId, Number(amount));

      setMessage(`Order Created:\n${res.data.orderId}`);
    } catch (err) {
      setMessage(err.response?.data?.message);
    }
  };

  const handleCheckBalance = async () => {
    try {
      const res = await getWalletBalance(clientId);

      setMessage(`Balance: ${res.data.balance}`);
    } catch (err) {
      setMessage(err.response?.data?.message);
    }
  };

  const handleGetOrder = async () => {
    try {
      const res = await getOrderDetails(clientId, orderId);

      setMessage(JSON.stringify(res.data, null, 2));
    } catch (err) {
      setMessage(err.response?.data?.message);
    }
  };

  return (
    <div className="card">
      <h2>Client Panel</h2>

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

      <button onClick={handleCreateOrder}>Create Order</button>

      <button className="secondary-btn" onClick={handleCheckBalance}>
        Check Balance
      </button>

      <input
        type="text"
        placeholder="Order ID"
        value={orderId}
        onChange={(e) => setOrderId(e.target.value)}
      />

      <button onClick={handleGetOrder}>Get Order Details</button>

      {message && <div className="message">{message}</div>}
    </div>
  );
}

export default ClientPanel;
