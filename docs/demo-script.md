# 3–5 minute demo walkthrough

1. **Intro (20 sec):** State the problem: plan monthly staffing across brands/processes and detect coverage gaps.
2. **Dashboard (30 sec):** Show employee, brand, pod and coverage counts. Explain the 35-employee / 20-brand sample and 80% single-resource design.
3. **Generate roster (45 sec):** Select a month and click Generate roster. Explain that operating calendars and weekly offs affect eligibility.
4. **Views (45 sec):** Open Employees and Brands, search an employee, then return to the daily roster. Show work and off statuses.
5. **Validation (45 sec):** Open Validation and explain any displayed coverage gaps: required versus available staffing on a date/process.
6. **Change scenario (45 sec):** In API request or a small code/config change, submit leave for a sole-resource employee and regenerate; show the resulting coverage gap. Example body: `{ "year": 2026, "month": 12, "leave": [{"employeeId":"E001","date":"2026-12-04"}] }`.
7. **Export and close (20 sec):** Export CSV and summarize the deterministic approach and limitations honestly.
