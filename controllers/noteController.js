// backend/controllers/noteController.js
const Note = require('../models/Note');

// (getNotes remains exactly the same)
const getNotes = async (req, res) => {
    try {
        const keyword = req.query.search
            ? {
                  $or: [
                      { title: { $regex: req.query.search, $options: 'i' } },
                      { content: { $regex: req.query.search, $options: 'i' } },
                  ],
              }
            : {}; 

        const notes = await Note.find({ ...keyword }).sort({ createdAt: -1 });
        res.status(200).json(notes);
    } catch (error) {
        res.status(500).json({ message: 'Server Error fetching notes', error: error.message });
    }
};

const createNote = async (req, res) => {
    try {
        const { title, content } = req.body;

        if (!title || !content) {
            return res.status(400).json({ message: 'Please provide both title and content' });
        }

        const note = await Note.create({
            title,
            content,
        });

        // BROADCAST: Emit 'noteCreated' event to all clients with the new note data
        req.io.emit('noteCreated', note);

        res.status(201).json(note);
    } catch (error) {
        res.status(500).json({ message: 'Server Error creating note', error: error.message });
    }
};

const deleteNote = async (req, res) => {
    try {
        const note = await Note.findById(req.params.id);

        if (!note) {
            return res.status(404).json({ message: 'Note not found' });
        }

        await note.deleteOne();

        // BROADCAST: Emit 'noteDeleted' event to all clients with the deleted note's ID
        req.io.emit('noteDeleted', req.params.id);

        res.status(200).json({ message: 'Note removed successfully', id: req.params.id });
    } catch (error) {
        res.status(500).json({ message: 'Server Error deleting note', error: error.message });
    }
};

module.exports = {
    getNotes,
    createNote,
    deleteNote,
};