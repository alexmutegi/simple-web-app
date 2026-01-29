# StartupName Landing Page

A simple, production-ready landing page for a fictional startup. Built with React (Vite), JavaScript, and CSS modules. Includes a contact form with client-side validation, responsive layout, and semantic HTML.

## Tech Stack

- **React** (with Vite)
- **JavaScript** (no TypeScript)
- **CSS Modules** + one global CSS file (no Tailwind/Bootstrap)
- No external UI libraries

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
```

Output is in the `dist/` folder. To preview the production build locally:

```bash
npm run preview
```

## Project Structure

| Path | Purpose |
|------|---------|
| `index.html` | Entry HTML; root `#root` is the React mount point. |
| `src/main.jsx` | Application entry; mounts React and loads global CSS. |
| `src/App.jsx` | Root component; composes Layout and LandingPage. |
| `src/index.css` | Global styles: reset, CSS variables, base typography. |
| `src/components/layout/` | Layout wrapper (header + main + footer). |
| `src/components/Header.jsx` | Logo and nav links (Home, About, Contact). |
| `src/components/Footer.jsx` | Copyright and placeholder social links. |
| `src/components/Hero.jsx` | Hero section: headline, subheadline, CTA. |
| `src/components/Features.jsx` | Three feature cards. |
| `src/components/About.jsx` | About section (company description). |
| `src/components/ContactForm.jsx` | Contact form: name, email, message + validation. |
| `src/pages/LandingPage.jsx` | Composes Hero, Features, About, Contact. |
| `src/assets/` | Static assets (e.g. images). |

## Data Flow

- **App** renders **Layout**, which wraps **LandingPage**.
- **Layout** renders **Header**, `<main>{children}</main>**, and **Footer**.
- **LandingPage** renders **Hero**, **Features**, **About**, and the contact section (heading + **ContactForm**).
- Form state and validation live inside **ContactForm**; no global state.

## Form Validation

- **Required**: Name, email, and message are required. Errors show on submit and on blur.
- **Email**: Format is validated with a simple regex; invalid email shows “Please enter a valid email address.”
- **Success**: On valid submit, the form is replaced by a “Thank you! We’ll be in touch soon.” message. No backend; no page reload.

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for steps to deploy to Vercel or Netlify.

## License

MIT
