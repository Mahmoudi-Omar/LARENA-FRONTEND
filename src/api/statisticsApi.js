import axiosClient from "./axiosClient";

const statisticsApi = {
  getRevenueBySport: () => axiosClient.get("/statistics/revenue-by-sport"),
  getNetIncomeLast7Months: () =>
    axiosClient.get("/statistics/getNetIncomeLast7Months"),
};

export default statisticsApi;
