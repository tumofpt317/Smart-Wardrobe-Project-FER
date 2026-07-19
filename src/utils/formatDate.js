export const formatCurrency = (value) =>
  new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(
    value || 0,
  );
export const relativeDate = (date) => {
  const days = Math.max(
    0,
    Math.floor((new Date() - new Date(`${date}T00:00:00`)) / 86400000),
  );
  return days === 0 ? "Thêm hôm nay" : `Thêm ${days} ngày trước`;
};
export const prettyDate = (date) =>
  date
    ? new Intl.DateTimeFormat("vi-VN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(new Date(`${date}T00:00:00`))
    : "Chưa từng";
export const today = () => new Date().toISOString().slice(0, 10);
