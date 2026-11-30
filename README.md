# Gopal Mishra — Developer Portfolio

A responsive, animated React + Vite portfolio, ready to deploy on Vercel.

## 1. Before publishing

Open `src/main.jsx` and update the `profile` object near the top:
- `email`: your real email address
- `linkedin`: your LinkedIn profile URL
- `github`: keep or update your GitHub URL if needed

Check each project description and link to make sure it reflects the version you want recruiters to see.

## 2. Add your resume

Copy your resume PDF into the `public` folder and name it exactly:

`resume.pdf`

The Resume links already point to `/resume.pdf`.

## 3. Run locally

Install Node.js (LTS), then open this project folder in a terminal:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## 4. Build and deploy to Vercel

```bash
npm run build
```

Push this folder to a new GitHub repository. On Vercel:
1. Select **Add New → Project**.
2. Import the GitHub repository.
3. Framework preset: **Vite**.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Click **Deploy**.

No environment variables are required.

## Notes
- This project intentionally uses plain CSS for animations and styling, so Tailwind setup is not required.
- Replace the placeholder email and LinkedIn URL before sharing the portfolio.
- The 293+ LeetCode figure and education/experience details are editable in `src/main.jsx`; keep them accurate and current.
