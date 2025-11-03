import axiosClient from "./axiosClient";

const paymentsApi = {
  postPayment: (data) => axiosClient.post("/payments", data),
  currentCycleRevenue: () => axiosClient.get("/payments/current-cycle-revenue"),
  lastFourCycles: () => axiosClient.get("/payments/last-4-revenue-cycles"),
};

export default paymentsApi;
