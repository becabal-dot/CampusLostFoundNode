# Round 2 Critique Draft

## Status

The counterpart group's live URL and Round 1 critique have not been supplied.
No findings are listed here because findings must come from reproducible
testing of the counterpart system. Do not substitute assumptions for evidence.

## Attack plan

Test the counterpart's live system for 30 minutes:

1. Edit object IDs in URLs.
2. Save a form, remove its CSRF token, and submit it while logged in.
3. Submit over-long input.
4. Paste `<script>` into every text field.
5. Try `' OR 1=1 --` at login.
6. Open every privileged URL as an ordinary user.
7. Re-check each counterpart item from its Round 1 critique.

## Finding template

### Finding R2-[number] - [short, specific title]

**Steps**

1. [Exact first action]
2. [Exact second action]
3. [Exact submission or navigation]

**Result or evidence**

[Exact response, observed behavior, or screenshot]

**Violation**

[Requirement, security principle, OWASP item, or accessibility issue violated]

**Severity**

Critical / Major / Minor

**Recommendation**

[Concrete, achievable fix]

Every finding must contain exact steps, evidence, the violated item, severity,
and a concrete recommendation. Critique the system and behavior, never the
group or individual.
