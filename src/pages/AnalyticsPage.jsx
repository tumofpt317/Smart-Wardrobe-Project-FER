import { useEffect, useMemo, useState } from "react";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import { getItems, getOutfits } from "../services/api";

export default function AnalyticsPage() {
  const [items, setItems] = useState([]);
  const [outfits, setOutfits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    Promise.all([getItems(), getOutfits()])
      .then(([a, b]) => {
        setItems(a);
        setOutfits(b);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);
  const totalWears = items.reduce(
    (sum, item) => sum + (item.timesWorn || 0),
    0,
  );
  const byCategory = useMemo(
    () =>
      Object.entries(
        items.reduce((result, item) => {
          result[item.category] =
            (result[item.category] || 0) + (item.timesWorn || 0);
          return result;
        }, {}),
      ).sort((a, b) => b[1] - a[1]),
    [items],
  );
  const byColor = useMemo(
    () =>
      Object.entries(
        items.reduce((result, item) => {
          result[item.color || "Khác"] =
            (result[item.color || "Khác"] || 0) + 1;
          return result;
        }, {}),
      ).sort((a, b) => b[1] - a[1]),
    [items],
  );
  const sorted = [...items].sort(
    (a, b) => (b.timesWorn || 0) - (a.timesWorn || 0),
  );
  const month = new Date().toISOString().slice(0, 7);
  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;
  return (
    <>
      <header className="page-header">
        <div>
          <span className="eyebrow">GÓC NHÌN TỦ ĐỒ</span>
          <h1>Thống kê</h1>
          <p>Hiểu thói quen sử dụng để tận dụng tủ đồ tốt hơn.</p>
        </div>
      </header>
      <div className="stat-grid">
        <article>
          <b>{items.length}</b>
          <span>Tổng số món đồ</span>
        </article>
        <article>
          <b>{totalWears}</b>
          <span>Tổng lượt mặc</span>
        </article>
        <article>
          <b>
            {outfits.filter((x) => x.plannedDate?.startsWith(month)).length}
          </b>
          <span>Bộ phối tháng này</span>
        </article>
        <article>
          <b>{items.filter((x) => x.isFavorite).length}</b>
          <span>Món đồ yêu thích</span>
        </article>
      </div>
      <div className="analytics-grid">
        <section className="chart-card">
          <h2>Lượt mặc theo danh mục</h2>
          {byCategory.map(([name, value]) => (
            <div className="bar-row" key={name}>
              <span>{name}</span>
              <div>
                <i
                  style={{
                    width: `${Math.max(8, (value / (byCategory[0]?.[1] || 1)) * 100)}%`,
                  }}
                />
              </div>
              <b>{value}</b>
            </div>
          ))}
        </section>
        <section className="chart-card">
          <h2>Số món đồ theo màu</h2>
          {byColor.map(([name, value]) => (
            <div className="bar-row color" key={name}>
              <span>{name}</span>
              <div>
                <i
                  style={{
                    width: `${Math.max(8, (value / items.length) * 100)}%`,
                  }}
                />
              </div>
              <b>{value}</b>
            </div>
          ))}
        </section>
      </div>
      <div className="insight-grid">
        <section>
          <h2>Mặc nhiều nhất</h2>
          {sorted.slice(0, 3).map((item) => (
            <p key={item.id}>
              <b>{item.name}</b>
              <span>{item.timesWorn || 0} lần</span>
            </p>
          ))}
        </section>
        <section>
          <h2>Gợi ý thanh lý</h2>
          {[...sorted]
            .reverse()
            .slice(0, 3)
            .map((item) => (
              <p key={item.id}>
                <b>{item.name}</b>
                <span>{item.timesWorn || 0} lần</span>
              </p>
            ))}
        </section>
      </div>
    </>
  );
}
