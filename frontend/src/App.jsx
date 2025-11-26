import React from "react";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import CreateNote from "./pages/CreateNote";
import EditNote from "./pages/EditNote";
import { useAuthStore } from "./store/authStore";
import { Navigate, Route, Routes } from "react-router";

const App = () => {
  const { user } = useAuthStore();
  
  return (
    <Routes>
      <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
      <Route path="/signup" element={!user ? <Signup /> : <Navigate to="/" />} />
      <Route path="/" element={user ? <Dashboard /> : <Navigate to="/login" />} />
      <Route path="/create" element={user ? <CreateNote /> : <Navigate to="/login" />} />
      <Route path="/edit/:id" element={user ? <EditNote /> : <Navigate to="/login" />} />
    </Routes>
  );
};

export default App;
