import axiosClient from "./axiosClient";

const membersApi = {
  getAll: () => axiosClient.get("/members"),
  getTotalActiveMembers: () => axiosClient.get("/members/total-active-members"),
  getTotalExpiredMembers: () =>
    axiosClient.get("/members/total-expired-members"),
  getMembersCountBySport: () =>
    axiosClient.get("/members/sports-members-count"),
  getNewMembersThisMonth: () => axiosClient.get("/members/new-this-month"),
  postNewMember: (data) => axiosClient.post("/members", data),
};

export default membersApi;
