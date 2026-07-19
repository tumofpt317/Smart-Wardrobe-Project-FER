import axios from "axios";
const api = axios.create({ baseURL: "http://localhost:3001", timeout: 8000 });
export const getItems = () => api.get("/items").then((r) => r.data);
export const getItemById = (id) => api.get(`/items/${id}`).then((r) => r.data);
export const addItem = (item) => api.post("/items", item).then((r) => r.data);
export const updateItem = (id, item) =>
  api.put(`/items/${id}`, item).then((r) => r.data);
export const patchItem = (id, updates) =>
  api.patch(`/items/${id}`, updates).then((r) => r.data);
export const deleteItem = (id) => api.delete(`/items/${id}`);
export const getOutfits = () => api.get("/outfits").then((r) => r.data);
export const addOutfit = (outfit) =>
  api.post("/outfits", outfit).then((r) => r.data);
export const deleteOutfit = (id) => api.delete(`/outfits/${id}`);
export const getCalendarEntries = () =>
  api.get("/calendar").then((r) => r.data);
export const addCalendarEntry = (entry) =>
  api.post("/calendar", entry).then((r) => r.data);
export const deleteCalendarEntry = (id) => api.delete(`/calendar/${id}`);
export const getProfile = () => api.get("/users/1").then((r) => r.data);
export const updateProfile = (profile) =>
  api.put("/users/1", profile).then((r) => r.data);
export default api;
