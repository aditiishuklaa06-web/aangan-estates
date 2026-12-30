# Aangan Estates

A modern and responsive real estate website designed to help users explore properties, view detailed listings and submit enquiries.

**Live Website:** https://aangan-estates.aditi-aangan-estates.workers.dev/

**GitHub Repository:** https://github.com/aditiishuklaa06-web/aangan-estates

## Features

### User Features
- Browse available properties.
- Filter properties by purpose, city, type, bedrooms and price.
- Sort property listings.
- View detailed property information and images.
- Submit property enquiries through the contact form.
- Responsive design for desktop and mobile devices.

### Admin Features
- Secure admin login using Firebase Authentication.
- Dashboard with property statistics.
- Add, edit and delete property listings.
- Publish and unpublish properties.
- View customer enquiries.

## Tech Stack

- **Frontend:** Astro, TypeScript, HTML, CSS, JavaScript
- **Database:** Firebase Cloud Firestore
- **Authentication:** Firebase Authentication
- **Deployment:** Cloudflare Workers
- **Version Control:** Git and GitHub

## Project Structure

```text
aangan-estates/
├── public/
│   └── images/
├── src/
│   └── pages/
│       ├── index.astro
│       ├── properties.astro
│       ├── property.astro
│       ├── about.astro
│       ├── contact.astro
│       ├── admin.astro
│       └── admin-dashboard.astro
├── package.json
├── astro.config.mjs
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 22.23.4 or later
- npm

### Installation

1. Clone the repository:

```bash
git clone https://github.com/aditiishuklaa06-web/aangan-estates.git
```

2. Navigate to the project directory:

```bash
cd aangan-estates
```

3. Install dependencies:

```bash
npm install
```

4. Configure the required Firebase project settings and credentials.

5. Start the development server:

```bash
npm run dev
```

6. Open `http://localhost:4321/` in your browser.

## Build

To check the production build:

```bash
npm run build
```

## Deployment

The project is deployed using Cloudflare Workers.

```bash
npx wrangler deploy
```

## Security

- Firebase Authentication is used for admin access.
- Firestore security rules protect property and admin data.
- Service account credentials should never be committed to the repository.

## Author

**Aditi Shukla**

B.Tech - Computer Science and Engineering (Cyber Security)