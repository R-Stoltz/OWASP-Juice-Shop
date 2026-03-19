# Juice Shop Style Login Demo

This repository contains a simple login form inspired by OWASP Juice Shop.

## Files
- `index.html` - login page UI
- `app.js` - client-side validation and form submission
- `server.js` - Express server with server-side validation and bcrypt password checking

## Validation
### Client-side
- Rejects empty email and password fields
- Checks that the email contains `@`
- Checks that the password is at least 8 characters long

### Server-side
- Revalidates all inputs
- Avoids trusting browser-side checks
- Compares the submitted password to a bcrypt hash
- Returns generic credential errors

## Run locally
```bash
npm install express bcrypt
node server.js
```
Then open `http://localhost:3000`.
