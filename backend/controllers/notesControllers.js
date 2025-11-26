import Note from "../models/note.js";


export const getAllNotes = async (req, res) => {
  try {
    const notes = await Note.find({ userId: req.user.userId }).sort({ createdAt: -1 });
    res.status(200).json(notes);
  } catch (error) {
    res.status(500).json({ message: "Internal Server error" });
  }
};

export const getNoteById = async (req, res) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      userId: req.user.userId,
    });

    if (!note) return res.status(404).json({ message: "Note not found" });

    res.status(200).json(note);
  } catch (error) {
    res.status(500).json({ message: "Internal Server error" });
  }
};

export const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    const newNote = await Note.create({
      title,
      content,
      userId: req.user.userId,
    });

    res.status(201).json(newNote);
  } catch (error) {
    res.status(500).json({ message: "Internal Server error" });
  }
};

export const updateNote = async (req, res) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      userId: req.user.userId,
    });

    if (!note) return res.status(404).json({ message: "Note not found" });

    note.title = req.body.title;
    note.content = req.body.content;

    await note.save();

    res.status(200).json(note);
  } catch (error) {
    res.status(500).json({ message: "Internal Server error" });
  }
};

export const deleteNote = async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.userId,
    });

    if (!note) return res.status(404).json({ message: "Note not found" });

    res.status(200).json({ message: "Note deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal Server error" });
  }
};
