# Approach Note

I modeled roster planning around employees, operational pods, brands, and process-level requirements. A brand may have a single dedicated employee covering all its processes or multiple employees assigned to separate/shared processes. Each process has an operating calendar and minimum staffing requirement.

Roster generation uses a deterministic, explainable baseline: for each day, it checks whether each process operates, filters assigned employees by availability, weekly off, and leave, then allocates eligible employees. If staffing falls below the configured minimum, the application records a dated coverage gap instead of silently accepting an invalid roster. Managers retain control over assignment changes and final decisions.

The sample includes 35 employees, 20 brands, and five pods, with 80% single-resource brands and multi-resource examples. The current implementation prioritizes transparency and demonstrable validation. A production extension would add MongoDB persistence, shift-level constraints, global optimization/fairness, authentication, audit history, and roster approval.
