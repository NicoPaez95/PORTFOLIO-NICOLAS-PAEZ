// seed.js
const mongoose = require('mongoose');
const { Index, Education, Skill, Aboutme, Language, Projects } = require('./model');

mongoose.connect('mongodb://localhost:27017/PORTFOLIO', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('Conexión a la base de datos exitosa'))
  .catch((error) => console.log('Error al conectar a la base de datos', error));

// Estructura de traducciones reorganizada por secciones
const translations = {
  index: {
    intro: {
      welcome: {
        es: "Hola, bienvenido a mi web",
        en: "Hello, welcome to my website"
      },
      description: {
        es: {
          inicio: "Soy ",
          nombre: "Nico Páez",
          fin: ", un desarrollador de software"
        },
        en: {
          inicio: "I'm ",
          nombre: "Nico Páez",
          fin: ", a software developer"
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
      }
    }
  },

  skills: {
    title: { es: "Habilidades", en: "Skills" },
    description: {
      es: "Aquí están algunas de mis habilidades técnicas y herramientas con las que trabajo.",
      en: "Here are some of my technical skills and tools I work with."
    },
    categories: {
      frontend: [
        { html: "/img/skills/frontend/html.svg" },
        { css: "/img/skills/frontend/css.svg" },
        { react: "/img/skills/frontend/react.svg" },
        { tailwindcss: "/img/skills/frontend/tailwindcss.svg" }
      ],
      backend: [
        { nodejs: "/img/skills/backend/nodejs.svg" },
        { express: "/img/skills/backend/express.svg" },
        { postgress: "/img/skills/backend/postgress.svg" },
        { mongoDB: "/img/skills/backend/mongoDB.svg" }
      ],
      general: [
        { javascript: "/img/skills/generales/javascript.svg" },
        { "c++": "/img/skills/generales/c++.svg" },
        { csharp: "/img/skills/generales/csharp.svg" },
        { scrum: "/img/skills/generales/scrum.svg" },
        { unity: "/img/skills/generales/unity.svg" },
        { solid: "/img/skills/generales/solid.svg" },
        { cleancode: "/img/skills/generales/cleancode.svg" }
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
    storyContent: {
      es: "Full Stack Developer | Technical Solutions Architect...",
      en: "As a passionate self-taught developer..."
    }
  }
};

// Datos estructurados por colección
const databaseData = {
  languages: [
    { code: 'es', flag: '/img/flags/ES-F.svg' },
    { code: 'en', flag: '/img/flags/UK-F.svg' }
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

  skills: {
    DATA: {
      title: translations.skills.title,
      description: translations.skills.description
    },
    pictures: translations.skills.categories
  },

  about: {
    title: translations.about.title,
    description: translations.about.description,
    mihistoria: translations.about.storyTitle,
    mihistoriadesc: translations.about.storyContent
  },

  projects: {
    title: { es: "Proyectos", en: "Projects" },
    description: {
      es: "Estos son algunos de mis proyectos destacados...",
      en: "These are some of my featured projects..."
    },
    projects: [
      {
        title: { es: "Sistema de Gestión", en: "Management System" },
        description: {
          es: "Sistema integral de gestión empresarial",
          en: "Comprehensive business management system"
        },
        technologies: { es: ["React", "Node.js", "MongoDB"], en: ["React", "Node.js", "MongoDB"] },
        challenges: { es: ["Optimización de consultas en tiempo real"], en: ["Real-time query optimization"] },
        achievements: { es: ["Reducción del 40% en tiempo de carga"], en: ["40% reduction in load time"] },
        imageUrl: "/img/2500.jpg",
        videoUrl: "https://youtube.com/embed/xyz"
      },
      {
        title: { es: "App Móvil", en: "Mobile App" },
        description: {
          es: "Aplicación móvil con geolocalización",
          en: "Mobile app with geolocation features"
        },
        technologies: { es: ["React Native", "Firebase"], en: ["React Native", "Firebase"] },
        challenges: { es: ["Sincronización offline"], en: ["Offline synchronization"] },
        achievements: { es: ["Implementación de mapas en tiempo real"], en: ["Real-time map implementation"] },
        imageUrl: "/img/mobile-app.jpg",
        videoPreviewUrl: "/videos/proyecto2.mp4"
      }
    ]
  }
};

const seedDatabase = async () => {
  try {
    // Limpiar colecciones
    await Promise.all([
      Index.deleteMany(),
      Education.deleteMany(),
      Skill.deleteMany(),
      Aboutme.deleteMany(),
      Language.deleteMany(),
      Projects.deleteMany()
    ]);

    // Insertar datos
    await Promise.all([
      Index.create(databaseData.index),
      Education.create(databaseData.education),
      Skill.create(databaseData.skills),
      Aboutme.create(databaseData.about),
      Language.create(databaseData.languages),
      Projects.create(databaseData.projects)
    ]);

    console.log('✅ Todos los datos insertados correctamente');
  } catch (error) {
    console.error('❌ Error al insertar datos:', error);
  } finally {
    mongoose.connection.close();
  }
};

seedDatabase();