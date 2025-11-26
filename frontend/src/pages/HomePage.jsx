import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import axios from 'axios';
import NoteCard from '../components/NoteCard';
const HomePage = () => {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await axios.get('http://localhost:5001/api/notes');
        console.log(res.data);
        setNotes(res.data);
      } catch (error) {
        console.log("Error in fetching notes", error);
      }
    }

    fetchNotes();
  }, [])

  return (
    <div className='min-h-screen bg-gradient-to-br from-green-50 via-green-50 to-yellow-50'>
      <Navbar />

      <div className="max-w-7xl mx-auto p-4 mt-6">

        {notes.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => (
              <NoteCard key={note._id} note={note} setNotes={setNotes} />
            ))}
          </div>
        )}
      </div>
    </div>
  
  )
}

export default HomePage