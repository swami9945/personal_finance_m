import { NavLink, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  let user = null;
  try {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      user = JSON.parse(storedUser);
    }
  } catch {
    user = null;
  }

  const displayName = user?.name || "User";
  const displayEmail = user?.email || "Personal Account";
  const avatarLetter = (displayName[0] || "U").toUpperCase();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <aside className="sidebar">

      {/* =========================
          LOGO
      ========================= */}

      <div className="logo">

        <div className="logo-icon">
          ₹
        </div>

        <div>
          <h2>FinTrack</h2>
          <span>Personal Finance</span>
        </div>

      </div>


      {/* =========================
          NAVIGATION
      ========================= */}

      <nav className="navigation">

        <NavLink to="/dashboard">
          <span>⌂</span>
          Dashboard
        </NavLink>

        <NavLink to="/transactions">
          <span>⇄</span>
          Transactions
        </NavLink>

        <NavLink to="/income">
          <span>↗</span>
          Income
        </NavLink>

        <NavLink to="/expenses">
          <span>↘</span>
          Expenses
        </NavLink>

        <NavLink to="/budget">
          <span>◫</span>
          Budget
        </NavLink>

        <NavLink to="/reports">
          <span>▥</span>
          Reports
        </NavLink>

        <NavLink to="/calculator">
          <span>🧮</span>
          Calculator
        </NavLink>

       
       <NavLink to="/savings-goals">
        Savings Goals
        </NavLink>

      </nav>


      {/* =========================
          USER SECTION
      ========================= */}

      <div className="sidebar-bottom">

        <div className="user-placeholder">

          <div className="avatar">
            {avatarLetter}
          </div>

          <div style={{ flex: 1, minWidth: 0, overflow: "hidden" }}>
            <strong style={{ display: "block", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {displayName}
            </strong>
            <small style={{ display: "block", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {displayEmail}
            </small>
          </div>

          <button
            onClick={handleLogout}
            title="Log out"
            style={{
              background: "rgba(255, 255, 255, 0.1)",
              border: "none",
              color: "#cbd5e1",
              cursor: "pointer",
              fontSize: "14px",
              padding: "6px 10px",
              borderRadius: "6px",
              marginLeft: "6px",
            }}
          >
            Exit
          </button>

        </div>

      </div>

    </aside>
  );
}

export default Sidebar;