import axiosClient from "./axiosClient";

const statisticsApi = {
  getRevenueBySport: (startDate, endDate) =>
    axiosClient.get("/statistics/revenue-by-sport", {
      params: { startDate, endDate },
    }),
  getNetIncomeLast7Months: (startDate, endDate) =>
    axiosClient.get("/statistics/getNetIncomeLast7Months", {
      params: { startDate, endDate },
    }),
  getRevenue: (startDate, endDate) =>
    axiosClient.get("/statistics/revenue", {
      params: { startDate, endDate },
    }),
};

export default statisticsApi;
