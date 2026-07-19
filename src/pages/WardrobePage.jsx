import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import SearchFilterBar from "../components/SearchFilterBar";
import RecentlyAddedCard from "../components/RecentlyAddedCard";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import useItems from "../hooks/useItems";
import { deleteItem, patchItem } from "../services/api";
import { today } from "../utils/formatDate";
export default function WardrobePage() {
  const { category } = useParams();
  const { items, setItems, loading, error, reload } = useItems();
  const [filters, setFilters] = useState({
    search: "",
    category: decodeURIComponent(category || "all"),
    season: "all",
    condition: "all",
    favorite: false,
  });
  const categories = [...new Set(items.map((x) => x.category))];
  const shown = useMemo(
    () =>
      items.filter(
        (x) =>
          (filters.category === "all" || x.category === filters.category) &&
          (filters.season === "all" || x.season?.includes(filters.season)) &&
          (filters.condition === "all" || x.condition === filters.condition) &&
          (!filters.favorite || x.isFavorite) &&
          `${x.name} ${x.brand} ${x.color}`
            .toLowerCase()
            .includes(filters.search.toLowerCase()),
      ),
    [items, filters],
  );
  const quick = async (item, updates) => {
    const next = await patchItem(item.id, updates);
    setItems((v) => v.map((x) => (x.id === item.id ? next : x)));
  };
  const remove = async (x) => {
    if (window.confirm(`Bạn có chắc muốn xóa “${x.name}” không?`)) {
      await deleteItem(x.id);
      setItems((v) => v.filter((i) => i.id !== x.id));
    }
  };
  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;
  return (
    <>
      <header className="page-header">
        <div>
          <span className="eyebrow">BỘ SƯU TẬP</span>
          <h1>Tủ đồ của tôi</h1>
          <p>{shown.length} món đồ</p>
        </div>
        <Link className="btn btn-dark" to="/add">
          ＋ Thêm món đồ
        </Link>
      </header>
      <SearchFilterBar
        filters={filters}
        setFilters={setFilters}
        categories={categories}
      />
      {shown.length ? (
        <div className="wardrobe-grid">
          {shown.map((item) => (
            <RecentlyAddedCard
              key={item.id}
              item={item}
              onFavorite={(x) => quick(x, { isFavorite: !x.isFavorite })}
              onWear={(x) =>
                quick(x, {
                  timesWorn: (x.timesWorn || 0) + 1,
                  lastWorn: today(),
                })
              }
              onDelete={remove}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>Không tìm thấy món đồ</h2>
          <p>Hãy thay đổi bộ lọc hoặc thêm một món đồ mới.</p>
        </div>
      )}
    </>
  );
}
