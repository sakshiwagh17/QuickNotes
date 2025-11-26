
import api from '../lib/axios';
import toast from "react-hot-toast";
import { Link} from 'react-router';
import { useAuthStore } from '../store/authStore';

const Navbar = () => {
  const { user, logout } = useAuthStore();

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
      logout();
      toast.success("Logged out successfully");
    } catch (error) {
      toast.error("Logout failed",error);
    }
  };

  return (
    <nav className="bg-green-600 text-white p-4 flex justify-between items-center">
      <Link to="/" className="font-bold text-xl">QuickNotes</Link>
      {user && (
        <div className="flex gap-4 items-center">
          <span>{user.fullName}</span>
          <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded">Logout</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
