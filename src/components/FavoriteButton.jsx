export default function FavoriteButton({ active, onClick }) {
  return (
    <button
      className={`favorite ${active ? "active" : ""}`}
      aria-label={active ? "Bỏ khỏi mục yêu thích" : "Thêm vào mục yêu thích"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick?.();
      }}
    >
      {active ? "♥" : "♡"}
    </button>
  );
}
