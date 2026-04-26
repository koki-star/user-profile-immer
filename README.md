# user-profile-immer

Project built with Vite + React. This app uses `useImmer` from `use-immer` to manage and update a nested `userProfile` state in real time.

## Tools Used

- React (Vite)
- immer
- use-immer

## Features

- Nested state shape:
  - `name`
  - `email`
  - `contactDetails.phone`
  - `contactDetails.address`
  - `preferences.newsletter`
  - `preferences.notifications`
- Draft-style updates with `useImmer`
- Live state preview with `<pre>`
- Simple status messages for demo/testing

## Run Locally

```bash
npm install
npm run dev
```

Then open the local URL shown in the terminal.

This project is designed for manual UI demo testing (no testing framework required).

## Project Structure

```text
user-profile-immer/
├── public/
│   └── favicon.svg
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── UserProfileWithImmer.jsx
│   ├── App.css
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
├── .gitignore
└── README.md
```
