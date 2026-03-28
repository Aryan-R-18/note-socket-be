const express = require('express');
const router = express.Router();
const { getNotes, createNote, deleteNote } = require('../controllers/noteController');

// Map the routes to the controller functions
router.route('/').get(getNotes).post(createNote);
router.route('/:id').delete(deleteNote);

module.exports = router;