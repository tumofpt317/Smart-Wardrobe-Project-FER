import { Link } from "react-router-dom";
export default function OutfitOfTheDay({ items = [] }) {
  const picks = items.filter((x) => x.isFavorite).slice(0, 3);
  if (!picks.length) return null;
  const tags = [...new Set(picks.flatMap((x) => x.tags || []))].slice(0, 3);
  return (
    <section className="outfit">
      <div className="outfit-copy">
        <span className="eyebrow">GỢI Ý HÔM NAY</span>
        <h1>Trang phục trong ngày</h1>
        <p>
          Sự kết hợp tinh tế giữa các gam màu trung tính ấm áp, tạo nên phong
          cách chỉn chu mà vẫn thật tự nhiên.
        </p>
        <div className="tag-row">
          {tags.map((t) => (
            <span className="tag" key={t}>
              {t}
            </span>
          ))}
        </div>
        <Link className="text-link" to="/wardrobe/all">
          Khám phá các món đồ →
        </Link>
      </div>
      <div className="outfit-images">
        {picks.map((item, i) => (
          <Link
            key={item.id}
            to={`/item/${item.id}`}
            className={`outfit-image image-${i}`}
          >
            <img src={item.image} alt={item.name} />
            <span>{item.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
