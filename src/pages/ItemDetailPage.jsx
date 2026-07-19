import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import FavoriteButton from "../components/FavoriteButton";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import { deleteItem, getItemById, patchItem } from "../services/api";
import { formatCurrency, prettyDate, today } from "../utils/formatDate";
const labels = {
  New: "Mới",
  Good: "Tốt",
  Worn: "Đã qua sử dụng",
  "Needs Repair": "Cần sửa chữa",
  Spring: "Mùa xuân",
  Summer: "Mùa hè",
  Autumn: "Mùa thu",
  Winter: "Mùa đông",
};
export default function ItemDetailPage() {
  const { id } = useParams(),
    navigate = useNavigate();
  const [item, setItem] = useState(null),
    [loading, setLoading] = useState(true),
    [error, setError] = useState("");
  useEffect(() => {
    getItemById(id)
      .then(setItem)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);
  const update = async (changes) => setItem(await patchItem(id, changes));
  const remove = async () => {
    if (
      window.confirm(`Bạn có chắc muốn xóa vĩnh viễn “${item.name}” không?`)
    ) {
      await deleteItem(id);
      navigate("/wardrobe/all");
    }
  };
  if (loading) return <LoadingSpinner />;
  if (error || !item)
    return <ErrorMessage message={error || "Không tìm thấy món đồ."} />;
  return (
    <>
      <Link className="back-link" to="/wardrobe/all">
        ← Quay lại tủ đồ
      </Link>
      <article className="detail">
        <div className="detail-image">
          <img src={item.image} alt={item.name} />
          <FavoriteButton
            active={item.isFavorite}
            onClick={() => update({ isFavorite: !item.isFavorite })}
          />
        </div>
        <div className="detail-copy">
          <span className="eyebrow">{item.category}</span>
          <h1>{item.name}</h1>
          <p className="description">{item.description}</p>
          <div className="tag-row">
            {item.tags?.map((t) => (
              <span className="tag" key={t}>
                {t}
              </span>
            ))}
          </div>
          <dl className="specs">
            <div>
              <dt>Thương hiệu</dt>
              <dd>{item.brand || "—"}</dd>
            </div>
            <div>
              <dt>Màu sắc</dt>
              <dd>{item.color || "—"}</dd>
            </div>
            <div>
              <dt>Kích cỡ</dt>
              <dd>{item.size || "—"}</dd>
            </div>
            <div>
              <dt>Tình trạng</dt>
              <dd>{labels[item.condition] || item.condition}</dd>
            </div>
            <div>
              <dt>Mùa phù hợp</dt>
              <dd>
                {item.season
                  ?.map((season) => labels[season] || season)
                  .join(", ") || "—"}
              </dd>
            </div>
            <div>
              <dt>Số lần mặc</dt>
              <dd>{item.timesWorn || 0}</dd>
            </div>
            <div>
              <dt>Lần mặc gần nhất</dt>
              <dd>{prettyDate(item.lastWorn)}</dd>
            </div>
            <div>
              <dt>Ngày thêm</dt>
              <dd>{prettyDate(item.addedDate)}</dd>
            </div>
          </dl>
          <div className="value-panel">
            <div>
              <small>GIÁ MUA</small>
              <b>{formatCurrency(item.purchasePrice)}</b>
            </div>
            <div>
              <small>GIÁ TRỊ HIỆN TẠI</small>
              <b>{formatCurrency(item.currentValue)}</b>
            </div>
          </div>
          <div className="detail-actions">
            <Link className="btn btn-dark" to={`/item/${id}/edit`}>
              Chỉnh sửa
            </Link>
            <button
              className="btn btn-light"
              onClick={() =>
                update({
                  timesWorn: (item.timesWorn || 0) + 1,
                  lastWorn: today(),
                })
              }
            >
              Đánh dấu đã mặc hôm nay
            </button>
            <button className="danger-link" onClick={remove}>
              Xóa
            </button>
          </div>
        </div>
      </article>
    </>
  );
}
