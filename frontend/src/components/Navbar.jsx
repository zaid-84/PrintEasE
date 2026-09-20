import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <h2 className="logo">PrintEase</h2>

      <div className="nav-links">

        {/* USER */}
        {role === "user" && (
          <>
            <Link to="/home">Home</Link>
            <Link to="/orders">My Orders</Link>
            <Link to="/track">Track</Link>
          </>
        )}

        {/* WORKER */}
        {role === "worker" && (
          <>
            <Link to="/worker">Dashboard</Link>
          </>
        )}

        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;