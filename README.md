# 🌐 Personal Portfolio Website — Bilingual Fullstack Project

Welcome to my personal portfolio website, a dynamic and bilingual (Spanish-English) web app where I showcase my background, skills, and projects in a clean and interactive interface.

This portfolio is not just a presentation — it’s a fullstack application built with the MVC architecture and includes features like email communication, responsive design, database connection, and media integration.

---

## 🚀 Features

- ✅ Bilingual support (Spanish/English switch via flag icon)
- ✅ Welcome page with:
  - GitHub profile link
  - Downloadable resume/portfolio
- ✅ Education section with degrees and certifications
- ✅ Projects section featuring personal work with links and video showcases (YouTube)
- ✅ Skills section highlighting my strongest tech areas
- ✅ “About Me” with a short personal background and introductory video
- ✅ Contact form with working mail integration (Nodemailer)
- ✅ Carousel/Slider effects (Swiper.js)
- ✅ Fully responsive design using TailwindCSS

---

## 🛠️ Tech Stack

**Frontend:**

- HTML
- CSS
- JavaScript
- EJS templating
- TailwindCSS
- Swiper.js (for carousels)

**Backend:**

- Node.js
- Express.js
- MVC architecture

**Database:**

- MongoDB
- Mongoose ORM

**Other Libraries:**

- Nodemailer (contact form emails)
- i18n for language switching

---

## 📸 Preview

![Homepage preview](./frontend/public/screenshoots/screenshotHome.png)
![Skills preview](./frontend/public/img/projects/portafolioskills.png)

---

## 📂 Project Structure

```text
PORTFOLIO-NICOLAS-PAEZ/
├── backend/                  # Server-side logic (MVC Architecture)
│   ├── config/              # Database configuration (bd.js)
│   ├── controllers/         # Controllers for each view/route
│   ├── models/              # Data models and seed scripts
│   ├── routes/              # Express routing definitions
│   └── app.js               # Main server entry point
├── frontend/                # Client-side assets and EJS views
│   ├── public/              # Static public assets
│   │   ├── css/             # Tailwind CSS & compiled styles
│   │   ├── docs/            # Downloadable files (Resumes/CVs)
│   │   ├── img/             # Images, icons, and assets
│   │   ├── js/              # Client-side JS and modules (Swiper)
│   │   └── screenshoots/    # Documentation preview screenshots
│   └── views/               # EJS templates
│       ├── errors/          # Error pages (404, 500, etc.)
│       ├── layouts/         # Main layout wrapper
│       ├── pages/           # Core page views (aboutMe, projects, etc.)
│       └── partials/        # Reusable UI components (nav, header, etc.)
├── .env                     # Environment variables (ignored)
├── package.json             # npm dependencies and scripts
├── README.md                # English documentation
└── README.es.md             # Spanish documentation
```

## 📬 Contact

You can reach me via the contact form on the site, or through:

- GitHub: [MI PERFIL DE GITHUB](https://github.com/NicoPaez95)
- Email: nicopaezdev@josenicolaspaez.com
- LinkedIn: [MI PERFIL DE LINKEDIN](https://www.linkedin.com/in/nicolas-paez-a4b954207/)

---

## 📘 Available in Spanish

> Este sitio está disponible también en español. Solo hay que hacer clic en el icono de la bandera en la parte superior derecha para cambiar el idioma.

You may also create a [README.es.md](README.es.md) for Spanish readers if you wish.

---

## 🙌 Final note

I built this project not only to present myself, but also to demonstrate my ability to work across the full stack, handle routing, language localization, email systems, and design — all in one real-world application.

---
