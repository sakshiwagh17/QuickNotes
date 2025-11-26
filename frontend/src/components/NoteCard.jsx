
import { Trash2Icon, PenSquareIcon } from "lucide-react";
import api from '../lib/axios';
import toast from "react-hot-toast";
import { Link} from 'react-router';

const NoteCard = ({ note, setNotes }) => {
  const handleDelete = async () => {
    if (!window.confirm("Delete this note?")) return;
    try {
      await api.delete(`/notes/${note._id}`);
      setNotes(prev => prev.filter(n => n._id !== note._id));
      toast.success("Note deleted successfully");
    } catch (error) {
      toast.error("Delete failed",error);
    }
  };

  return (
    <div className="border p-4 rounded-lg bg-green-100">
      <h3 className="font-semibold">{note.title}</h3>
      <p>{note.content}</p>
      <div className="flex gap-2 mt-2 justify-end">
        <Link to={`/edit/${note._id}`} className="text-green-600">
          <PenSquareIcon size={20} />
        </Link>
        <button onClick={handleDelete} className="text-red-600">
          <Trash2Icon size={20} />
        </button>
      </div>
    </div>
  );
};

export default NoteCard;
