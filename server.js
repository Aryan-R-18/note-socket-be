// backend/server.js
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const noteRoutes = require('./routes/noteRoutes');
const http = require('http'); // <-- Import http
const { Server } = require('socket.io'); // <-- Import Socket.IO

dotenv.config();
connectDB();

const app = express();

// Create HTTP server
const server = http.createServer(app);

// Initialize Socket.IO with CORS settings
const io = new Server(server, {
    cors: {
        origin: 'http://localhost:5173', // Vite's default frontend port
        methods: ['GET', 'POST', 'DELETE'],
    },
});

app.use(cors());
app.use(express.json());

// Middleware to make the 'io' instance available in all routes/controllers
app.use((req, res, next) => {
    req.io = io;
    next();
});

// Socket.IO Connection Event
io.on('connection', (socket) => {
    console.log(`New client connected: ${socket.id}`);

    socket.on('disconnect', () => {
        console.log(`Client disconnected: ${socket.id}`);
    });
});

app.use('/api/notes', noteRoutes);

const PORT = process.env.PORT || 5000;

// IMPORTANT: Listen on 'server' instead of 'app'
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});