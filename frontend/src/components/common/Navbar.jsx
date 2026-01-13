import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <span className="navbar-brand">Dashboard</span>

      <div>
        <Link className="btn btn-sm btn-outline-light me-2" to="/dashboard">
          Tasks
        </Link>
        <Link
          className="btn btn-sm btn-outline-light me-2"
          to="/dashboard/profile"
        >
          Profile
        </Link>
        <button
          className="btn btn-sm btn-danger"
          onClick={() => {
            logout();
            navigate("/");
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
