# Login Feature Implementation

## Plan Steps
- [x] Step 1: Update server/Authentication.js (add CORS middleware, install cors, add /profile protected endpoint, secure SECRET)
- [x] Step 2: Update frontend src/App.jsx (add signup toggle/form, auth state with login/logout/dashboard toggle, use token for protected view)
- [x] Step 3: Update src/App.css (add styles for signup form, dashboard)
- [x] Step 4: Update server/package.json if needed (add cors dep)
- [x] Step 5: Test setup (install deps, start servers, test login/signup/profile)
- [x] Step 6: Complete task and cleanup TODO.md

**Current Status**: Login backend/frontend already functional. Enhancements for full flow: CORS, protected route, signup UI toggle, dashboard post-login.

**Run Commands**:
- Backend: `cd server && npm install && npm start`
- Frontend: `npm run dev`

**Assumptions**: MySQL DB 'database' with table 'student(id, email, password, name)' exists. Frontend on port 5173 (CORS handled)."

