import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="logo">EventHub</Link>

        <nav className="nav-links">
          <Link to="/events">Events</Link>

          {user && <Link to="/my-bookings">My Bookings</Link>}

          {!user ? (
            <>
              <Link className="btn-outline" to="/login">Login</Link>
              <Link className="btn-primary" to="/signup">Signup</Link>
            </>
          ) : (
            <button onClick={handleLogout} className="btn-outline">Logout</button>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
