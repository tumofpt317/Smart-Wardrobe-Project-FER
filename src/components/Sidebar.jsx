import { NavLink } from "react-router-dom";
const links = [
  ["⌂", "Trang chủ", "/"],
  ["♧", "Tủ đồ", "/wardrobe/all"],
  ["◇", "Phối đồ", "/outfits"],
  ["□", "Lịch", "/calendar"],
  ["↗", "Thống kê", "/analytics"],
  ["○", "Hồ sơ", "/profile"],
];
export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div>
        <NavLink to="/" className="brand">
          <strong>Smart Wardrobe</strong>
          <span>PHONG CÁCH CỦA BẠN</span>
        </NavLink>
        <nav>
          {links.map(([icon, label, to]) =>
            to === "#" ? (
              <span className="nav-link disabled" key={label}>
                <i>{icon}</i>
                {label}
              </span>
            ) : (
              <NavLink
                key={label}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
              >
                <i>{icon}</i>
                {label}
              </NavLink>
            ),
          )}
        </nav>
      </div>
      <NavLink className="new-outfit" to="/add">
        ＋ Thêm món đồ
      </NavLink>
    </aside>
  );
}
