//backend/models/seed.js
//Script that loads data into the database/Script que carga los datos en la base de datos
const mongoose = require('mongoose');
const { Index, Education, Skill, Aboutme, Language, Projects, Contact, Picture, Icons } = require('./model');
mongoose.connect('mongodb://localhost:27017/PORTFOLIO', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('Conexión a la base de datos exitosa'))
  .catch((error) => console.log('Error al conectar a la base de datos', error));

//Structure of translations/ Estructura de traducciones reorganizada por secciones
const translations = {
  index: {
    intro: {
      welcome: {
        es: "Hola, bienvenido a mi web",
        en: "Hello, welcome to my website"
      },
      info: {
        es: {
          inicio: "Soy ",
          nombre: "Nico Páez",
          fin: ", un desarrollador de software",
          profesion: "Desarrollador de Software",
          description: "Desarrollador Fullstack, especializado en crear aplicaciones intuitivas, rápidas y optimizadas que consumen menos recursos, ofreciendo soluciones eficientes y de alto impacto para tus necesidades."
        },
        en: {
          inicio: "Soy ",
          nombre: "Nico Páez",
          fin: ", a software developer",
          profesion: "Software Developer",
          description: "Full Stack Developer, specialized in building intuitive, fast, and optimized applications that minimize resource usage, delivering efficient and high-impact solutions for your needs."
        }
      }
    },
    nav: {
      home: { es: "Inicio", en: "Home" },
      education: { es: "Educación", en: "Education" },
      projects: { es: "Proyectos", en: "Projects" },
      skills: { es: "Habilidades", en: "Skills" },
      about: { es: "Sobre mí", en: "About me" },
      contact: { es: "Contacto", en: "Contact" }
    }
  },

  education: {
    title: {
      es: "Mi Educación y Certificaciones",
      en: "My Education and Certifications"
    },
    description: {
      es: "Estos son los hitos educativos que me han permitido adquirir los conocimientos técnicos que poseo actualmente.",
      en: "These are the educational milestones that have allowed me to acquire the technical knowledge I currently possess."
    },
    institutions: {
      ies: {
        name: { es: "Colegio Universitario IES 21", en: "Colegio Universitario IES 21" },
        degree: {
          es: "Tecnico Superior en Desarrollo de Simulaciones Virtuales y Videojuegos",
          en: "Advanced Technician in Virtual Simulations and Video Game Development"
        },
        year: { es: "Graduado: 2023", en: "Graduated: 2023" }
      },
      quark_cpp: {
        name: { es: "Quark", en: "Quark" },
        degree: { es: "Certificación en C++", en: "C++ Certification" },
        year: { es: "Obtenido: 2023", en: "Obtained: 2023" }
      },
      quark_solid: {
        name: { es: "Quark", en: "Quark" },
        degree: { es: "Principios Solid", en: "Solid Principles" },
        year: { es: "Obtenido: 2023", en: "Obtained: 2023" }
      },
      utn_frontend: {
        name: { es: "UTN", en: "National Technological University" },
        degree: { es: "Desarrollo Frontend con React", en: "React Frontend Development" },
        year: { es: "Obtenido: 2023", en: "Obtained: 2023" }
      },
      utn_backend: {
        name: { es: "UTN", en: "National Technological University" },
        degree: { es: "Desarrollo Backend con Node.js", en: "Node.js Backend Development" },
        year: { es: "Obtenido: 2023", en: "Obtained: 2023" }
      },
      unity: {
        name: { es: "Unity", en: "Unity" },
        degree: { es: "Programador Junior", en: "Junior Programmer" },
        year: { es: "Obtenido: 2023", en: "Obtained: 2023" }
      },
      mern: {
        name: { es: "Udemy / Academind", en: "Udemy / Academind" },
        degree: {
          es: "Desarrollo Fullstack MERN (React, Node.js, Express y MongoDB)",
          en: "React, NodeJS, Express & MongoDB - The MERN Fullstack Guide"
        },
        year: { es: "Obtenido: 2025", en: "Obtained: 2025" }
      }
    }
  },
  projects: {},

  skills: {
    title: { es: "Habilidades", en: "Skills" },
    description: {
      es: "Aquí están algunas de mis habilidades técnicas y herramientas con las que trabajo.",
      en: "Here are some of my technical skills and tools I work with."
    },
    GeneralTitle: { es: "Habilidades Generales", en: "General Skills" },
    categories: {
      frontend: [
        { html: "/img/skills/frontend/html.svg" },
        { css: "/img/skills/frontend/css.svg" },
        { react: "/img/skills/frontend/react.svg" },
        { tailwindcss: "/img/skills/frontend/tailwindcss.svg" },
        { nextjs: "/img/skills/frontend/nextjs.svg" },
        { ejs: "/img/skills/frontend/ejs.svg" },

      ],
      backend: [
        { nodejs: "/img/skills/backend/nodejs.svg" },
        { express: "/img/skills/backend/express.svg" },
        { postgress: "/img/skills/backend/postgress.svg" },
        { mongoDB: "/img/skills/backend/mongoDB.svg" }
      ],
      general: [
        { javascript: "/img/skills/generales/javascript.svg" },
        { cplus: "/img/skills/generales/c++.svg" },
        { csharp: "/img/skills/generales/csharp.svg" },
        { scrum: "/img/skills/generales/scrum.svg" },
        { unity: "/img/skills/generales/unity.svg" },
        { solid: "/img/skills/generales/solid.svg" },
        { cleancode: "/img/skills/generales/cleancode.svg" },
        { libreoffice: "/img/skills/generales/libreoffice.svg" },
        { docker: "/img/skills/generales/docker.svg" },
        { firebase: "/img/skills/generales/firebase.svg" },
        { qr: "/img/skills/generales/qr.svg" },
        { weather: "/img/skills/generales/weather.svg" },
        { maps: "/img/skills/generales/maps.svg" }

      ]
    }
  },

  about: {
    title: { es: "Sobre mí", en: "About Me" },
    description: {
      es: "Soy un apasionado desarrollador con un enfoque en crear soluciones innovadoras...",
      en: "I am a passionate developer focused on creating innovative solutions..."
    },
    storyTitle: { es: "Mi Historia", en: "My Story" },

    // Cambiamos el string gigante por una estructura limpia
    storySections: {
      intro: {
        es: "Como desarrollador independiente, he creado aplicaciones modernas donde la funcionalidad intuitiva y la eficiencia técnica son pilares fundamentales.",
        en: "As a freelance developer, I've built modern applications where intuitive functionality and technical efficiency are foundational pillars."
      },
      pillars: [
        { es: "Arquitecturas robustas: Sistemas organizados que priorizan mantenibilidad y rendimiento.", en: "Robust Architectures: Organized systems prioritizing maintainability and performance." },
        { es: "Experiencias de usuario fluidas: Equilibrio entre usabilidad y lógica técnica sólida.", en: "Seamless User Experiences: Balance between usability and solid technical logic." },
        { es: "Metodologías ágiles: Iteraciones rápidas basadas en feedback realista.", en: "Agile Methodologies: Rapid iterations driven by actionable feedback." }
      ],
      highlights: [
        { es: "Comunicación técnica efectiva en inglés y español.", en: "Effective technical communication in English and Spanish." },
        { es: "Capacidad para traducir requerimientos complejos en soluciones modularizadas.", en: "Translating complex requirements into modularized, well-documented solutions." },
        { es: "Enfoque colaborativo con diseñadores y stakeholders.", en: "Collaborative workflows with designers and stakeholders." }
      ]
    },

    PresentationTitle: { es: "¿Quién soy?", en: "Who I Am" },
    PresentationDescription: {
      es: "Descubre más sobre mí en este video, donde comparto mi pasión por el desarrollo y la tecnología.",
      en: "Learn more about me in this video, where I share my passion for development and technology."
    },
    OtherInfo: {
      es: "Haz clic en el video para ver mi presentación.",
      en: "Click the video to watch my presentation."
    }
  },
  contact: {
    title: {
      es: "¿Interesado en mi trabajo?",
      en: "Interested in working together?" // o "Interested in my work?"
    },
    description: {
      es: "Escríbeme con tu idea o consulta y nos pondremos en contacto a la brevedad.",
      en: "Send me a message with your idea or project, and I'll get back to you shortly."
    },
    fields: {
      name: { es: "Nombre", en: "Name" },
      email: { es: "Correo", en: "Email" },
      message: { es: "Mensaje", en: "Message" },
      submit: { es: "Enviar Mensaje", en: "Send Message" }

    },
    thankyou: {
      title: { es: "¡MENSAJE ENVIADO CON ÉXITO!", en: "MESSAGE SENT SUCCESSFULLY!" },
      description: { es: "Gracias por tu mensaje, te responderé a la brevedad.", en: "Thank you for your message, I will respond as soon as possible." },
      back: { es: "Volver al Inicio", en: "Back to Home" }
    }


  }
};
// Data structured by collection/Datos estructurados por colección
const databaseData = {
  languages: [
    { code: 'es', flag: '/img/flags/ES-F.svg' },
    { code: 'en', flag: '/img/flags/UK-F.svg' }
  ],
  picture: { imageUrl: '/img/nico/nico.jpg' },
  icons: [
    { name: "btnlefticon", path: "/img/icons/btnleft.svg" },
    { name: "githubicon", path: "/img/icons/github.svg" },
    { name: "linkedinicon", path: "/img/icons/linkedin.svg" },
    { name: "downloadicon", path: "/img/icons/download.svg" },
    { name: "youtubeicon", path: "/img/icons/youtube.svg" },
    { name: "barhamb", path: "/img/icons/barhamb.svg" }
  ],

  index: {
    INDEXJS: {
      INTRO: translations.index.intro,
      NAV: translations.index.nav
    }
  },

  education: {
    title: translations.education.title,
    description: translations.education.description,
    institution: translations.education.institutions
  },
  projects: {
    title: { es: "Proyectos", en: "Projects" },
    description: {
      es: "Estos son algunos de mis proyectos destacados...",
      en: "These are some of my featured projects..."
    },
    labels: {
      description: { es: "Descripción", en: "Description" },
      challenges: { es: "Desafíos", en: "Challenges" },
      achievements: { es: "Logros", en: "Achievements" }
    },
    projects: [
      {
        title: {
          es: "Plataforma de Eventos",
          en: "Event Platform"
        },
        description: {
          es: "Web para venta de entradas y gestión de eventos en tiempo real con panel de administración.",
          en: "Web platform for ticket sales and real-time event management with an admin dashboard."
        },
        technologies: {
          es: ["React.js", "Tailwind", "Node.js", "Express", "MongoDB", "QR Code", "Weather"],
          en: ["React.js", "Tailwind", "Node.js", "Express", "MongoDB", "QR Code", "Weather"]
        },
        challenges: {
          es: [
            "Integrar servicios de mapas y APIs externas para ofrecer información meteorológica precisa del evento en tiempo real.",
            "Desarrollar un sistema eficiente de generación de códigos QR dinámicos para la validación y gestión de tickets individuales por usuario."
          ],
          en: [
            "Integrating maps and external APIs to deliver accurate, real-time weather forecasts based on event location.",
            "Developing an efficient dynamic QR code generation system for individual ticket validation and user management."
          ]
        },
        achievements: {
          es: [
            "Experiencia de usuario fluida e intuitiva con búsqueda interactiva, autocompletado y guardado de eventos favoritos en la cuenta del usuario.",
            "Arquitectura MERN robusta con manejo eficiente del estado global y autenticación segura."
          ],
          en: [
            "Smooth and intuitive user experience featuring interactive search, autocomplete, and saving favorite events to user profiles.",
            "Robust MERN architecture with efficient global state management and secure authentication."
          ]
        },
        imageUrl: "/img/projects/eventsapp.png",
        imageSwiperUrl: "/img/projects/eventsapp.png",
        demourl: "https://eventsapp.josenicolaspaez.com/",
        repourl: "https://github.com/NicoPaez95/EVENTS-APP"
      },
      {
        title: {
          es: "E-commerce Masculino",
          en: "Men's E-commerce"
        },
        description: {
          es: "Tienda de ropa masculina con filtros, carrito de compras y pasarela de pago integrada.",
          en: "Men's clothing store with product filters, shopping cart, and integrated checkout."
        },
        technologies: {
          es: ["Next.js", "Tailwind", "Node.js"],
          en: ["Next.js", "Tailwind", "Node.js"]
        },
        challenges: {
          es: ["Implementar arquitectura hexagonal, separando la lógica de negocio de la interfaz de usuario."],
          en: ["Implementing hexagonal architecture to decouple business logic from the user interface."]
        },
        achievements: {
          es: ["Diseño intuitivo y eficaz, fácil de navegar y sin dependencia de tecnologías específicas."],
          en: ["Intuitive and effective design, easy to navigate, and not dependent on specific technologies."]
        },
        imageUrl: "/img/projects/categoriatienda.png",
        imageSwiperUrl: "/img/projects/eccomerceprincipal.png",
        demourl: "https://ecommerceapp.josenicolaspaez.com/shop",
        repourl: "https://github.com/NicoPaez95/eccomerceapp"

      },
      {
        title: {
          es: "Conversor Web de Documentos",
          en: "Web Document Converter"
        },
        description: {
          es: "Aplicación para convertir documentos Word, PDF y PNG directamente desde el navegador.",
          en: "App to convert Word, PDF, and PNG documents directly from the browser."
        },
        technologies: {
          es: ["HTML", "CSS", "JavaScript", "Node.js", "LibreOffice", "Docker"],
          en: ["HTML", "CSS", "JavaScript", "Node.js", "LibreOffice", "Docker"]
        },
        challenges: {
          es: ["Desplegar el contenedor Docker en una VPS sin utilizar librerías externas."],
          en: ["Deploying the Docker container on a VPS without using external libraries."]
        },
        achievements: {
          es: ["Conversión de documentos sin dependencias externas, garantizando mayor control del entorno."],
          en: ["Document conversion without external dependencies, ensuring greater control over the environment."]
        },
        imageUrl: "/img/projects/paginainicioconvertidor.png",
        imageSwiperUrl: "/img/projects/paginainicioconvertidor.png",
        demourl: "https://pdfconverter.josenicolaspaez.com/",
        repourl: "https://github.com/NicoPaez95/pdf-converter",
      },
      {
        title: {
          es: "Portafolio Web Personal",
          en: "Personal Web Portfolio"
        },
        description: {
          es: "Sitio web personal para mostrar mis proyectos, experiencia y habilidades.",
          en: "Personal website to showcase my projects, experience, and skills."
        },
        technologies: {
          es: ["HTML", "EJS", "CSS", "Node.js", "MongoDB"],
          en: ["HTML", "EJS", "CSS", "Node.js", "MongoDB"]
        },
        challenges: {
          es: ["Desarrollar la página desde cero aplicando arquitectura MVC y motor de plantillas."],
          en: ["Building the website from scratch using MVC architecture and template engine."]
        },
        achievements: {
          es: ["Código modular, escalable y fácil de mantener a largo plazo."],
          en: ["Modular, scalable, and long-term maintainable code."]
        },
        imageUrl: "/img/projects/portafolioskills.png",
        imageSwiperUrl: "/img/projects/portafolioinicio.png",
        demourl: "https://portafolio.josenicolaspaez.com/",
        repourl: "https://github.com/NicoPaez95/PORTFOLIO-NICOLAS-PAEZ"
      },
      {
        title: {
          es: "Videojuego Educativo\nSerio",
          en: "Serious Educational Game"
        },
        description: {
          es: "Videojuego educativo interactivo enfocado en la concientización ambiental para niños y adolescentes.",
          en: "Interactive educational video game focused on environmental awareness for children and teens."
        },
        technologies: {
          es: ["C#", "Unity", "Firebase"],
          en: ["C#", "Unity", "Firebase"]
        },
        challenges: {
          es: ["Usar la interactividad como herramienta de aprendizaje eficaz para jóvenes."],
          en: ["Using interactivity as an effective learning tool for young people."]
        },
        achievements: {
          es: ["Promover la conciencia ambiental de forma atractiva, más allá de métodos tradicionales."],
          en: ["Promoting environmental awareness in an engaging way, beyond traditional methods."]
        },
        imageUrl: "/img/projects/gameplay.png",
        imageSwiperUrl: "/img/projects/recicladitos.png",
        demourl: "https://www.youtube.com/watch?v=NjP3wia-h0k",
        repourl: "https://github.com/NicoPaez95/Recicladitosv1"
      }
    ]
  }
  ,
  skills: {
    DATA: {
      title: translations.skills.title,
      description: translations.skills.description,
      GeneralTitle: translations.skills.GeneralTitle,
    },
    pictures: translations.skills.categories
  },

  about: {
    title: translations.about.title,
    description: translations.about.description,
    mihistoria: translations.about.storyTitle,
    storySections: translations.about.storySections,
    PresentationTitle: translations.about.PresentationTitle,
    PresentationDescription: translations.about.PresentationDescription,
    OtherInfo: translations.about.OtherInfo,
  },

  contact: {
    title: translations.contact.title,
    description: translations.contact.description,
    fields: translations.contact.fields,
    thankyou: translations.contact.thankyou
  },


};
//Function to insert data/ Función para insertar datos
const seedDatabase = async () => {
  try {
    // Clean colections/Limpiar colecciones
    await Promise.all([
      Index.deleteMany(),
      Education.deleteMany(),
      Projects.deleteMany(),
      Skill.deleteMany(),
      Aboutme.deleteMany(),
      Contact.deleteMany(),
      Language.deleteMany(),
      Picture.deleteMany(),
      Icons.deleteMany(),


    ]);

    //Data to Insert/ Insertar datos
    await Promise.all([
      Index.create(databaseData.index),
      Education.create(databaseData.education),
      Projects.create(databaseData.projects),
      Skill.create(databaseData.skills),
      Aboutme.create(databaseData.about),
      Contact.create(databaseData.contact),
      Language.create(databaseData.languages),
      Picture.create(databaseData.picture),
      Icons.insertMany(databaseData.icons),

    ]);

    console.log('✅ Todos los datos insertados correctamente');
  } catch (error) {
    console.error('❌ Error al insertar datos:', error);
  } finally {
    mongoose.connection.close();
  }
};
//Run seed
seedDatabase();