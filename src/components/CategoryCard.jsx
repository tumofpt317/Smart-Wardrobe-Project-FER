import { Link } from "react-router-dom";
export default function CategoryCard({ name, count, image }) {
  return (
    <Link
      className="category-card"
      to={`/wardrobe/${encodeURIComponent(name)}`}
    >
      <img src={image} alt="" />
      <div>
        <b>{name}</b>
        <span>{count} món đồ</span>
      </div>
    </Link>
  );
}
