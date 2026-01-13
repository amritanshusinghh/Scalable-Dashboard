import React, { useEffect, useState } from "react";
import api from "../../services/api";

const Profile = () => {
  const [user, setUser] = useState({ name: "", email: "" });
  const [msg, setMsg] = useState("");

  useEffect(() => {
    api.get("/users/profile").then((res) =>
      setUser(res.data)
    );
  }, []);

  const updateProfile = async () => {
    await api.put("/users/profile", { name: user.name });
    setMsg("Profile updated successfully");
  };

  return (
    <div className="container mt-4">
      <div className="card shadow-sm">
        <div className="card-body">
          <h4 className="mb-3">My Profile</h4>

          {msg && (
            <div className="alert alert-success">{msg}</div>
          )}

          <div className="mb-2">
            <label>Email</label>
            <input
              className="form-control"
              value={user.email}
              disabled
            />
          </div>

          <div className="mb-3">
            <label>Name</label>
            <input
              className="form-control"
              value={user.name}
              onChange={(e) =>
                setUser({ ...user, name: e.target.value })
              }
            />
          </div>

          <button
            className="btn btn-success"
            onClick={updateProfile}
          >
            Update Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
