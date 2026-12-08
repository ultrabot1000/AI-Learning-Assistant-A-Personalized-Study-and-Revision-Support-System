# Week 07 Frontend – Manual Verification Checklist

Run these checks only after PostgreSQL is running, database/schema.sql is applied, and the backend/frontend servers are started.

| ID | Test | Expected result | Result |
|---|---|---|---|
| F01 | Open landing page | Page loads and navigation is visible | Not run |
| F02 | Open dashboard while logged out | Redirects to login | Not run |
| F03 | Register with valid details | Account is created and user is signed in | Not run |
| F04 | Register with invalid email or short password | Validation/API error is shown | Not run |
| F05 | Register with an existing email | Duplicate-account error is shown | Not run |
| F06 | Log in with valid credentials | Dashboard opens | Not run |
| F07 | Log in with invalid credentials | Error is shown without exposing secrets | Not run |
| F08 | Update profile name | New name persists after refresh | Not run |
| F09 | Create a course | Course appears in the list | Not run |
| F10 | Delete a course | Course is removed from the list | Not run |
| F11 | Save pasted notes (20+ chars) | Material appears in the list | Not run |
| F12 | Upload a valid text-based PDF under 10 MB | Extracted document appears as ready | Not run |
| F13 | Upload invalid/oversized PDF | Clear validation error is shown | Not run |
| F14 | Delete a document | Document is removed from the list | Not run |
| F15 | Log out | Token is invalidated and dashboard is protected | Not run |
| F16 | Resize to tablet/mobile widths | Layout remains usable without horizontal overflow | Not run |

Record actual outcomes, browser/device, date, and defects before marking tests passed.

## Evidence to capture
- Landing page
- Registration and login screens
- Student dashboard with a test account
- Profile update result
- Course list after creating a course
- Notes and PDF document list
- Postman/API health and authenticated responses
- Mobile-width dashboard

Do not include passwords, JWT values, private student information, or environment-file contents in screenshots.
