import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router";
import api from "../lib/axios";

const EditNote = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ title: "", content: "" });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const fetchNote = async () => {
    try {
      const res = await api.get(`/notes/${id}`);
      setFormData({ title: res.data.title, content: res.data.content });
    } catch (error) {
      toast.error("Failed to load note",error);
      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchNote(); }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.put(`/notes/${id}`, formData);
      toast.success("Note updated successfully");
      navigate("/");
    } catch (error) {
      toast.error("Failed to update note",error);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="text-center mt-20">Loading...</div>;

  return (
    <div className="min-h-screen bg-green-50">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold mb-4">Edit Note</h2>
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
            {submitting ? "Updating..." : "Update Note"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditNote;
