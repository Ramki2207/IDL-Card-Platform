# Project memory

## Product intent & audience

- Vite + React app with a backend database for assignment completion and progress tracking
- Users authenticate and privately complete assignments via a popup/modal form
- Admin dashboard exists to view assignment counts and oversight data

## Brand personality & voice

- Communication is direct and transparent, explaining what was broken and what changed in plain language

## Visual design & UX direction

- Tailwind CSS for styling, Lucide React for icons; no extra UI/theme packages
- Assignment answers entered through a popup/modal with form fields
- Red error messages shown on save failure; form state retained so user can retry
- Saved answers repopulate fields when reopening a completed assignment

## Decisions, constraints & rationale

- Fixed: database had a missing setting causing all assignment saves to fail silently with no user-visible error
- Fixed: reopening an assignment now restores previously saved answers
- Fixed: saving a completed assignment a second time no longer resets it to "not done"
- Fixed: answers are now private per-user; previously anyone could read any user's answers
- Step progress saving was already functional and remains intact
- Admin dashboard currently has no privileged DB access; after privacy fix it shows 0 for assignment counts

## Open questions & assumptions

- Admin dashboard needs proper secure access/authentication to view all users' answers — user was asked whether to implement this; no response yet
- Browser testing not performed in development environment; user asked to manually verify save/reopen flow