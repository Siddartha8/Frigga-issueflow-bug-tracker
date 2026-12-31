# IssueFlow

IssueFlow is a MERN-stack bug tracking and issue management application created for a Software Developer Intern assessment for Frigga Cloud Labs. It provides a professional issue dashboard, issue CRUD operations, search and filtering, status updates, and priority/status reporting.

The application uses the existing local MongoDB database named `issueflow`. It does not create a second database or delete unrelated records.

## Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Application Architecture](#application-architecture)
- [Folder Structure](#folder-structure)
- [Issue Data Model](#issue-data-model)
- [Prerequisites](#prerequisites)
- [Local Setup](#local-setup)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
- [Available URLs](#available-urls)
- [API Reference](#api-reference)
- [Search and Filtering](#search-and-filtering)
- [Validation and Error Handling](#validation-and-error-handling)
- [UI Behavior](#ui-behavior)
- [Testing and Verification](#testing-and-verification)
- [Sample Data](#sample-data)
- [Visual and Browser Verification](#visual-and-browser-verification)
- [Known Limitations](#known-limitations)
- [Screenshots](#screenshots)
- [Git and Deployment Notes](#git-and-deployment-notes)
- [Troubleshooting](#troubleshooting)

## Features

### Role-based authentication

- Public landing page
- User registration and login
- Separate administrator login
- JWT authentication
- User and Admin role authorization
- Protected frontend routes
- Protected REST API routes
- Logout with local session removal
- Initial admin seeding through backend environment variables

### Dashboard

- Total issue count
- Open issue count
- In Progress issue count
- Resolved issue count
- Closed issue count
- Issues grouped by status
- Low, Medium, High, and Critical priority counts
- Five most recent issues

### Issue Management

- Create an issue
- View all issues
- Edit an issue
- Delete an issue
- Change status directly from the issue table
- Search by issue title or description
- Filter by priority
- Filter by status
- Combine search and filter criteria

### Feedback and Accessibility

- Inline form validation
- API loading and retry states
- Success feedback after create, edit, delete, and status change
- Delete confirmation dialog
- Status-update rollback if an API request fails
- Keyboard focus indicators
- Labels for icon-only controls
- Responsive desktop, tablet, and phone layouts
- Mobile sidebar menu below 650px

## Technology Stack

### Frontend

- React 19
- Vite 8
- React Router
- Axios
- Tailwind CSS 4
- Lucide React icons

### Backend

- Node.js
- Express 5
- Mongoose
- dotenv
- CORS
- Nodemon for development

### Database

- MongoDB
- Existing database: `issueflow`
- Existing collection: `issues`

## Application Architecture

IssueFlow uses a separate frontend and backend.

```text
Browser
  |
  | HTTP
  v
React + Vite frontend
  |
  | Axios REST requests
  v
Express API
  |
  | Mongoose
  v
MongoDB issueflow database
```

The frontend is responsible for presentation and user interaction. The Express API owns request validation and database operations. Mongoose validates and persists issue documents.

## Folder Structure

```text
IssueFlow/
|-- .gitignore
|-- README.md
|-- backend/
|   |-- .env
|   |-- config/
|   |   `-- db.js
|   |-- controllers/
|   |   `-- issueController.js
|   |-- middleware/
|   |   `-- errorMiddleware.js
|   |-- models/
|   |   `-- Issue.js
|   |-- routes/
|   |   `-- issueRoutes.js
|   |-- node_modules/
|   |-- package.json
|   |-- package-lock.json
|   `-- server.js
`-- frontend/
    |-- index.html
    |-- package.json
    |-- package-lock.json
    |-- vite.config.js
    |-- public/
    `-- src/
        |-- App.jsx
        |-- index.css
        |-- main.jsx
        |-- components/
        |   |-- Header.jsx
        |   `-- Sidebar.jsx
        |-- pages/
        |   |-- Dashboard.jsx
        |   |-- Issues.jsx
        |   `-- IssueForm.jsx
        |-- services/
        |   `-- issueService.js
        `-- assets/
```

Some directories are generated or local-only and should not be committed:

- `backend/node_modules/`
- `backend/.env`
- `frontend/node_modules/`
- `frontend/dist/`

## Issue Data Model

The Mongoose `Issue` model is stored in the MongoDB `issues` collection.

| Field | Type | Required | Supported Values / Behavior |
|---|---|---|---|
| `title` | String | Yes | Trimmed, 1-120 characters |
| `description` | String | Yes | Trimmed, maximum 5,000 characters |
| `priority` | String | Yes | `Low`, `Medium`, `High`, `Critical` |
| `status` | String | Yes | `Open`, `In Progress`, `Resolved`, `Closed` |
| `createdAt` | Date | Automatic | Set by Mongoose timestamps |
| `updatedAt` | Date | Automatic | Updated by Mongoose timestamps |

Default values:

- `priority`: `Medium`
- `status`: `Open`

Example document:

```json
{
  "_id": "MongoDB-generated ObjectId",
  "title": "Login page accepts invalid email addresses",
  "description": "The login form accepts malformed email values.",
  "priority": "High",
  "status": "Open",
  "createdAt": "ISO 8601 date",
  "updatedAt": "ISO 8601 date",
  "__v": 0
}
```

## Prerequisites

- Windows or a compatible operating environment
- Node.js
- npm
- A running local MongoDB server
- MongoDB available at `127.0.0.1:27017`

The MongoDB database must be named `issueflow`.

## Local Setup

### 1. Start MongoDB

Ensure the local MongoDB server is running.

### 2. Install backend dependencies

```powershell
cd C:\SID\Fragga\IssueFlow\backend
npm install
```

### 3. Install frontend dependencies

```powershell
cd C:\SID\Fragga\IssueFlow\frontend
npm install
```

### 4. Configure the backend environment

Create `backend/.env` from `backend/.env.example` if the example file is available. Do not commit the real `.env`.

```powershell
Copy-Item .env.example .env
```

For role-based authentication, add:

```env
JWT_SECRET=<long-random-secret>
JWT_EXPIRES_IN=7d
```

To seed the initial admin, set these values only in backend environment variables:

```env
ADMIN_NAME=<admin-name>
ADMIN_EMAIL=<admin-email>
ADMIN_PASSWORD=<strong-admin-password>
```

Then run:

```powershell
npm run seed-admin
```

The seeding script creates the admin only if that email is not already present. Public registration cannot create an administrator.

### 5. Start the backend

```powershell
cd C:\SID\Fragga\IssueFlow\backend
npm run dev
```

The backend uses port `5000` by default.

### 6. Start the frontend

Open another terminal:

```powershell
cd C:\SID\Fragga\IssueFlow\frontend
npm run dev -- --host 0.0.0.0
```

The frontend uses Vite on port `5173` by default.

## Environment Variables

The backend uses:

```env
PORT=<backend-port>
MONGO_URI=<mongodb-connection-string>
NODE_ENV=<environment>
```

Important:

- These values are for local development.
- Never print or commit real secrets.
- Do not change the MongoDB database name.
- `.env` and `*.env` files are excluded from Git.

## Running the Application

### Backend production-style start

```powershell
cd C:\SID\Fragga\IssueFlow\backend
npm start
```

### Backend development start

```powershell
cd C:\SID\Fragga\IssueFlow\backend
npm run dev
```

### Frontend development start

```powershell
cd C:\SID\Fragga\IssueFlow\frontend
npm run dev
```

Vite provides hot module replacement during frontend development. The React Compiler is not enabled because it was not required for this assessment and could add build-time and debugging complexity.

### Frontend lint check

```powershell
cd C:\SID\Fragga\IssueFlow\frontend
npm run lint
```

### Frontend production build

```powershell
cd C:\SID\Fragga\IssueFlow\frontend
npm run build
```

## Available URLs

| Purpose | URL |
|---|---|
| IssueFlow dashboard | http://localhost:5173 |
| Backend health check | http://localhost:5000/api/health |
| Issues API | http://localhost:5000/api/issues |
| Dashboard statistics API | http://localhost:5000/api/issues/stats |

The backend root `/` is not a UI route. Opening `http://localhost:5000/` returns a route-not-found JSON response. Open port `5173` in the browser.

## Routes

| Frontend Route | Page |
|---|---|
| `/` | Dashboard |
| `/issues` | Issue list |
| `/issues/new` | Create issue |
| `/issues/:id/edit` | Edit issue |

## API Reference

Base URL:

```text
http://localhost:5000/api
```

### Authentication

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/auth/register` | Public | Register a normal user |
| POST | `/auth/login` | Public | Authenticate a normal user |
| GET | `/auth/me` | User JWT | Return the authenticated user |
| POST | `/admin/login` | Public | Authenticate a seeded administrator |

Protected requests use:

```text
Authorization: Bearer <JWT>
```

### User APIs

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/user/dashboard` | User | Dashboard counts and recent own issues |
| GET | `/user/issues` | User | List issues reported by the user |
| POST | `/user/issues` | User | Report a new issue |
| GET | `/user/issues/:id` | Owner | View issue details |
| PUT | `/user/issues/:id` | Owner, open issue | Edit an issue |
| DELETE | `/user/issues/:id` | Owner, open issue | Delete an issue |

### Admin APIs

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/admin/dashboard` | Admin | Admin statistics and recent issues |
| GET | `/admin/users` | Admin | Registered users |
| GET | `/admin/issues` | Admin | All issues with filters |
| GET | `/admin/issues/:id` | Admin | Complete issue details |
| PUT | `/admin/issues/:id` | Admin | Update issue fields and resolution data |
| PATCH | `/admin/issues/:id/status` | Admin | Change status and resolution note |

### Health

`GET /health`

Successful response:

```json
{
  "status": "ok",
  "database": "issueflow"
}
```

### Get issues

`GET /issues`

Optional query parameters:

- `search`: matches issue titles and descriptions
- `priority`: `Low`, `Medium`, `High`, or `Critical`
- `status`: `Open`, `In Progress`, `Resolved`, or `Closed`

Example:

```text
GET /issues?search=login&priority=High&status=Open
```

### Get issue statistics

`GET /issues/stats`

Returns total, status, and priority counts.

### Get one issue

`GET /issues/:id`

Responses:

- `200`: issue returned
- `400`: malformed MongoDB ObjectId
- `404`: valid ID that does not exist

### Create issue

`POST /issues`

Request body:

```json
{
  "title": "Example issue title",
  "description": "Example issue description",
  "priority": "High",
  "status": "Open"
}
```

Responses:

- `201`: issue created
- `400`: validation or enum error

### Update issue

`PUT /issues/:id`

Request body fields are optional, for example:

```json
{
  "title": "Updated issue title",
  "description": "Updated issue description",
  "priority": "Critical",
  "status": "Resolved"
}
```

Responses:

- `200`: issue updated
- `400`: malformed ID or validation/enum error
- `404`: valid ID that does not exist

Updates run Mongoose validators.

### Delete issue

`DELETE /issues/:id`

Responses:

- `200`: issue deleted
- `400`: malformed MongoDB ObjectId
- `404`: valid ID that does not exist

Successful response:

```json
{
  "message": "Issue deleted successfully"
}
```

## Search and Filtering

Search is case-insensitive and matches both issue titles and descriptions. Regular-expression characters entered by the user are escaped before querying MongoDB.

Supported filters:

- All priorities or `Low`, `Medium`, `High`, `Critical`
- All statuses or `Open`, `In Progress`, `Resolved`, `Closed`

Search and filters can be combined.

## Validation and Error Handling

The API rejects:

- Empty or whitespace-only titles
- Missing required fields
- Unsupported priority values
- Unsupported status values
- Malformed MongoDB ObjectIds

Status rules:

- `400 Bad Request`: malformed input, validation failure, invalid enum, or malformed ID
- `404 Not Found`: valid ObjectId that does not identify an issue
- `500 Internal Server Error`: unexpected server failures

The frontend trims submitted titles, validates empty titles and descriptions, and shows:

- Inline field errors
- A general form error
- Dashboard and issue-list retry states
- Status-update rollback and error feedback

## UI Behavior

### Design

- Dark fixed sidebar
- Purple primary accent
- White content cards
- Consistent border radii and card shadows
- Five dashboard stat cards
- Status distribution chart
- Priority overview with real counts
- Recent issues list
- Colored priority and status badges

### Recent Issues

Recent issue statuses use badges with existing status colors:

- Open: violet
- In Progress: amber
- Resolved: green
- Closed: gray

### Sidebar

- Full sidebar on desktop
- Compact sidebar at tablet widths
- Menu-button and overlay sidebar at widths below 650px
- Keyboard focus outlines appear only for `:focus-visible`
- Unsupported controls were removed rather than left non-functional

### Create and Edit Forms

- Form is centered in the content area
- Title and description are labeled
- Inline validation messages explain invalid input
- Saving button displays `Saving...` and is disabled while submitting
- Create and edit redirect to the issue list with success feedback

### Delete

Deleting an issue requires confirmation in the browser. A successful delete shows a success message.

## Testing and Verification

The following development checks were performed:

- Role-based backend startup
- JWT user registration
- JWT user login
- Protected-route API rejection without a token
- Weak-password rejection
- Invalid-login rejection
- Duplicate-email rejection
- User-owned issue create/read/update/delete
- Environment-backed admin seeding
- Admin login
- Admin dashboard, users, and issue APIs
- Normal-user denial of admin APIs
- Browser landing-page rendering
- Browser user login and dashboard rendering
- Browser admin login and admin dashboard rendering
- Browser `[TEST]` issue create/delete with success feedback

- Frontend production build
- Backend health endpoint
- MongoDB connection
- API create, read, update, and delete operations
- Whitespace title rejection
- Invalid enum rejection
- Malformed ObjectId handling
- Valid missing-ID handling
- Title and description search
- Escaped regex-character search
- Dashboard total/status/priority count updates
- Cleanup of temporary `[TEST]` records
- Git working tree and ignored generated files

The following browser checks were not recorded as passed because no browser page was shared during development:

- Actual create/edit/delete interaction
- Status-dropdown rollback in the browser
- Mobile menu interaction
- Desktop/tablet/phone appearance
- Keyboard focus appearance
- Visual contrast confirmation

Use the manual checklist below for browser verification.

## Sample Data

Ten realistic bug-tracking issues were created earlier through `POST /api/issues`. They cover scenarios such as login validation, password reset, search behavior, status updates, mobile layout, deletion feedback, loading errors, and timestamp formatting.

Testing principles:

- Existing non-test records are not modified or deleted.
- Temporary test records use a title beginning with `[TEST]`.
- Test cleanup removes only `[TEST]` records created during the test.
- No direct database inserts were used to create the sample or test records.

## Visual and Browser Verification

Run both servers, open http://localhost:5173, and verify:

1. The dashboard loads without errors.
2. Five dashboard cards add up to the total issue count.
3. Priority counts show real Low, Medium, High, and Critical totals.
4. Create an issue and confirm the success message.
5. Return to the dashboard and confirm statistics changed.
6. Edit the issue and confirm success feedback.
7. Change status in the table and confirm the status badge/dropdown updates.
8. Return to the dashboard and confirm status counts changed.
9. Delete an issue and confirm the confirmation dialog and success message.
10. Confirm deleted issues disappear and dashboard totals update.
11. Search using text from a title.
12. Search using text from a description.
13. Search for text containing characters such as `[` or `*`.
14. Apply priority and status filters.
15. Verify no-results state.
16. Stop the backend and verify loading/error behavior and Retry buttons.
17. Restart the backend and retry.
18. Tab through the sidebar and controls and confirm visible keyboard focus.
19. Check desktop width.
20. Check tablet width around 900px.
21. Check phone width below 650px.
22. Open and close the mobile sidebar.
23. Verify the create/edit form is centered.
24. Submit whitespace-only title text and verify inline validation.
25. Submit an empty description and verify inline validation.

## Known Limitations

- There is no authentication or authorization.
- The profile section and notification/search controls are not implemented.
- There is no pagination or server-side sorting.
- Dashboard refresh is remount-based; shared cross-page refresh state was intentionally not added.
- No automated frontend test suite is included.
- Browser visual verification requires a shared browser or manual confirmation.
- API base URLs are currently fixed to localhost.
- CORS is configured for `http://localhost:5173`.
- The application is intended for local development and assessment use.
- MongoDB availability is required for all issue operations.

## Screenshots

The following screenshots were captured from the running IssueFlow application with live MongoDB data.

### Dashboard

![IssueFlow dashboard showing live status, priority, and recent-issue data](./screenshots/dashboard.png)

The dashboard currently shows the live issue totals, status distribution, priority overview, and the five most recently created issues.

### Issue List

![IssueFlow issue list showing real issue records and filters](./screenshots/issues.png)

The issue list shows real records from the `issueflow.issues` collection with search, priority/status filters, status dropdowns, and row actions.

### Create Issue

![IssueFlow create issue form](./screenshots/create-issue.png)

The centered create form includes title, description, priority, and status fields.

### Edit Issue

![IssueFlow edit issue form populated with live issue data](./screenshots/edit-issue.png)

The edit form is populated from an existing MongoDB issue and supports updating title, description, priority, and status.

### Mobile Layout

![IssueFlow dashboard at a 390-pixel phone viewport](./screenshots/mobile.png)

The mobile screenshot shows the responsive dashboard at a 390-pixel viewport, including the menu button and two-column statistic layout.

## Git and Deployment Notes

### Online deployment

The repository includes deployment configuration for:

- MongoDB Atlas: external MongoDB database
- Render: Express API hosting through [render.yaml](./render.yaml)
- GitHub Pages: React frontend through [.github/workflows/deploy-pages.yml](./.github/workflows/deploy-pages.yml)

Before the frontend can be deployed, add this GitHub repository Actions secret:

- `VITE_API_URL`: the deployed Render API URL, such as `https://<service-name>.onrender.com/api`

Before the backend can be deployed, add these Render environment variables:

- `MONGO_URI`: the MongoDB Atlas connection string
- `FRONTEND_URL`: `https://siddartha8.github.io`
- `NODE_ENV`: `production`

GitHub Pages must be configured to use **GitHub Actions** as its deployment source.

Before committing:

```powershell
git status
git diff --stat
```

The repository should not contain:

- `backend/.env`
- `backend/node_modules/`
- `frontend/node_modules/`
- `frontend/dist/`
- Database dumps
- Credentials or secrets

The `.gitignore` is designed to exclude local environment and generated folders.

To commit source changes:

```powershell
git add backend frontend README.md
git commit -m "feat: update IssueFlow"
```

Do not commit a real environment file.

## Troubleshooting

### MongoDB connection fails

- Ensure MongoDB is running locally.
- Confirm the local URI uses `mongodb://127.0.0.1:27017/issueflow`.
- Confirm the backend `.env` exists locally.

### Frontend cannot connect to backend

- Confirm the backend is running on port `5000`.
- Open `http://localhost:5000/api/health`.
- Confirm CORS is allowing `http://localhost:5173`.

### Vite reports another dev process

Vite may lock the project while another server is running. Open the existing URL at `http://localhost:5173`, stop the existing process, or start Vite with its explicit bypass flag only if needed.

### Port 5173 or 5000 is already in use

Stop the existing frontend or backend process, then restart the affected server.

### Backend root URL displays JSON route-not-found

This is not an application failure. The backend root is not a page. Open `http://localhost:5173` for the React UI.
