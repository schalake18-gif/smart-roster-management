# Smart Roster Management System — DataStraw Assessment

A browser-based roster planning MVP with 35 fictional employees, 20 brands, five operational pods, process-level coverage rules, monthly roster generation, coverage-gap detection, employee/brand views, and CSV export.

## Requirements
- Node.js 18+ and npm
- MongoDB is optional for this MVP: sample data is held in `backend/src/seed.js` so it runs without database setup. The assessment asks for a central database; MongoDB connection can be added as a next implementation step. Do not claim persistence is implemented.

## Run locally

### Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```
API: `http://localhost:5000/api/health`

### Frontend (new terminal)
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL, normally `http://localhost:5173`.

## Features
- 35 employees across five pods; pod leads are identified.
- 20 brands. 16 brands (80%) have one dedicated employee; four brands have three employees.
- Process assignments include Customer Support, Abandoned Cart Conversions, Retention, and NDR; shared process coverage is represented.
- Operating rules: `365_days`, `weekdays_holidays_off`, and `sundays_holidays_off`.
- Generate a selected month; the API considers weekly offs, provided public holidays, and leave entries.
- Coverage gaps are surfaced with date, brand, process, required staffing, and available staffing.
- Employee directory, brand directory, daily roster view, validation view, and CSV export.

## API
- `GET /api/health`
- `GET /api/overview`
- `GET /api/employees`, `/api/brands`, `/api/pods`, `/api/processes`
- `POST /api/roster/generate` body: `{ "year": 2026, "month": 12, "holidays": ["2026-12-25"], "leave": [{"employeeId":"E001","date":"2026-12-04"}], "weeklyOffOverrides": {"E001": 2} }`
- `POST /api/roster/validate` body: `{ "roster": [...] }`
- `GET /api/roster/latest`

## Scheduling approach and assumptions
The current scheduler is a deterministic, greedy baseline. For each date and each operating brand-process pair, it finds assigned employees who are available and not on leave or weekly off, then assigns up to the configured minimum. It flags a coverage gap when available staffing is below the requirement. Employees without a work assignment receive a status of leave, weekly off, or off.

Assumptions: weekly-off values use JavaScript day numbers (Sunday=0); holidays and leave are supplied to the generation endpoint; process rules are illustrative; shifts are not modeled, so overlap validation is limited; roster generation does not optimize fairness or preferences. The sample is fictional.

## README reasoning questions
1. **Model:** Employees have IDs, pod, lead status, weekly-off day, availability, and assignment references. Brands contain process rules and employee IDs. Pods are a team grouping; processes are named operational work types.
2. **Generation/constraints:** Iterate each date, check process operating rule, filter assigned employees against availability, leave, and weekly off, allocate up to minimum staffing, then report any shortfall.
3. **Single vs multi-resource:** 16 of 20 brands have one employee assigned across their processes. Four brands have three employees mapped to process responsibilities, with multi-person coverage represented in the sample.
4. **Single employee unavailable:** The assigned employee is filtered out; any process with no remaining eligible employee is reported as a coverage gap. The manager can review and change assignment/availability before regenerating.
5. **Conflicts/insufficient staffing:** The system reports dated coverage gaps rather than silently treating the roster as valid. The manager must resolve or explicitly accept the gap. The current baseline does not automatically reassign resources across brands.
6. **Automation vs human control:** Date-by-date allocation and coverage checks are automated. Assignment changes, approval of exceptions, and final publication remain manager-controlled to avoid silently changing client ownership.
7. **Scaling:** Persist entities and roster versions in MongoDB, add indexes and paginated APIs, move generation to a background job, use a constraint solver for global allocation, and add role-based access/audit history.
8. **One more week:** Add persistent MongoDB CRUD, shift-level modeling, robust global constraint optimization, fairness/preferences, roster versioning/approval, automated tests, and deployment hardening.

## Deployment and submission checklist
- Deploy frontend (e.g. Vercel) and backend (e.g. Render); set `VITE_API_URL` to the deployed API URL and configure `CLIENT_ORIGIN`.
- Add MongoDB persistence before presenting this as a production-ready database-backed system.
- Push source to GitHub; include `.env.example`, never commit `.env`.
- Record a 3–5 minute demo using the script in `docs/demo-script.md`.
- Add your LinkedIn URL and deployed URLs to the submission email.

## Important limitations
This is a functional assessment MVP, not a production-grade optimizer. It uses in-memory sample data, greedy allocation, no authentication, no shift duration model, and no persistent roster storage. Explain these trade-offs honestly in your walkthrough.
