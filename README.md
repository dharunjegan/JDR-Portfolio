# JDR Portfolio

A full-stack portfolio for **J. Dharun Reddy**, built with React, Express and MongoDB. The visual system uses bold borders, offset shadows, a warm paper grid and bright cyan, yellow, pink and mint accents. The content is grounded in the supplied résumé and the source code in Dharun's public GitHub repositories.

## MERN Technology Stack

![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

**Frontend:** React.js  
**Backend:** Node.js + Express.js  
**Database:** MongoDB with Mongoose  
**Primary language:** JavaScript

**Live frontend:** [https://jdr-portfolio-psi.vercel.app](https://jdr-portfolio-psi.vercel.app)

**Live API:** [https://jdr-portfolio-api.onrender.com/api/health](https://jdr-portfolio-api.onrender.com/api/health)

![Portfolio home page](docs/screenshots/portfolio-home.png)

![Verified projects section](docs/screenshots/portfolio-projects.png)

<p align="center">
  <img src="docs/screenshots/portfolio-mobile.png" alt="Portfolio mobile home page" width="390">
</p>

## What is included

- Responsive single-page portfolio with desktop and mobile navigation
- Hero, about, journey, skills, verified projects, education, achievements and contact sections
- Eleven code-backed projects with filters and original generated cover artwork
- Light and dark themes with the selected theme saved locally
- Scroll progress, section checkpoints, reveal motion and a back-to-top control
- Reduced-motion support, keyboard access, semantic landmarks and descriptive image text
- Downloadable résumé and links to GitHub, LinkedIn and email
- EmailJS-ready contact form with client-side validation, a honeypot and a submit cooldown
- Express API backed by MongoDB, with a bundled frontend fallback if the API is unavailable
- SEO metadata, Open Graph tags, JSON-LD, `robots.txt` and `sitemap.xml`

The generated project covers are illustrative portfolio artwork. They are labelled **Project cover** in the interface and are not presented as screenshots of the underlying applications.

## Stack

| Layer | Technology |
| --- | --- |
| Frontend | React 18, JavaScript, CSS, EmailJS browser SDK |
| Backend | Node.js, Express, Mongoose |
| Database | MongoDB |
| Security | Helmet, CORS allow-list, request-size limit, environment validation |
| Tooling | Create React App, Node test runner, npm workspaces-style root scripts |

## Project structure

```text
Portfolio/
├── backend/
│   ├── config/          # Environment and MongoDB connection
│   ├── controllers/     # Read-only portfolio API handlers
│   ├── data/            # Verified seed content
│   ├── middleware/      # Database guard and error handling
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API routes
│   ├── scripts/         # Database seed command
│   └── tests/           # Schema and content integrity tests
├── frontend/
│   ├── public/assets/   # Portrait, résumé and project artwork
│   └── src/
│       ├── components/  # Navigation, cards, form and shared UI
│       ├── data/        # Offline fallback content
│       ├── hooks/       # API, reveal and active-section behaviour
│       ├── sections/    # Portfolio page sections
│       ├── services/    # API client
│       └── styles/      # Base, layout, component and responsive CSS
├── docs/screenshots/
└── package.json         # Root development commands
```

## Local setup

### Requirements

- Node.js 20 or newer
- npm 10 or newer
- MongoDB Community Server running locally, or a MongoDB Atlas connection string
- MongoDB Compass is optional and can be used to inspect the database

MongoDB Compass is a database client; it does not replace the MongoDB server. On Windows, confirm that the **MongoDB Server** service is running before seeding.

### Install

From the repository root:

```powershell
npm install
npm run install:all
```

Create the backend environment file:

```powershell
Copy-Item backend/.env.example backend/.env
```

The default local configuration is:

```dotenv
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/jdr_portfolio
CLIENT_URL=http://localhost:3000
```

Seed the verified content:

```powershell
npm run seed
```

Start the frontend and API together:

```powershell
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The API runs at [http://localhost:5000/api/health](http://localhost:5000/api/health).

To view the records in MongoDB Compass, connect to `mongodb://127.0.0.1:27017`, then open the `jdr_portfolio` database.

## EmailJS setup

The contact form is configured with EmailJS and verified against the connected Gmail service. The steps below describe how to replace the current public browser configuration for another EmailJS account.

1. In EmailJS, connect an email service that can deliver to `thejdr2006@gmail.com`.
2. Create a template that uses these variables:
   - `{{from_name}}`
   - `{{reply_to}}`
   - `{{subject}}`
   - `{{message}}`
   - `{{to_email}}`
3. Copy the frontend example file:

   ```powershell
   Copy-Item frontend/.env.example frontend/.env.local
   ```

4. Add the EmailJS values:

   ```dotenv
   REACT_APP_API_URL=http://localhost:5000/api
   REACT_APP_SITE_URL=http://localhost:3000
   REACT_APP_EMAILJS_SERVICE_ID=service_xxxxxxx
   REACT_APP_EMAILJS_TEMPLATE_ID=template_xxxxxxx
   REACT_APP_EMAILJS_PUBLIC_KEY=your_public_key
   ```

5. Restart the React development server and send a test message.

The EmailJS public key is designed for browser use. Keep private service credentials out of frontend environment files and never commit `.env` files.

## API

All endpoints are read-only.

| Endpoint | Response |
| --- | --- |
| `GET /api/health` | Service and database status |
| `GET /api/profile` | Identity, biography, education and contact links |
| `GET /api/projects` | Verified project cards and filters |
| `GET /api/experience` | Internship and training timeline |
| `GET /api/skills` | Grouped technical skills |
| `GET /api/achievements` | Certifications and awards |

When MongoDB is unavailable, the API reports a degraded health state and serves its bundled verified portfolio content. Adding `MONGO_URI` switches the same endpoints to MongoDB without requiring a frontend change.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Run React and Express together |
| `npm run frontend` | Run only the React development server |
| `npm run backend` | Run only the API with Nodemon |
| `npm run seed` | Replace portfolio collections with verified seed data |
| `npm run build` | Create an optimized frontend build |
| `npm test --prefix backend` | Run backend schema and content tests |
| `npm run check --prefix backend` | Check backend entry-point syntax |

## Deployment

The production architecture uses:

- **Vercel** for the React frontend in `frontend/`
- **Render** for the Express API in `backend/`
- **MongoDB Atlas** for the production database
- **GitHub** as the deployment source and version-control repository

Required production variables:

| Service | Variable | Value |
| --- | --- | --- |
| Render | `NODE_ENV` | `production` |
| Render | `MONGO_URI` | Optional MongoDB Atlas connection string |
| Render | `CLIENT_URL` | Exact Vercel production origin |
| Vercel | `REACT_APP_API_URL` | Render service URL followed by `/api` |
| Vercel | `REACT_APP_SITE_URL` | Exact Vercel production origin |
| Vercel | `REACT_APP_EMAILJS_SERVICE_ID` | EmailJS service ID |
| Vercel | `REACT_APP_EMAILJS_TEMPLATE_ID` | EmailJS template ID |
| Vercel | `REACT_APP_EMAILJS_PUBLIC_KEY` | EmailJS browser public key |

Render builds from the repository root with `cd backend && npm ci` and starts with `cd backend && npm start`. Vercel uses `frontend/` as its project root and reads `frontend/vercel.json`.

After creating the Atlas database, seed it once from an environment that can reach Atlas:

```powershell
$env:MONGO_URI="mongodb+srv://..."
npm.cmd run seed --prefix backend
```

Never commit `.env` files or database credentials. The backend CORS allow-list reads `CLIENT_URL`; use the exact HTTPS frontend origin.

## Validation performed

- Optimized React production build
- Mongoose schema and seed-content tests
- Backend syntax check
- Live MongoDB seed and API endpoint checks
- Desktop and responsive browser inspection
- Project filter, navigation, direct hash-link and image-loading checks
- Contact validation and missing-EmailJS-configuration path
- Live EmailJS contact-form delivery and Email History confirmation
- Console review after the final code changes

Live EmailJS delivery was verified through the portfolio contact form; EmailJS recorded the `Contact Us` request with an `OK` result. External deployment was intentionally left for a separate, explicit deployment request.

## Content and asset notes

- Personal and education details were verified against the supplied résumé.
- Project descriptions and technology lists were checked against the public source repositories on [Dharun's GitHub profile](https://github.com/dharunjegan).
- The portrait is the user-supplied passport-size photograph.
- Project covers were created specifically for this portfolio with OpenAI image generation and exported as optimized WebP assets.
- The visual direction draws from the supplied portfolio reference and screen recording while using original composition, copy and project artwork.
