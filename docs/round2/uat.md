# User Acceptance Testing Record

## Status
**Actual UAT has not yet been conducted.** The team should replace this template
with observations from at least two real intended users. Do not submit invented
times or quotes.

A clearly labeled planning draft is available at
[uat-simulated.md](./uat-simulated.md).

## Prepared tasks

### Student task

"You found or lost an item on campus. Report it in the system, then find your
report and check its status."

### Administrator task

"Find the oldest pending report or claim and review it."

The task giver must say only the goal above. The giver must not name buttons,
fields, or the next step.

## Session template

### Participant P1 - third-year student, first use

Date:

Device and browser:

Task: [paste the exact student or administrator goal]

Result: Completed / Not completed

Time:

Observations:

- [time] [hesitation, wrong turn, question, or surprising behavior] -> DEF-___

Afterwards

- Confusing:
- Expected:

### Participant P2 - intended user role, first use

Date:

Device and browser:

Task: [paste the exact student or administrator goal]

Result: Completed / Not completed

Time:

Observations:

- [time] [hesitation, wrong turn, question, or surprising behavior] -> DEF-___

Afterwards

- Confusing:
- Expected:

## Session procedure

1. Use the deployed URL and an account with invented data.
2. Explain that the system is being tested, not the participant.
3. Give the task once and remain silent.
4. Record completion, elapsed time, hesitations longer than about five seconds,
   wrong turns, and questions aloud.
5. Mark the task failed and move on if the participant remains stuck for more
   than two minutes.
6. Afterwards ask only:
   - "What was confusing?"
   - "What did you expect to happen?"

## Summary

Participants:

Tasks:

Completion rate:

Median time:

Defects produced:

## Defect logging rule

Turn every confirmed UAT finding into a defect or enhancement in
`docs/round2/defect-log.md`, assign it a severity and priority, and link it
from this record.
