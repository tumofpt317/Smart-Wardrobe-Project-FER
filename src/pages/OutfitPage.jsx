import { useEffect, useState } from "react";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import {
  addCalendarEntry,
  addOutfit,
  deleteOutfit,
  getItems,
  getOutfits,
} from "../services/api";

const initialForm = { name: "", plannedDate: "", occasion: "", itemIds: [] };

export default function OutfitPage() {
  const [items, setItems] = useState([]);
  const [outfits, setOutfits] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setLoading(true);
      const [itemData, outfitData] = await Promise.all([
        getItems(),
        getOutfits(),
      ]);
      setItems(itemData);
      setOutfits(outfitData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const toggleItem = (id) => {
    setForm((current) => ({
      ...current,
      itemIds: current.itemIds.includes(id)
        ? current.itemIds.filter((itemId) => itemId !== id)
        : [...current.itemIds, id],
    }));
  };

  const submit = async (event) => {
    event.preventDefault();
    if (form.itemIds.length < 2) {
      setError("Vui lòng chọn ít nhất hai món đồ để tạo một bộ phối.");
      return;
    }
    try {
      setSaving(true);
      setError("");
      const outfit = await addOutfit({ ...form, status: "planned" });
      if (form.plannedDate) {
        await addCalendarEntry({ date: form.plannedDate, outfitId: outfit.id });
      }
      setOutfits((current) => [...current, outfit]);
      setForm(initialForm);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const remove = async (outfit) => {
    if (!window.confirm(`Bạn có chắc muốn xóa bộ phối “${outfit.name}” không?`))
      return;
    try {
      await deleteOutfit(outfit.id);
      setOutfits((current) =>
        current.filter((entry) => entry.id !== outfit.id),
      );
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error && !items.length)
    return <ErrorMessage message={error} onRetry={load} />;

  return (
    <>
      <header className="page-header">
        <div>
          <span className="eyebrow">STUDIO PHỐI ĐỒ</span>
          <h1>Phối đồ</h1>
          <p>Chọn nhiều món đồ và lên lịch mặc phù hợp.</p>
        </div>
      </header>
      {error && <p className="inline-error">{error}</p>}
      <form className="feature-form" onSubmit={submit}>
        <div className="feature-fields">
          <label>
            Tên bộ phối *
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Ví dụ: Thanh lịch công sở"
            />
          </label>
          <label>
            Ngày dự định mặc
            <input
              type="date"
              value={form.plannedDate}
              onChange={(e) =>
                setForm({ ...form, plannedDate: e.target.value })
              }
            />
          </label>
          <label>
            Dịp sử dụng *
            <input
              required
              value={form.occasion}
              onChange={(e) => setForm({ ...form, occasion: e.target.value })}
              placeholder="Đi làm, đi chơi…"
            />
          </label>
        </div>
        <h2>Chọn món đồ ({form.itemIds.length})</h2>
        <div className="outfit-picker">
          {items.map((item) => (
            <button
              type="button"
              key={item.id}
              className={`picker-card ${form.itemIds.includes(item.id) ? "selected" : ""}`}
              onClick={() => toggleItem(item.id)}
            >
              <img src={item.image} alt={item.name} />
              <span>{item.name}</span>
            </button>
          ))}
        </div>
        <button className="btn btn-dark" disabled={saving}>
          {saving ? "Đang lưu…" : "Lưu bộ phối"}
        </button>
      </form>
      <section className="section">
        <div className="section-title">
          <h2>Bộ phối đã lưu</h2>
        </div>
        <div className="saved-outfits">
          {outfits.map((outfit) => (
            <article className="saved-outfit" key={outfit.id}>
              <div className="outfit-thumbs">
                {outfit.itemIds.map((id) => {
                  const item = items.find((entry) => entry.id === id);
                  return item ? (
                    <img key={id} src={item.image} alt={item.name} />
                  ) : null;
                })}
              </div>
              <h3>{outfit.name}</h3>
              <p>
                {outfit.occasion} · {outfit.plannedDate || "Chưa chọn ngày"}
              </p>
              <button className="danger-link" onClick={() => remove(outfit)}>
                Xóa bộ phối
              </button>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
