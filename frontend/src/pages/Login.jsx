import { useState } from 'react';
import api from '../lib/axios';
import toast from "react-hot-toast";
import { Link, useNavigate} from 'react-router';
import { useAuthStore } from "../store/authStore";



const Login = () => {
  const { setUser } = useAuthStore();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/auth/signin", formData);
      setUser(res.data);
      toast.success("Logged in successfully");
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-96">
        <h2 className="text-2xl font-bold mb-4">Login</h2>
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
          {loading ? "Logging in..." : "Login"}
        </button>
        <p className="mt-2 text-sm">
          Don't have an account? <Link to="/signup" className="text-green-600">Sign Up</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
