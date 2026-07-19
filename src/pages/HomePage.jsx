import { Link } from "react-router-dom";
import OutfitOfTheDay from "../components/OutfitOfTheDay";
import CategoryCard from "../components/CategoryCard";
import RecentlyAddedCard from "../components/RecentlyAddedCard";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import useItems from "../hooks/useItems";
import { deleteItem, patchItem } from "../services/api";
import { today } from "../utils/formatDate";
export default function HomePage() {
  const { items, setItems, loading, error, reload } = useItems();
  const categories = [...new Set(items.map((x) => x.category))];
  const quick = async (item, updates) => {
    const next = await patchItem(item.id, updates);
    setItems((v) => v.map((x) => (x.id === item.id ? next : x)));
  };
  const remove = async (item) => {
    if (!window.confirm(`Bạn có muốn xóa “${item.name}” khỏi tủ đồ không?`))
      return;
    await deleteItem(item.id);
    setItems((v) => v.filter((x) => x.id !== item.id));
  };
  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;
  return (
    <>
      <header className="topbar">
        <div>
          <span className="eyebrow">CHỦ NHẬT, NGÀY 19 THÁNG 7</span>
          <h2>Chào buổi sáng, Olivia.</h2>
        </div>
        <Link className="btn btn-dark" to="/add">
          ＋ Thêm món đồ
        </Link>
      </header>
      <OutfitOfTheDay items={items} />
      <section className="section">
        <div className="section-title">
          <div>
            <span className="eyebrow">KHÁM PHÁ</span>
            <h2>Danh mục của bạn</h2>
          </div>
          <Link className="text-link" to="/wardrobe/all">
            Xem tất cả →
          </Link>
        </div>
        <div className="category-grid">
          {categories.map((name) => {
            const group = items.filter((x) => x.category === name);
            return (
              <CategoryCard
                key={name}
                name={name}
                count={group.length}
                image={group[0]?.image}
              />
            );
          })}
          <Link className="new-category" to="/add">
            <span>＋</span>
            <b>Danh mục mới</b>
            <small>Sắp xếp theo cách của bạn</small>
          </Link>
        </div>
      </section>
      <section className="section">
        <div className="section-title">
          <div>
            <span className="eyebrow">MỚI NHẤT</span>
            <h2>Vừa thêm gần đây</h2>
          </div>
          <Link className="text-link" to="/wardrobe/all">
            Xem toàn bộ →
          </Link>
        </div>
        <div className="recent-grid">
          {[...items]
            .sort((a, b) => b.addedDate.localeCompare(a.addedDate))
            .slice(0, 4)
            .map((item) => (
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
      </section>
    </>
  );
}
