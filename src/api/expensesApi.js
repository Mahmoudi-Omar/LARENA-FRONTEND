import axiosClient from "./axiosClient";

const expensesApi = {
  getAll: () => axiosClient.get("/expenses"),
  postNewExpense: (data) => axiosClient.post("/expenses", data),
  currentExpensesCycle: () => axiosClient.get("/expenses/current-cycle"),
  lastFourCycles: () => axiosClient.get("/expenses/last-four-cycle"),
};

export default expensesApi;
