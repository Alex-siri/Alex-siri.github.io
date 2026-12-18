# Modern Personal Portfolio

A sleek, responsive, and modern personal portfolio website built for Alula Muzey, an aspiring full-stack developer.

## ✨ Features
- **Interactive Particle Network:** A dynamic, neon-green particle system that dynamically pushes away from the user cursor using tsParticles.
- **Premium Dark Theme:** A crisp, high-contrast dark layout tailored specifically for a sleek developer aesthetic.
- **Interactive Project Showcase:** Clean, modern cards to display web development projects and live links.
- **Fully Responsive:** Optimized for desktop, tablet, and mobile devices.
- **Smooth Animations:** Scroll-spy navigation, fade-in loading cascades, and interactive hover effects.
- **Functional Contact Form:** Built-in Node.js backend to capture form submissions and email them directly to your inbox via Nodemailer.

## 🚀 Tech Stack

**Frontend:**
- HTML5 (Semantic Structure)
- CSS3 (Flexbox, CSS Grid, Custom Variables, Keyframe Animations)
- Pure JavaScript (DOM manipulation, IntersectionObserver, Fetch API)

**Backend:**
- Node.js
- Express.js (REST API processing)
- Nodemailer (Email delivery integration)
- CORS (Cross-Origin Resource Sharing)

## 📁 Project Structure

```text
FUTURE_FS_01/
├── README.md
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── bg/             # Custom SVG backgrounds for feature/skill cards
│   └── screenshots/    # README preview screenshots
└── backend/
	├── index.js
	└── package.json
```

## 🛠️ Run locally

The backend requires Node.js 20 (see `backend/.nvmrc`).

1. Copy `backend/.env.example` to `backend/.env` and set `SMTP_USER`, `SMTP_PASS`, and `CONTACT_EMAIL`. For Gmail, use an App Password for `SMTP_PASS`, not your normal account password.
2. In one terminal, start the API:
   ```bash
   cd backend
   npm ci
   npm start
   ```
   The API listens on `http://localhost:3001`.
3. In a second terminal, start the frontend:
   ```bash
   cd frontend
   npm ci
   npm run dev
   ```
   Open the Vite URL shown in the terminal (usually `http://localhost:5173`).

## Contact and feedback email setup

Email is sent by the Express API in `backend/`. It cannot send until `SMTP_USER` and `SMTP_PASS` are configured.

For production, deploy the included `render.yaml` blueprint and add the SMTP credentials as private Render environment variables. The Pages workflow uses `https://alula-portfolio-api.onrender.com` by default; if Render gives the service a different URL, set the GitHub Actions repository variable `VITE_API_BASE_URL` to that API's base URL and rerun **Deploy portfolio to GitHub Pages**.

Never commit `.env` files or put SMTP credentials in frontend code. If an SMTP app password was previously committed, revoke it and create a replacement before configuring the host.

---
*Developed by Alula Muzey*
