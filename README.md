# Contacts Manager

A simple MERN stack application to manage your contacts (Name, Email, Phone).

## Project Structure

- `backend/`: Express API with MongoDB (Mongoose)
- `frontend/`: React application with Tailwind CSS (Vite)

## Prerequisites

- Node.js installed
- MongoDB installed and running locally

## Getting Started

### Backend Setup

1. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file from the provided content (or just check the existing `.env`):
   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/contacts_manager
   ```
4. Start the server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Features

- **Create**: Add new contacts with name, email, and phone.
- **Read**: View list of all contacts with search functionality.
- **Update**: Edit existing contact details.
- **Delete**: Remove contacts from the list.
- **Validation**: Server and client-side validation for emails and phone numbers.
- **Responsive Design**: Built with Tailwind CSS for a modern look on all devices.

## API Endpoints

- `GET /api/contacts` - Fetch all contacts
- `POST /api/contacts` - Create a new contact
- `GET /api/contacts/:id` - Get a single contact
- `PUT /api/contacts/:id` - Update a contact
- `DELETE /api/contacts/:id` - Delete a contact
