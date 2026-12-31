import api from "../axios";

export const thinkingService = {
  async start(input) {
    return (await api.post("/api/dsa-thinking/attempts", input)).data;
  },
  async read(attemptId) {
    return (
      await api.get(
        `/api/dsa-thinking/attempts/${encodeURIComponent(attemptId)}`,
      )
    ).data;
  },
  async patch(attemptId, input) {
    return (
      await api.patch(
        `/api/dsa-thinking/attempts/${encodeURIComponent(attemptId)}`,
        input,
      )
    ).data;
  },
  async complete(attemptId, input) {
    return (
      await api.post(
        `/api/dsa-thinking/attempts/${encodeURIComponent(attemptId)}/complete`,
        input,
      )
    ).data;
  },
  async progress() {
    return (await api.get("/api/dsa-thinking/progress")).data;
  },
  async recommendations() {
    return (await api.get("/api/dsa-thinking/recommendations")).data;
  },
};
