# EduMorph AI Contracts

## Core Collections

- `users`: secure student/admin profile, category, progress, weak topics, sustainability score, streak, coding performance, AI insights, learning DNA.
- `courses`: DSA course modules and lesson metadata.
- `progressrecords`: mastery, focus, time spent, last activity per concept.
- `quizattempts`: accuracy, speed, confidence, weak concepts, recommended level.
- `codingsubmissions`: language, code, tests, complexity, AI hints, optimizations.
- `revisionchedules`: forgetting-curve retention, due dates, priority, completion.
- `sustainabilitymetrics`: paper savings, accessibility completion, efficiency gain, inclusive education index.
- `aiinsights`: agent-generated recommendation logs.

## API Surface

- `GET /api/health`
- `GET /api/profile`
- `GET /api/courses/dsa`
- `POST /api/diagnostic`
- `POST /api/agents/:agent`
- `POST /api/revision/predict`

## Auth Strategy

The frontend demo uses a local session store. Production can attach Firebase/Auth0 ID tokens or a JWT to `Authorization: Bearer <token>`. The Express middleware already parses JWT tokens and exposes `req.user`.
