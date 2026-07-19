import { useEffect, useMemo, useState } from "react";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import { getCalendarEntries, getItems, getOutfits } from "../services/api";
import { prettyDate } from "../utils/formatDate";

export default function CalendarPage() {
  const [entries, setEntries] = useState([]);
  const [outfits, setOutfits] = useState([]);
  const [items, setItems] = useState([]);
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().slice(0, 10),
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    Promise.all([getCalendarEntries(), getOutfits(), getItems()])
      .then(([a, b, c]) => {
        setEntries(a);
        setOutfits(b);
        setItems(c);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);
  const scheduled = useMemo(
    () =>
      entries
        .filter((entry) => entry.date === selectedDate)
        .map((entry) => outfits.find((outfit) => outfit.id === entry.outfitId))
        .filter(Boolean),
    [entries, outfits, selectedDate],
  );
  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;
  return (
    <>
      <header className="page-header">
        <div>
          <span className="eyebrow">KẾ HOẠCH TRANG PHỤC</span>
          <h1>Lịch mặc đồ</h1>
          <p>Chọn một ngày để xem bộ phối đã lên kế hoạch.</p>
        </div>
      </header>
      <section className="calendar-layout">
        <div className="date-panel">
          <label>
            Chọn ngày
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </label>
          <h2>{prettyDate(selectedDate)}</h2>
        </div>
        <div className="day-outfits">
          {scheduled.length ? (
            scheduled.map((outfit) => (
              <article className="calendar-outfit" key={outfit.id}>
                <div className="outfit-thumbs">
                  {outfit.itemIds.map((id) => {
                    const item = items.find((entry) => entry.id === id);
                    return item ? (
                      <img key={id} src={item.image} alt={item.name} />
                    ) : null;
                  })}
                </div>
                <h2>{outfit.name}</h2>
                <p>Dịp: {outfit.occasion}</p>
              </article>
            ))
          ) : (
            <div className="empty-state">
              <h2>Chưa có bộ phối</h2>
              <p>Hãy tạo bộ phối và chọn ngày dự định mặc.</p>
            </div>
          )}
        </div>
      </section>
      <section className="section">
        <h2>Lịch sắp tới</h2>
        <div className="schedule-list">
          {entries
            .sort((a, b) => a.date.localeCompare(b.date))
            .map((entry) => {
              const outfit = outfits.find((item) => item.id === entry.outfitId);
              return (
                <button
                  key={entry.id}
                  onClick={() => setSelectedDate(entry.date)}
                >
                  <b>{prettyDate(entry.date)}</b>
                  <span>{outfit?.name || "Bộ phối đã xóa"}</span>
                </button>
              );
            })}
        </div>
      </section>
    </>
  );
}
