import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000"
});

// Admin APIs

export const creditWallet = (data) =>
  API.post("/admin/wallet/credit", data);

export const debitWallet = (data) =>
  API.post("/admin/wallet/debit", data);

// Client APIs

export const createOrder = (
  clientId,
  amount
) =>
  API.post(
    "/orders",
    { amount },
    {
      headers: {
        "client-id": clientId
      }
    }
  );

export const getWalletBalance = (
  clientId
) =>
  API.get("/wallet/balance", {
    headers: {
      "client-id": clientId
    }
  });

export const getOrderDetails = (
  clientId,
  orderId
) =>
  API.get(`/orders/${orderId}`, {
    headers: {
      "client-id": clientId
    }
  });