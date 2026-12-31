# IssueFlow Role-Based Project Report

## Completed

- Preserved the existing React/Vite issue tracker design and CRUD behavior.
- Added JWT authentication.
- Added bcrypt password hashing.
- Added User and Admin Mongoose models.
- Added role-based backend authorization.
- Added public registration, user login, and admin login.
- Added protected user dashboard, issue list, issue reporting, issue details, and profile routes.
- Added protected admin dashboard, all-issues management, resolution notes, and user management routes.
- Added user issue ownership and open-issue edit/delete restrictions.
- Added reporter, category, reproduction, expected, actual, resolution, and assignment fields to issues.
- Added environment-only admin seeding.
- Added admin and user API endpoint groups.
- Added frontend authentication context and protected-route component.
- Added role-aware sidebar navigation and logout.

## Verified

- Frontend production build passed.
- Backend started and connected to local MongoDB `issueflow`.
- Protected issue APIs returned 401 without a JWT.
- Weak registration passwords returned 400.
- Invalid user credentials returned 401.
- Duplicate email registration returned 409.
- Valid user registration returned 201.
- Valid user login and `/auth/me` returned 200.
- User dashboard returned 200.
- User issue create/read/update/delete returned 200/201.
- Admin seeding created an environment-backed admin.
- Admin login returned 200.
- Admin dashboard, users, and issue APIs returned 200.
- A normal user received 403 from an admin dashboard API.
- Browser landing page rendered.
- Browser user login rendered and redirected to `/dashboard`.
- Browser admin login rendered and redirected to `/admin`.
- Browser `[TEST]` issue create/delete completed and showed success feedback.

## Pending

- Final admin credentials must be supplied through environment variables on the deployment backend.
- MongoDB Atlas and Render deployment are not complete.
- Browser visual confirmation of every responsive breakpoint remains manual.
- Automated test suite and E2E test runner are not included.
- The test user and test admin remain in local MongoDB only if they were created during local verification.
- Existing issue records created before role support have no reporter reference.
- HTTP bearer tokens are stored in browser localStorage; secure HttpOnly cookie support may be considered for a later security hardening stage.
