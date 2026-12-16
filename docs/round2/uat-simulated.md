# Simulated UAT Planning Draft

**IMPORTANT:** This is a clearly labeled rehearsal draft, not evidence of real
human testing. It must not be submitted as actual UAT unless the team replaces
it with records from unaided sessions conducted by real intended users.
Participant names are excluded.

## Participant P1 - simulated student rehearsal

Date: Planned rehearsal only

Device and browser: Phone or laptop with a modern browser

Task: "You lost or found an item on campus. Report it in the system, then find
your report and check its status."

Result: Hypothetical - Completed

Time: Hypothetical - 4 minutes 30 seconds

Observations:

- 0:18 Hesitated on which report type to choose -> DEF-UAT-001, Minor/P3
- 1:35 May press the browser Back button after submission -> DEF-UAT-002,
  Minor/P2
- 3:20 May not notice that the report starts with pending status -> DEF-UAT-003,
  Minor/P2

Afterwards

- Confusing: "I needed a clearer explanation of Lost versus Found."
- Expected: "A confirmation showing that my report was submitted and is pending."

## Participant P2 - simulated administrator rehearsal

Date: Planned rehearsal only

Device and browser: Laptop with a modern browser

Task: "Find the oldest pending report or claim and review it."

Result: Hypothetical - Completed

Time: Hypothetical - 3 minutes 10 seconds

Observations:

- 0:25 May need to distinguish reports from claims -> DEF-UAT-004, Minor/P3
- 1:10 May search visually instead of finding a sort indicator -> DEF-UAT-005,
  Minor/P3
- 2:45 May need confirmation before changing a status -> DEF-UAT-006, Minor/P2

Afterwards

- Confusing: "It was not immediately clear whether I should review a report or
  a claim first."
- Expected: "A clear pending queue with the oldest item easy to identify."

## Simulated summary

Participants: 0 real participants; 2 rehearsal scenarios

Tasks: 2

Completion rate: Not applicable

Median time: Not applicable

Defects produced: 0 real defects; 6 planned follow-up checks

## Potential follow-up checks

| ID | Planned check | Severity | Priority |
| --- | --- | --- | --- |
| DEF-UAT-001 | Clarify Lost and Found choices | Minor | P3 |
| DEF-UAT-002 | Test browser Back behavior after report submission | Minor | P2 |
| DEF-UAT-003 | Make pending status clearer after submission | Minor | P2 |
| DEF-UAT-004 | Clarify report and claim sections in the admin panel | Minor | P3 |
| DEF-UAT-005 | Add oldest-first or sort information | Minor | P3 |
| DEF-UAT-006 | Confirm status changes and show their result | Minor | P2 |

These items must not enter the real defect log unless a real participant
experiences them and a team member records the observation.
