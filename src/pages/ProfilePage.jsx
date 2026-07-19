import { useEffect, useState } from "react";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import { getProfile, updateProfile } from "../services/api";

export default function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    getProfile()
      .then(setProfile)
      .catch((err) => setError(err.message));
  }, []);
  const change = (event) =>
    setProfile((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  const submit = async (event) => {
    event.preventDefault();
    try {
      setSaving(true);
      setError("");
      setMessage("");
      setProfile(await updateProfile(profile));
      setMessage("Đã cập nhật hồ sơ thành công.");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };
  if (error && !profile) return <ErrorMessage message={error} />;
  if (!profile) return <LoadingSpinner />;
  return (
    <>
      <header className="page-header">
        <div>
          <span className="eyebrow">THÔNG TIN CÁ NHÂN</span>
          <h1>Hồ sơ</h1>
          <p>Cập nhật thông tin và phong cách cá nhân của bạn.</p>
        </div>
      </header>
      <div className="profile-layout">
        <aside className="profile-card">
          <div className="avatar">{profile.name?.charAt(0).toUpperCase()}</div>
          <h2>{profile.name}</h2>
          <p>{profile.email}</p>
          <span>{profile.location}</span>
        </aside>
        <form className="feature-form profile-form" onSubmit={submit}>
          {message && <p className="success-message">{message}</p>}
          {error && <p className="inline-error">{error}</p>}
          <div className="feature-fields">
            <label>
              Họ và tên *
              <input
                required
                name="name"
                value={profile.name || ""}
                onChange={change}
              />
            </label>
            <label>
              Email *
              <input
                required
                type="email"
                name="email"
                value={profile.email || ""}
                onChange={change}
              />
            </label>
            <label>
              Số điện thoại
              <input
                name="phone"
                value={profile.phone || ""}
                onChange={change}
              />
            </label>
            <label>
              Địa điểm
              <input
                name="location"
                value={profile.location || ""}
                onChange={change}
              />
            </label>
            <label className="wide">
              Giới thiệu
              <textarea
                rows="5"
                name="bio"
                value={profile.bio || ""}
                onChange={change}
              />
            </label>
          </div>
          <button className="btn btn-dark" disabled={saving}>
            {saving ? "Đang lưu…" : "Lưu thay đổi"}
          </button>
        </form>
      </div>
    </>
  );
}
