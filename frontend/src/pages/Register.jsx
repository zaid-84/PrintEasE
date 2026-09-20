import { useState } from "react";
import Navbar from "../components/Navbar";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./Register.css"; // ✅ import css

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "user",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
  e.preventDefault();

  if (formData.password !== formData.confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  try {
    await api.post("/auth/register", {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
      role: formData.role,
    });

    alert("Registration successful");
    navigate("/");
  } catch (err) {
    console.log(err);
    alert(err.response?.data?.message || "Registration failed");
  }
};
  return (
    <>
      

      <div className="register-container">
        <div className="register-card">

          <h2 className="register-title">
            Create your PrintEase account
          </h2>
          <p className="register-subtitle">
            Sign up to start smart printing
          </p>

          <form className="register-form" onSubmit={handleRegister}>

            <div className="input-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="input-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email"
                required
              />
            </div>
            <div className="input-group">
              <label>Phone</label>
             <input type="text" name="phone" value={formData.phone} onChange={handleChange} placeholder="Enter phone number" required/>
            </div>


            <div className="input-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create password"
                required
              />
            </div>

            <div className="input-group">
              <label>Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm password"
                required
              />
            </div>

            {/* ROLE */}
            <div className="role-section">
              <label>Register as</label>

              <div className="role-options">
                <label>
                  <input
                    type="radio"
                    name="role"
                    value="user"
                    checked={formData.role === "user"}
                    onChange={handleChange}
                  />
                  User
                </label>

                <label>
                  <input
                    type="radio"
                    name="role"
                    value="worker"
                    checked={formData.role === "worker"}
                    onChange={handleChange}
                  />
                  Worker
                </label>
              </div>
            </div>

            <button type="submit" className="register-btn">
              Register
            </button>
          </form>

          <p className="register-footer">
            Already have an account?{" "}
            <Link to="/" className="login-link">
              Login
            </Link>
          </p>

        </div>
      </div>
    </>
  );
}

export default Register;