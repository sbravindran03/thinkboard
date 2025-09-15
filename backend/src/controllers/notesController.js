import Note from '../models/Note.js';

// Create a note
export const createNote = async (req, res, next) => {
  try {
    const note = new Note(req.body);
    await note.save();
    res.status(201).json({ success: true, message: 'Note added successfully', data: note });
  } catch (error) {
    next(error);
  }
};

// Get all notes
export const getNotes = async (req, res, next) => {
  try {
    const notes = await Note.find();
    res.json({ success: true, data: notes });
  } catch (error) {
    next(error);
  }
};

// Update a note
export const updateNote = async (req, res, next) => {
  try {
    const note = await Note.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, message: 'Note updated', data: note });
  } catch (error) {
    next(error);
  }
};

// Delete a note
export const deleteNote = async (req, res, next) => {
  try {
    await Note.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Note deleted' });
  } catch (error) {
    next(error);
  }
};
