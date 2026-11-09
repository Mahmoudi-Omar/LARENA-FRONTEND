import axiosClient from "./axiosClient";

const evaluationsApi = {
  create: (data) => axiosClient.post("/evaluations", data),

  getByMember: (memberId) =>
    axiosClient.get(`/evaluations/member/${memberId}`),

  getLatest: (memberId) =>
    axiosClient.get(`/evaluations/member/${memberId}/latest`),

  deleteEvaluation: (id) => axiosClient.delete(`/evaluations/${id}`),
};

export default evaluationsApi;
