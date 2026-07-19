import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import WardrobeItemForm from "../components/WardrobeItemForm";
import { addItem, getItems } from "../services/api";
export default function AddItemPage() {
  const navigate = useNavigate(),
    [saving, setSaving] = useState(false),
    [error, setError] = useState(""),
    [categories, setCategories] = useState([]);
  useEffect(() => {
    getItems()
      .then((xs) => setCategories([...new Set(xs.map((x) => x.category))]))
      .catch(() => {});
  }, []);
  const submit = async (form) => {
    try {
      setSaving(true);
      setError("");
      const item = await addItem(form);
      navigate(`/item/${item.id}`);
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  };
  return (
    <>
      <Link className="back-link" to="/">
        ← Về trang chủ
      </Link>
      <header className="form-heading">
        <span className="eyebrow">MÓN ĐỒ MỚI</span>
        <h1>Thêm vào tủ đồ</h1>
        <p>Lưu lại những thông tin tạo nên dấu ấn riêng cho món đồ này.</p>
      </header>
      {error && <p className="inline-error">{error}</p>}
      <WardrobeItemForm
        categories={categories}
        onSubmit={submit}
        submitting={saving}
      />
    </>
  );
}
