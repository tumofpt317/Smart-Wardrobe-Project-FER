import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import WardrobeItemForm from "../components/WardrobeItemForm";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import { getItemById, getItems, updateItem } from "../services/api";
export default function EditItemPage() {
  const { id } = useParams(),
    navigate = useNavigate();
  const [item, setItem] = useState(null),
    [categories, setCategories] = useState([]),
    [saving, setSaving] = useState(false),
    [error, setError] = useState("");
  useEffect(() => {
    Promise.all([getItemById(id), getItems()])
      .then(([one, all]) => {
        setItem(one);
        setCategories([...new Set(all.map((x) => x.category))]);
      })
      .catch((e) => setError(e.message));
  }, [id]);
  const submit = async (form) => {
    try {
      setSaving(true);
      await updateItem(id, { ...item, ...form, id: item.id });
      navigate(`/item/${id}`);
    } catch (e) {
      setError(e.message);
      setSaving(false);
    }
  };
  if (error && !item) return <ErrorMessage message={error} />;
  if (!item) return <LoadingSpinner />;
  return (
    <>
      <Link className="back-link" to={`/item/${id}`}>
        ← Hủy chỉnh sửa
      </Link>
      <header className="form-heading">
        <span className="eyebrow">CẬP NHẬT THÔNG TIN</span>
        <h1>Chỉnh sửa {item.name}</h1>
        <p>Giữ thông tin tủ đồ của bạn luôn chính xác và mới nhất.</p>
      </header>
      {error && <p className="inline-error">{error}</p>}
      <WardrobeItemForm
        initialValue={item}
        categories={categories}
        onSubmit={submit}
        submitting={saving}
      />
    </>
  );
}
