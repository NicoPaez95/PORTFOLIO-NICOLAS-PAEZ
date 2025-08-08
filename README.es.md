# 🌐 Sitio Web de Portafolio Personal — Proyecto Fullstack Bilingüe

Bienvenido a mi sitio web personal de portafolio: una aplicación web dinámica y bilingüe (Español-Inglés) donde presento mi formación, habilidades y proyectos en una interfaz limpia e interactiva.

Este portafolio no es solo una presentación: es una aplicación fullstack desarrollada con arquitectura MVC, que incluye funcionalidades como formulario de contacto, diseño responsive, conexión a base de datos e integración multimedia.

---

## 🚀 Funcionalidades

- ✅ Soporte bilingüe (cambio de idioma con ícono de bandera)
- ✅ Página de inicio con:
  - Enlace a mi perfil de GitHub
  - Descarga de CV o portafolio
  - Integración con YouTube para ver mis proyectos en video
- ✅ Sección de educación con títulos y certificaciones
- ✅ Sección de proyectos con enlaces y descripciones
- ✅ Sección de habilidades destacadas
- ✅ Sección “Sobre mí” con un resumen de mi historia personal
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

![Vista previa de inicio](./public/screenshoots/screenshotHome.png)
![Vista previa de Habilidades](./frontend/public/img/projects/portafolioskills.png)


> Colocá tus capturas en la carpeta `/public` y verificá que la ruta sea correcta.

---

## 📂 Estructura del proyecto


📂 PORTFOLIO-NICOLAS-PAEZ       # Carpeta raíz del proyecto
├── 📁 backend/                 # Lógica del servidor (MVC)
│   ├── 📁 config/              # Configuraciones generales (DB, nodemailer, etc.)
│   ├── 📁 controllers/         # Controladores con la lógica para cada ruta
│   ├── 📁 models/              # Modelos de Mongoose (MongoDB)
│   ├── 📁 routes/              # Definición de rutas (Express)
│   ├── 📁 scripts/             # Scripts auxiliares
│   └── 📄 app.js               # Archivo principal de la app Node.js (punto de entrada)
├── 📁 frontend/                # Código del cliente 
├── 📁 public/                  # Archivos estáticos: imágenes, estilos CSS y JS accesibles públicamente
├── 📁 views/                   # Vistas EJS que renderiza el servidor
│   └── 📁 partials/            # Componentes reutilizables como navbar, footer, etc.
├── 📄 README.md                # Documentación del proyecto
├── 📄 package.json             # Configuración de dependencias y scripts de npm




---

## 📬 Contacto

Podés comunicarte conmigo a través del formulario en el sitio, o también por:

- GitHub: [@tu-usuario](https://github.com/tu-usuario)
- Email: tunombre@ejemplo.com
- LinkedIn: [tu-perfil](https://linkedin.com/in/tuperfil)

---

## 📘 Disponible en inglés

> This site is also available in English. Just click the flag icon at the top right to switch the language.

También podés ver la versión en inglés del README aquí: [README.md](./README.md)

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT — podés usarlo o adaptarlo libremente.

---

## 🙌 Nota final

Este proyecto lo desarrollé no solo para presentarme, sino también para demostrar mi capacidad de trabajo en todo el stack: rutas, internacionalización, formularios, backend, frontend y diseño — todo en una sola aplicación real.



