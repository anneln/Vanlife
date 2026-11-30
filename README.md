# Vanlife project

It's a project from a Scrimba course (Advanced React), which I rebuilt and improved. Users can browse vans and see their details. Hosts can log in to see their own vans and reviews. Try [Vanlife] 🚐

## Extra Features

The Scrimba project uses a fake server (Mirage JS). I made these changes:

1. I replaced Mirage JS with a real database: **Firebase** (Cloud Firestore).
2. I replaced the fake login with **Firebase Authentication**.
3. There are several hosts. Each host only sees their own vans and reviews.
4. After login, the user goes back to the page they wanted to visit before.
5. A user menu in the header with a **Log out** button.
6. Loading and error messages when data is not available.
7. I added more reviews and a second host to test the app.
8. A demo account so anyone can test the host dashboard.

## Security

- Firestore security rules: vans are public and read-only, reviews and user profiles can only be read by a logged-in user.
- Nobody can write data from the app. Data is only changed from the Firebase console.
- Host routes are protected: users who are not logged in are sent to the login page.
- The Firebase config in the code is public by design. The security rules protect the data.

**Files:**

- `src/api.js` - Firebase functions (vans, reviews, login, logout)
- `src/components/AuthRequired.jsx` - Protected routes

## Technical Requirements

- [x] React Router (nested routes, layout routes, `Outlet`)
- [x] Protected routes with `Navigate` and `useLocation`
- [x] Forms in React (controlled inputs)
- [x] State and `useEffect` for loading data
- [x] Error and loading states
- [x] Firebase Authentication (email and password)
- [x] Cloud Firestore (collections, queries with `where`)
- [x] Firestore security rules
- [x] Vite
- [x] Deployed on Netlify

## What I've learned

- How to connect a React app to **Firebase** and replace a fake API with a real database.
- The difference between **Firestore** (collections and documents) and Realtime Database.
- How **Firebase Authentication** works, and why passwords should never be stored in the database.
- How to link a user to their data with a `hostId` stored in a `users` collection.
- How to protect routes with a layout route and send the user back to the page they wanted.
- How to handle errors with `try / catch / finally`, and why an error must be thrown in the API function and caught in the component.
- The difference between `useNavigate` (in code) and `Navigate` (in the render).
- How `setState` works: pass the new value, or a function that returns it.
- How to write **Firestore security rules** to protect the data.
- How to deploy a React app with GitHub and Netlify.

## Demo account

To test the host pages, log in with this test account:

- **Email:** b@b.com
- **Password:** p123456

You can also try a second host, who has different vans and reviews:

- **Email:** a@a.com
- **Password:** p456789

## Run the project

```bash
npm install
npm run dev
```

You need your own Firebase project. Add your config in `src/api.js`.
