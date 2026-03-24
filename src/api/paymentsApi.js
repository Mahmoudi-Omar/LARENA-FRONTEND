import axiosClient from "./axiosClient";

const paymentsApi = {
  postPayment: (data) => axiosClient.post("/payments", data),
  currentCycleRevenue: () => axiosClient.get("/payments/current-cycle-revenue"),
  lastFourCycles: () => axiosClient.get("/payments/last-4-revenue-cycles"),
  removePayment: (id) => axiosClient.delete(`/payments/${id}`),
};

export default paymentsApi;
