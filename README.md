# TaskFlow – MERN Task Manager

A full-stack task manager built with MongoDB, Express, React and Node.js. It helps a user create, organize, update, complete, search and delete personal tasks.

## Features
- Create tasks with title, description, priority, status and due date.
- View tasks in a responsive dashboard; filter by status and priority.
- Search tasks by title/description.
- Edit, mark complete/reopen and delete tasks.
- Server-side validation, consistent API errors and MongoDB persistence.
- Health-check endpoint and basic API tests.

## Stack
- Frontend: React, Vite, plain CSS
- Backend: Node.js, Express
- Database: MongoDB with Mongoose
- Testing: Node test runner + Supertest

## Architecture
```text
client/                 React UI
  src/
    components/         reusable task form and task card
    App.jsx             dashboard state and API workflow
    api.js              API client
server/
  src/
    config/db.js        MongoDB connection
    models/Task.js      Mongoose schema
    controllers/        request handlers
    routes/             REST routes
    middleware/         not-found and error handling
    app.js              Express app
    server.js           startup
  tests/                API tests
```

## Requirements
- Node.js 18.18+ (Node 20 LTS recommended)
- npm
- MongoDB Atlas cluster or local MongoDB

## Setup
1. Extract the ZIP.
2. Open the extracted `mern-task-manager` folder in VS Code.
3. Install backend dependencies:
   ```bash
   cd server
   npm install
   ```
4. Create `server/.env` by copying `.env.example`, then set:
   ```env
   PORT=5000
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/taskflow?retryWrites=true&w=majority
   CLIENT_URL=http://localhost:5173
   ```
   Replace placeholders with your Atlas connection details. URL-encode special characters in the database password. In Atlas, add your current public IP under Network Access and ensure the database user has read/write access.
5. Start the backend:
   ```bash
   npm run dev
   ```
6. In a second terminal:
   ```bash
   cd client
   npm install
   npm run dev
   ```
7. Open http://localhost:5173.

The frontend uses `VITE_API_URL` if supplied; otherwise it calls `http://localhost:5000/api`.

## API
Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | API health (outside `/api`, at `/health`) |
| GET | `/tasks` | List tasks; optional `status`, `priority`, `search` query parameters |
| GET | `/tasks/:id` | Get one task |
| POST | `/tasks` | Create a task |
| PUT | `/tasks/:id` | Update a task |
| PATCH | `/tasks/:id/toggle` | Toggle completed/pending |
| DELETE | `/tasks/:id` | Delete a task |

Example POST body:
```json
{
  "title": "Prepare internship demo",
  "description": "Test the task manager and update README",
  "priority": "High",
  "status": "Pending",
  "dueDate": "2026-12-20"
}
```

## Testing
From `server/`:
```bash
npm test
```
The API tests use an in-memory MongoDB instance and do not require Atlas. The first run may download the MongoDB test binary.

Manual workflow checklist:
- [ ] Create a task with valid fields.
- [ ] Confirm it appears after refresh (database persistence).
- [ ] Edit its title and due date.
- [ ] Filter by status and priority; search by keyword.
- [ ] Mark complete and reopen.
- [ ] Delete a task and confirm it disappears.
- [ ] Try an empty title, invalid priority and malformed ID; confirm useful errors.
- [ ] Stop MongoDB / use an invalid URI and confirm startup reports a connection failure.

## Known limitations
- This assessment version is a single-user task manager; authentication and per-user access control are not included.
- No file attachments, recurring tasks, notifications or pagination.
- The app expects the backend and frontend to run locally in separate terminals.

## Code0 AI development experience
The assessment requires use of the Code0 VS Code extension. Keep this section truthful: record the prompts you actually used in Code0 and the checks you personally performed. The following are suggested activities; replace the bracketed notes with your real results.

1. **Project understanding:** Asked Code0 to explain the Express/Mongoose request flow. Independently checked the route → controller → model flow and verified the API endpoints.
2. **Frontend components:** Asked Code0 to review the task form/card component structure and suggest improvements. Independently tested required-field handling and responsive layout in the browser.
3. **API and database integration:** Used Code0 to help inspect the task CRUD API and Mongoose schema. Independently created, fetched, updated and deleted a task and checked persistence in MongoDB.
4. **Debugging:** Asked Code0 to help diagnose [describe the actual issue you encountered]. Independently reproduced the issue, applied/checked the fix and confirmed the expected response.
5. **Testing/refactoring:** Asked Code0 to review validation/error handling or suggest test cases. Independently ran `npm test` and manually checked the main user workflows.

**Important:** Do not claim you performed any Code0 activity unless you actually did. Save the prompts/responses or brief notes as evidence if requested.

## GitHub submission
Create a public repository, for example `mern-taskflow`, then from the project root:
```bash
git init
git add .
git commit -m "Build MERN TaskFlow task manager"
git branch -M main
git remote add origin https://github.com/<your-username>/mern-taskflow.git
git push -u origin main
```
Add screenshots of the running application to `screenshots/` and update this README with their filenames before submission.
