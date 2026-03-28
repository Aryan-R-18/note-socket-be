
const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Please add a title for the note'],
            trim: true, 
        },
        content: {
            type: String,
            required: [true, 'Please add content to the note'],
            trim: true,
        },
    },
    {
       
        timestamps: true, 
    }
);

module.exports = mongoose.model('Note', noteSchema);