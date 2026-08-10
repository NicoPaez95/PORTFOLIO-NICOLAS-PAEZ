# 🌐 Sitio Web de Portafolio Personal — Proyecto Fullstack Bilingüe

Bienvenido a mi sitio web personal de portafolio: una aplicación web dinámica y bilingüe (Español-Inglés) donde presento mi formación, habilidades y proyectos en una interfaz limpia e interactiva.

Este portafolio no es solo una presentación: es una aplicación fullstack desarrollada con arquitectura MVC, que incluye funcionalidades como formulario de contacto, diseño responsive, conexión a base de datos e integración multimedia.

---

## 🚀 Funcionalidades

- ✅ Soporte bilingüe (cambio de idioma con ícono de bandera)
- ✅ Página de inicio con:
  - Enlace a mi perfil de GitHub
  - Descarga de CV o portafolio
- ✅ Sección de educación con títulos y certificaciones
- ✅ Sección de proyectos con enlaces, descripciones e integración de videos demostrativos (YouTube)
- ✅ Sección de habilidades destacadas
- ✅ Sección “Sobre mí” con un resumen de mi historia personal y video de presentación
- ✅ Formulario de contacto funcional (con envío de mails mediante Nodemailer)
- ✅ Carruseles animados con Swiper.js
- ✅ Diseño completamente adaptable con TailwindCSS

---

## 🛠️ Tecnologías utilizadas

**Frontend:**

- HTML
- CSS
- JavaScript
- EJS (plantillas)
- TailwindCSS
- Swiper.js

**Backend:**

- Node.js
- Express.js
- Arquitectura Modelo-Vista-Controlador (MVC)

**Base de datos:**

- MongoDB
- Mongoose (ORM)

**Otras librerías:**

- Nodemailer (envío de correos desde el formulario de contacto)
- i18n (soporte multilenguaje)

---

## 📸 Vista previa

![Vista previa de inicio](./frontend/public/screenshoots/screenshotHome.png)
![Vista previa de Habilidades](./frontend/public/img/projects/portafolioskills.png)

---

## 📂 Estructura del proyecto

```text
PORTFOLIO-NICOLAS-PAEZ/
├── backend/                  # Lógica del servidor (Arquitectura MVC)
│   ├── config/              # Configuración de base de datos (bd.js)
│   ├── controllers/         # Controladores para cada vista/sección
│   ├── models/              # Modelos de datos y scripts de seed
│   ├── routes/              # Definición de rutas Express
│   └── app.js               # Servidor principal y punto de entrada
├── frontend/                # Assets del cliente y vistas EJS
│   ├── public/              # Archivos estáticos
│   │   ├── css/             # Estilos Tailwind / CSS compilado
│   │   ├── docs/            # Archivos descargables (CVs)
│   │   ├── img/             # Imágenes, iconos y capturas
│   │   ├── js/              # Scripts JS del cliente y módulos (Swiper)
│   │   └── screenshoots/    # Capturas de pantalla para documentación
│   └── views/               # Plantillas EJS
│       ├── errors/          # Páginas de error (404, 500, etc.)
│       ├── layouts/         # Layout principal contenedor
│       ├── pages/           # Vistas principales (aboutMe, projects, etc.)
│       └── partials/        # Componentes reutilizables (nav, header, etc.)
├── .env                     # Variables de entorno (no subidas)
├── package.json             # Dependencias del proyecto y scripts
├── README.md                # Documentación en inglés
└── README.es.md             # Documentación en español
```

## 📬 Contacto

Podés comunicarte conmigo a través del formulario en el sitio, o también por:

- GitHub: [MI PERFIL DE GITHUB](https://github.com/NicoPaez95)
- Email: nicopaezdev@josenicolaspaez.com
- LinkedIn: [MI PERFIL DE LINKEDIN](https://www.linkedin.com/in/nicolas-paez-a4b954207/)

---

## 📘 Disponible en inglés

> This site is also available in English. Just click the flag icon at the top right to switch the language.

También podés ver la versión en inglés del README aquí: [README.md](README.md)

---

## 🙌 Nota final

Este proyecto lo desarrollé no solo para presentarme, sino también para demostrar mi capacidad de trabajo en todo el stack: rutas, internacionalización, formularios, backend, frontend y diseño — todo en una sola aplicación real.

---
