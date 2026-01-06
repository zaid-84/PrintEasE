import { useState } from "react";
import Navbar from "../components/Navbar";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
  e.preventDefault();

  // FRONTEND validation
  if (!formData.email || !formData.password) {
    alert("Please enter email and password");
    return;
  }

  try {
    const res = await api.post("/auth/login", {
      email: formData.email,
      password: formData.password,
    });

    // Save token only on success
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("role", res.data.role);

    if (res.data.role === "user") {
      navigate("/home");
    } else if (res.data.role === "worker") {
      navigate("/worker");
    }
  } catch (err) {
    alert(err.response?.data?.message || "Invalid login credentials");
  }
};

  return (
    <>
      <Navbar />

      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-gray-50">
        <div className="w-[360px] bg-white p-8 rounded-xl shadow-md">

          <h2 className="text-primary text-2xl font-bold text-center">
            Welcome Back
          </h2>
          <p className="text-gray-500 text-sm text-center mt-1 mb-6">
            Login to continue
          </p>

          {/* FORM */}
          <form className="space-y-4" onSubmit={handleLogin}>

            <div>
              <label className="text-sm font-medium">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email"
                className="w-full mt-1 px-3 py-2 border rounded-md
                           focus:outline-none focus:ring-2 focus:ring-primary/40"
                required
              />
            </div>

            <div>
              <label className="text-sm font-medium">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
                className="w-full mt-1 px-3 py-2 border rounded-md
                           focus:outline-none focus:ring-2 focus:ring-primary/40"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-white py-2 rounded-md
                         hover:bg-green-700 transition font-medium"
            >
              Login
            </button>
          </form>

          <p className="text-center text-sm mt-4">
            Don’t have an account?{" "}
            <Link to="/register" className="text-primary font-medium hover:underline">
              Register
            </Link>
          </p>

        </div>
      </div>
    </>
  );
}

export default Login;
