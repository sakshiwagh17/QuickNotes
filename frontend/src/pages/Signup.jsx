import React, { useState } from "react";
import { useAuthStore } from "../store/authStore";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router";
import api from "../lib/axios";

const Signup = () => {
  const { setUser } = useAuthStore();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ fullName: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/auth/signup", formData);
      setUser(res.data);
      toast.success("Signed up successfully");
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-96">
        <h2 className="text-2xl font-bold mb-4">Sign Up</h2>
        <input
          type="text"
          placeholder="Full Name"
          className="w-full p-2 mb-3 border rounded"
          value={formData.fullName}
          onChange={(e) => setFormData({...formData, fullName:e.target.value})}
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 mb-3 border rounded"
          value={formData.email}
          onChange={(e) => setFormData({...formData, email:e.target.value})}
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 mb-3 border rounded"
          value={formData.password}
          onChange={(e) => setFormData({...formData, password:e.target.value})}
        />
        <button className="w-full bg-green-600 text-white py-2 rounded">
          {loading ? "Signing up..." : "Sign Up"}
        </button>
        <p className="mt-2 text-sm">
          Already have an account? <Link to="/login" className="text-green-600">Login</Link>
        </p>
      </form>
    </div>
  );
};

export default Signup;
