import React, { useState } from "react";

import Navbar from "../components/Navbar";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import api from "../lib/axios";

const CreateNote = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ title: "", content: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/notes", formData);
      toast.success("Note created successfully");
      navigate("/");
    } catch (error) {
      toast.error("Failed to create note",error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-green-50">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold mb-4">Create Note</h2>
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md">
          <input
            type="text"
            placeholder="Title"
            className="w-full p-2 mb-3 border rounded"
            value={formData.title}
            onChange={e => setFormData({...formData, title:e.target.value})}
          />
          <textarea
            placeholder="Content"
            className="w-full p-2 mb-3 border rounded h-32"
            value={formData.content}
            onChange={e => setFormData({...formData, content:e.target.value})}
          />
          <button className="bg-green-600 text-white px-4 py-2 rounded">
            {loading ? "Creating..." : "Create Note"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateNote;
