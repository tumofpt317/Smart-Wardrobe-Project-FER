import { useState } from "react";
import { today } from "../utils/formatDate";
const empty = {
  name: "",
  category: "",
  description: "",
  color: "",
  size: "",
  brand: "",
  season: [],
  purchasePrice: "",
  currentValue: "",
  image: "",
  condition: "Good",
  isFavorite: false,
  timesWorn: 0,
  lastWorn: "",
  tags: [],
};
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
export default function WardrobeItemForm({
  initialValue,
  onSubmit,
  submitting,
  categories = [],
}) {
  const [form, setForm] = useState(() => ({
    ...empty,
    ...initialValue,
    season: initialValue?.season || [],
    tags: initialValue?.tags || [],
  }));
  const [newCategory, setNewCategory] = useState("");
  const change = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((v) => ({ ...v, [name]: type === "checkbox" ? checked : value }));
  };
  const toggleSeason = (s) =>
    setForm((v) => ({
      ...v,
      season: v.season.includes(s)
        ? v.season.filter((x) => x !== s)
        : [...v.season, s],
    }));
  const submit = (e) => {
    e.preventDefault();
    const category =
      form.category === "__new" ? newCategory.trim() : form.category;
    onSubmit({
      ...form,
      category,
      purchasePrice: Number(form.purchasePrice),
      currentValue: Number(form.currentValue || form.purchasePrice),
      tags:
        typeof form.tags === "string"
          ? form.tags
              .split(",")
              .map((x) => x.trim())
              .filter(Boolean)
          : form.tags,
      addedDate: form.addedDate || today(),
    });
  };
  return (
    <form className="wardrobe-form" onSubmit={submit}>
      <div className="form-grid">
        <label className="wide">
          Tên món đồ *
          <input
            required
            name="name"
            value={form.name}
            onChange={change}
            placeholder="Ví dụ: Áo len cashmere"
          />
        </label>
        <label>
          Danh mục *
          <select
            required
            name="category"
            value={form.category}
            onChange={change}
          >
            <option value="">Chọn danh mục</option>
            {categories.map((x) => (
              <option key={x}>{x}</option>
            ))}
            <option value="__new">+ Danh mục mới</option>
          </select>
        </label>
        {form.category === "__new" && (
          <label>
            Danh mục mới *
            <input
              required
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
            />
          </label>
        )}
        <label>
          Thương hiệu
          <input name="brand" value={form.brand} onChange={change} />
        </label>
        <label className="wide">
          Mô tả
          <textarea
            name="description"
            value={form.description}
            onChange={change}
            rows="4"
          />
        </label>
        <label>
          Màu sắc
          <input name="color" value={form.color} onChange={change} />
        </label>
        <label>
          Kích cỡ
          <input name="size" value={form.size} onChange={change} />
        </label>
        <label>
          Giá mua (₫) *
          <input
            required
            min="0"
            type="number"
            name="purchasePrice"
            value={form.purchasePrice}
            onChange={change}
          />
        </label>
        <label>
          Giá trị hiện tại (₫)
          <input
            min="0"
            type="number"
            name="currentValue"
            value={form.currentValue}
            onChange={change}
            placeholder="Mặc định bằng giá mua"
          />
        </label>
        <label>
          Tình trạng
          <select name="condition" value={form.condition} onChange={change}>
            {["New", "Good", "Worn", "Needs Repair"].map((x) => (
              <option key={x} value={x}>
                {conditionLabels[x]}
              </option>
            ))}
          </select>
        </label>
        <label>
          Thẻ
          <input
            name="tags"
            value={Array.isArray(form.tags) ? form.tags.join(", ") : form.tags}
            onChange={change}
            placeholder="Công sở, Trời lạnh"
          />
        </label>
        <label className="wide">
          Đường dẫn hình ảnh *
          <input
            required
            type="url"
            name="image"
            value={form.image}
            onChange={change}
            placeholder="https://…"
          />
        </label>
        <fieldset className="wide">
          <legend>Mùa phù hợp</legend>
          <div className="check-row">
            {["Spring", "Summer", "Autumn", "Winter"].map((s) => (
              <label
                key={s}
                className={form.season.includes(s) ? "checked" : ""}
              >
                <input
                  type="checkbox"
                  checked={form.season.includes(s)}
                  onChange={() => toggleSeason(s)}
                />
                {seasonLabels[s]}
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="form-footer">
        <button className="btn btn-dark" disabled={submitting}>
          {submitting ? "Đang lưu…" : "Lưu món đồ"}
        </button>
      </div>
    </form>
  );
}
