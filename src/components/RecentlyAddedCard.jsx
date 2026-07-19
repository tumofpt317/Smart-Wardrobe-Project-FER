import { Link } from "react-router-dom";
import FavoriteButton from "./FavoriteButton";
import { relativeDate } from "../utils/formatDate";
export default function RecentlyAddedCard({
  item,
  onFavorite,
  onDelete,
  onWear,
}) {
  return (
    <article className="item-card">
      <Link to={`/item/${item.id}`} className="item-image">
        <img src={item.image} alt={item.name} />
        <FavoriteButton
          active={item.isFavorite}
          onClick={() => onFavorite(item)}
        />
      </Link>
      <div className="item-card-body">
        <Link to={`/item/${item.id}`}>
          <h3>{item.name}</h3>
        </Link>
        <div className="tag-row">
          <span className="tag">{item.category}</span>
          <span className="tag muted">{relativeDate(item.addedDate)}</span>
        </div>
        <div className="card-actions">
          <button onClick={() => onWear(item)}>Đã mặc hôm nay</button>
          <button className="danger-link" onClick={() => onDelete(item)}>
            Xóa
          </button>
        </div>
      </div>
    </article>
  );
}
