# ⚙️ Think & Sync: API & WebSockets

This is the backend repository for **Think & Sync**. It provides a robust RESTful API for managing notes and integrates Socket.IO to broadcast real-time events to all connected clients instantly.

## ✨ Features

* **RESTful Architecture:** Clean separation of routes, controllers, and database models.
* **Real-time Broadcasting:** Emits `noteCreated` and `noteDeleted` events via WebSockets so all users see updates instantly.
* **Advanced Queries:** Uses MongoDB Regex for flexible, partial-text search across both note titles and content.
* **Data Validation:** Built-in Mongoose schema validation and automatic timestamping (`createdAt`, `updatedAt`).

## 🛠️ Tech Stack

* **Runtime:** Node.js
* **Framework:** Express.js
* **Database:** MongoDB Atlas & Mongoose
* **WebSockets:** Socket.IO

## 🚀 Getting Started

### Prerequisites
Before running this project, ensure you have Node.js installed on your computer and an active MongoDB Atlas cluster.

### Installation & Setup

1. **Download the Code:** Clone or download this repository to your local machine, then open your terminal and navigate inside the backend folder.
   
2. **Install Dependencies:** Run the node package manager install command (`npm install`) in your terminal to download all required packages (Express, Mongoose, Socket.IO, etc.).

3. **Configure Environment Variables:** Create a new file named `.env` in the root of this backend directory. Open it and add your port and MongoDB connection string exactly like this:

   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://<username>:<password>@<your-cluster>.mongodb.net/notes_db?retryWrites=true&w=majority
Start the Server: Run the development start command (npm run dev) in your terminal.

Verify Connection: Watch your terminal. You should see messages confirming that the server is running on port 5000 and that MongoDB has successfully connected.
