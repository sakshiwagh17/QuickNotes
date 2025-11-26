import express from 'express';
import { createNote, deleteNote, getAllNotes, getNoteById, updateNote } from '../controllers/notesControllers.js';
import { protect } from '../middleware/auth.js';

const noteRouter = express.Router();

noteRouter.get('/', protect,getAllNotes);
noteRouter.get('/:id',protect, getNoteById);
noteRouter.post('/', protect,createNote);
noteRouter.put('/:id',protect, updateNote);
noteRouter.delete('/:id',protect, deleteNote);

export default noteRouter;