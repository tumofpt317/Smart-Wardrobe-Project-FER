export default function SearchFilterBar({
  filters,
  setFilters,
  categories = [],
}) {
  const seasonLabels = {
    Spring: "Mùa xuân",
    Summer: "Mùa hè",
    Autumn: "Mùa thu",
    Winter: "Mùa đông",
  };
  const conditionLabels = {
    New: "Mới",
    Good: "Tốt",
    Worn: "Đã qua sử dụng",
    "Needs Repair": "Cần sửa chữa",
  };
  const change = (e) =>
    setFilters((v) => ({
      ...v,
      [e.target.name]:
        e.target.type === "checkbox" ? e.target.checked : e.target.value,
    }));
  return (
    <div className="filter-bar">
      <label className="search">
        <span>⌕</span>
        <input
          name="search"
          value={filters.search}
          onChange={change}
          placeholder="Tìm theo tên, thương hiệu, màu sắc…"
        />
      </label>
      <select name="category" value={filters.category} onChange={change}>
        <option value="all">Tất cả danh mục</option>
        {categories.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>
      <select name="season" value={filters.season} onChange={change}>
        <option value="all">Tất cả mùa</option>
        {["Spring", "Summer", "Autumn", "Winter"].map((x) => (
          <option key={x} value={x}>
            {seasonLabels[x]}
          </option>
        ))}
      </select>
      <select name="condition" value={filters.condition} onChange={change}>
        <option value="all">Tất cả tình trạng</option>
        {["New", "Good", "Worn", "Needs Repair"].map((x) => (
          <option key={x} value={x}>
            {conditionLabels[x]}
          </option>
        ))}
      </select>
      <label className={`favorite-filter ${filters.favorite ? "active" : ""}`}>
        <input
          type="checkbox"
          name="favorite"
          checked={filters.favorite}
          onChange={change}
        />
        ♥ Yêu thích
      </label>
    </div>
  );
}
