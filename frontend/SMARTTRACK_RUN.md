# SmartTrack MVP – How to run

## NPM packages

No extra packages. Uses existing: `react`, `react-dom`, `react-router-dom`, `framer-motion` (optional for this MVP; can remove if you want minimal deps), `vite`, `typescript`.

## Run steps

1. From project root:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
2. Open the URL Vite prints (e.g. `http://localhost:5173`).

## URLs to test

| URL | Purpose |
|-----|--------|
| `/` | Landing: app explanation, Register / Log in |
| `/register` | Sign up: name, email, password, school, track, optional WASSCE JSON |
| `/login` | Log in: email, password (local only) |
| `/dashboard` | Profile, onboarding status, attempt history, links to quiz/results/recommendations |
| `/dashboard/onboarding` | Onboarding quiz: subject MCQ then psychometric Likert 1–5 |
| `/dashboard/results` | Topic/trait scores and feature summary (optional `?attempt=<id>` for past attempt) |
| `/dashboard/recommendations` | Top 3 programs + “Is this accurate?” feedback (Yes/No + optional comment) |

## Flow

1. **Register** → creates user in localStorage, logs in, redirects to dashboard.
2. **Dashboard** → “Start onboarding quiz” if no feature summary yet.
3. **Onboarding quiz** → Subject (8 MCQ), then psychometric (8 Likert). Submit → save attempt, build feature summary, redirect to Results.
4. **Results** → View scores and feature summary; link to Recommendations.
5. **Recommendations** → Top 3 rule-based programs; submit feedback (anonymized, stored in localStorage).

## Swapping to API later

- **Auth**: Replace `authService` impl with `fetch('/api/register')`, `fetch('/api/login')`, store token; keep same interface.
- **Profile**: Replace `profileService` get/update with GET/PATCH `/api/profile`.
- **Quiz**: GET questions from API; POST attempt to `/api/attempts`; feature summary can stay client-side or move to server.
- **Recommendations**: POST feature summary to `/api/recommendations` (ML model) instead of `getRecommendations(summary)`.
- **Feedback**: POST to `/api/feedback` instead of `feedbackService.submit()`.
