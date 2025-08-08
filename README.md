# 🌐 Personal Portfolio Website — Bilingual Fullstack Project

Welcome to my personal portfolio website, a dynamic and bilingual (Spanish-English) web app where I showcase my background, skills, and projects in a clean and interactive interface.  

This portfolio is not just a presentation — it’s a fullstack application built with the MVC architecture and includes features like email communication, responsive design, database connection, and media integration.

---

## 🚀 Features

- ✅ Bilingual support (Spanish/English switch via flag icon)
- ✅ Welcome page with:
  - GitHub profile link
  - Downloadable resume/portfolio
  - YouTube integration for project videos
- ✅ Education section with degrees and certifications
- ✅ Projects section featuring personal work with links
- ✅ Skills section highlighting my strongest tech areas
- ✅ “About Me” with a short personal background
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

![Homepage preview](./public/screenshoots/screenshotHome.png)
![Skills preview](./frontend/public/img/projects/portafolioskills.png)


> Add your screenshots inside the `/public` folder and make sure paths are correct when displaying them here.

---

## 📂 Project Structure

📂 PORTFOLIO-NICOLAS-PAEZ       # Root folder of the project
├── 📁 backend/                 # Server-side logic (MVC architecture)
│   ├── 📁 config/              # Global configurations (DB, nodemailer, etc.)
│   ├── 📁 controllers/         # Controllers for each route logic
│   ├── 📁 models/              # Mongoose models (MongoDB)
│   ├── 📁 routes/              # Route definitions (Express)
│   ├── 📁 scripts/             # Optional scripts (automation, helpers, etc.)
│   └── 📄 app.js               # Main entry point of the Node.js app
├── 📁 frontend/                # Frontend assets or client-side code (if separated)
│   ├──📁 public/                  # Static assets: images, CSS and frontend JS (public access)
│   ├──📁 views/                   # EJS templates rendered by the server
│         └── 📁 partials/            # Reusable EJS components like navbar, footer, etc.
├── 📄 README.md                # Project documentation
├── 📄 package.json             # npm dependencies and scripts configuration



---

## 📬 Contact

You can reach me via the contact form on the site, or through:

- GitHub: [@your-username](https://github.com/your-username)
- Email: yourname@example.com
- LinkedIn: [your-linkedin-profile](https://linkedin.com/in/yourname)

---

## 📘 Available in Spanish

> Este sitio está disponible también en español. Solo hay que hacer clic en el icono de la bandera en la parte superior derecha para cambiar el idioma.

You may also create a `README.es.md` for Spanish readers if you wish.

---

## 📄 License

This project is licensed under the MIT License — feel free to use and adapt it.

---

## 🙌 Final note

I built this project not only to present myself, but also to demonstrate my ability to work across the full stack, handle routing, language localization, email systems, and design — all in one real-world application.

