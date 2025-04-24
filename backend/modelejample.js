// Agregar el schema de Projects correctamente
const projectsSchema = new mongoose.Schema({
    projects: [{
      title: {
        es: { type: String, required: true },
        en: { type: String, required: true }
      },
      description: {
        es: { type: String, required: true },
        en: { type: String, required: true }
      },
      videoUrl: String,
      technologies: {
        es: [String],
        en: [String]
      },
      challenges: {
        es: [String],
        en: [String]
      },
      achievements: {
        es: [String],
        en: [String]
      },
      features: {
        es: [String],
        en: [String]
      },
      imageUrl: String,
      videoPreviewUrl: String
    }]
  }, { timestamps: true });
  
  // Asegurar que el modelo Projects está exportado
  const Projects = mongoose.model('PROJECTS', projectsSchema);


  //seed.js

  // Agregar datos de proyectos
const projectsData = {
    projects: [
      {
        title: {
          es: "Sistema de Gestión",
          en: "Management System"
        },
        description: {
          es: "Sistema integral de gestión empresarial",
          en: "Comprehensive business management system"
        },
        technologies: {
          es: ["React", "Node.js", "MongoDB"],
          en: ["React", "Node.js", "MongoDB"]
        },
        challenges: {
          es: ["Optimización de consultas en tiempo real"],
          en: ["Real-time query optimization"]
        },
        achievements: {
          es: ["Reducción del 40% en tiempo de carga"],
          en: ["40% reduction in load time"]
        },
        imageUrl: "/img/2500.jpg",
        videoUrl: "https://youtube.com/embed/xyz"
      },
      {
        title: {
          es: "App Móvil",
          en: "Mobile App"
        },
        description: {
          es: "Aplicación móvil con geolocalización",
          en: "Mobile app with geolocation features"
        },
        technologies: {
          es: ["React Native", "Firebase"],
          en: ["React Native", "Firebase"]
        },
        challenges: {
          es: ["Sincronización offline"],
          en: ["Offline synchronization"]
        },
        achievements: {
          es: ["Implementación de mapas en tiempo real"],
          en: ["Real-time map implementation"]
        },
        imageUrl: "/img/mobile-app.jpg",
        videoPreviewUrl: "/videos/proyecto2.mp4"
      }
    ]
  };
  
  // Modificar la función seedDatabase
  const seedDatabase = async () => {
    try {
      await Promise.all([
        Index.deleteMany(),
        Education.deleteMany(),
        Skill.deleteMany(),
        Aboutme.deleteMany(),
        Language.deleteMany(),
        Projects.deleteMany() // Limpiar proyectos
      ]);
  
      await Promise.all([
        Index.create(indexejs),
        Education.create(education),
        Skill.create(skillData),
        Aboutme.create(aboutMe),
        Language.create(languageData),
        Projects.create(projectsData) // Insertar proyectos
      ]);
      
      console.log('✅ Todos los datos insertados correctamente');
    } catch (error) {
      console.error('❌ Error al insertar datos:', error);
    } finally {
      mongoose.connection.close();
    }
  };





//Semilla antigua: Este es el Script de seed.js antes de actualizarse
const mongoose = require('mongoose');
const { Index, Education, Skill, Aboutme, Language } = require('./model');

mongoose.connect('mongodb://localhost:27017/PORTFOLIO', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('Conexión a la base de datos exitosa'))
  .catch((error) => console.log('Error al conectar a la base de datos', error));

const translations = {
  INDEXEJS: {
    INTRO: {
      WELCOME: {
        es: "Hola,bienvenido a mi web",
        en: "Hello,welcome to my website"
      },
      // archivo data.js
      DESCRIPTION : {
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
    NAV: {
      HOME: {
        es: "Inicio",
        en: "Home"
      },
      EDUCATION: {
        es: "Educación",
        en: "Education"
      },
      PROYECTOS: {
        es: "Proyectos",
        en: "Projects"
      },
      HABILIDADES: {
        es: "Habilidades",
        en: "Skills"
      },
      SOBRE_MI: {
        es: "Sobre mí",
        en: "About me"
      },
      CONTACTO: {
        es: "Contacto",
        en: "Contact"
      }
    }
  },
  EDUCACION: {
    title: {
      es: "Mi Educación y Certificaciones",
      en: "My Education and Certifications"
    },
    description: {
      es: "Estos son los hitos educativos que me han permitido adquirir los conocimientos técnicos que poseo actualmente.",
      en: "These are the educational milestones that have allowed me to acquire the technical knowledge I currently possess."
    }
  },
  SKILLS: {
    title: {
      es: "Habilidades",
      en: "Skills"
    },
    description: {
      es: "Aquí están algunas de mis habilidades técnicas y herramientas con las que trabajo.",
      en: "Here are some of my technical skills and tools I work with."
    }
  },
  ABOUT_ME: {
    title: {
      es: "Sobre mí",
      en: "About Me"
    },
    description: {
      es: "Soy un apasionado desarrollador con un enfoque en crear soluciones innovadoras...",
      en: "I am a passionate developer focused on creating innovative solutions..."
    },
    mihistoria: {
      es: "Mi Historia",
      en: "My Story"
    },
    mihistoriadesc: {
      es: "Full Stack Developer | Technical Solutions Architect...",
      en: "As a passionate self-taught developer..."
    }
  }
};
// Datos para Idiomas (estructura corregida)
const languageData = [
  {
    code: 'es',
    flag: '/img/flags/ES-F.svg'
  },
  {
    code: 'en',
    flag: '/img/flags/UK-F.svg'
  }
];
// Datos para Index
const indexejs = {
  INDEXJS: {
    INTRO: {
      WELCOME: translations.INDEXEJS.INTRO.WELCOME,
      DESCRIPTION: translations.INDEXEJS.INTRO.DESCRIPTION
    },
    NAV: translations.INDEXEJS.NAV
  }
};

// Datos para Educación (corregido sin claves duplicadas)
const education = {
  title: translations.EDUCACION.title,
  description: translations.EDUCACION.description,
  institution: {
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
};



// Datos para Skills
const skillData = {
  DATA: translations.SKILLS,
  pictures: {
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
    generales: [
      { javascript: "/img/skills/generales/javascript.svg" },
      { "c++": "/img/skills/generales/c++.svg" },
      { csharp: "/img/skills/generales/csharp.svg" },
      { scrum: "/img/skills/generales/scrum.svg" },
      { unity: "/img/skills/generales/unity.svg" },
      { solid: "/img/skills/generales/solid.svg" },
      { cleancode: "/img/skills/generales/cleancode.svg" }
    ]
  }
};

// Agregar datos de proyectos
const projectsData = {
  projects: [
    {
      title: {
        es: "Sistema de Gestión",
        en: "Management System"
      },
      description: {
        es: "Sistema integral de gestión empresarial",
        en: "Comprehensive business management system"
      },
      technologies: {
        es: ["React", "Node.js", "MongoDB"],
        en: ["React", "Node.js", "MongoDB"]
      },
      challenges: {
        es: ["Optimización de consultas en tiempo real"],
        en: ["Real-time query optimization"]
      },
      achievements: {
        es: ["Reducción del 40% en tiempo de carga"],
        en: ["40% reduction in load time"]
      },
      imageUrl: "/img/2500.jpg",
      videoUrl: "https://youtube.com/embed/xyz"
    },
    {
      title: {
        es: "App Móvil",
        en: "Mobile App"
      },
      description: {
        es: "Aplicación móvil con geolocalización",
        en: "Mobile app with geolocation features"
      },
      technologies: {
        es: ["React Native", "Firebase"],
        en: ["React Native", "Firebase"]
      },
      challenges: {
        es: ["Sincronización offline"],
        en: ["Offline synchronization"]
      },
      achievements: {
        es: ["Implementación de mapas en tiempo real"],
        en: ["Real-time map implementation"]
      },
      imageUrl: "/img/mobile-app.jpg",
      videoPreviewUrl: "/videos/proyecto2.mp4"
    }
  ]
};

// Datos para About Me
const aboutMe = {
  title: translations.ABOUT_ME.title,
  description: translations.ABOUT_ME.description,
  mihistoria: translations.ABOUT_ME.mihistoria,
  mihistoriadesc: translations.ABOUT_ME.mihistoriadesc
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
      Index.create(indexejs),
      Education.create(education),
      Skill.create(skillData),
      Aboutme.create(aboutMe),
      Language.create(languageData),
      Projects.create(projects)
    ]);

    console.log('✅ Todos los datos insertados correctamente');
  } catch (error) {
    console.error('❌ Error al insertar datos:', error);
  } finally {
    mongoose.connection.close();
  }
};

seedDatabase();
//Modelo antiguo: Este es el modelo antiguo model.js antes de actualizarse---el código está en  modeljample.js

//model.js
const mongoose = require("mongoose");

const indexjs =new mongoose.Schema({
    INDEXJS:{

      INTRO:{
        WELCOME:{
          es: { type: String, required: true },
          en: { type: String, required: true }
        },
        DESCRIPTION:{   
          es: {
          inicio: { type: String, required: true },
          nombre: { type: String, required: true },
          fin: { type: String, required: true }
        },
        en: {
          inicio: { type: String, required: true },
          nombre: { type: String, required: true },
          fin: { type: String, required: true } 
        }
          
          
        }
      },
  
      NAV:{
  
        HOME: {
          es:{ type: String, required: true },
          en: { type: String, required: true }
        },
        EDUCATION: {
          es:{ type: String, required: true },
          en: { type: String, required: true }
        },
        PROYECTOS: {
          es: { type: String, required: true },
          en: { type: String, required: true }
        },
        HABILIDADES: {
          es: { type: String, required: true },
          en: { type: String, required: true }
        },
        SOBRE_MI: {
          es: { type: String, required: true },
          en: { type: String, required: true },
        },
        CONTACTO: {
          es: { type: String, required: true },
          en: { type: String, required: true }
        }
      }




    }

})

///aqui el cambio de idioma
// model.js
const languageSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true }, // ej: 'es', 'en'
  flag: { type: String, required: true } // ruta de la imagen
});

const educationSchema = new mongoose.Schema({
  title: {
    es: { type: String, required: true },
    en: { type: String, required: true }
  },
  description: {
    es: { type: String, required: true },
    en: { type: String, required: true }
  },
  institution: {
    type: Map,
    of: new mongoose.Schema({
      name: {
        es: { type: String, required: true },
        en: { type: String, required: true }
      },
      degree: {
        es: { type: String, required: true },
        en: { type: String, required: true }
      },
      year: {
        es: { type: String, required: true },
        en: { type: String, required: true }
      }
    }),
    required: true
  }
});

//projectsSchema//


const projectsSchema = new mongoose.Schema({
    projects: [{
      title: {
        es: { type: String, required: true },
        en: { type: String, required: true }
      },
      description: {
        es: { type: String, required: true },
        en: { type: String, required: true }
      },
      videoUrl: String,
      technologies: {
        es: [String],
        en: [String]
      },
      challenges: {
        es: [String],
        en: [String]
      },
      achievements: {
        es: [String],
        en: [String]
      },
      features: {
        es: [String],
        en: [String]
      },
      imageUrl: String,
      videoPreviewUrl: String
    }]
  }, { timestamps: true });




// models/Skill.js

// Crear el esquema para la imagen

const skillSchema = new mongoose.Schema({
  DATA: { type: Object, required: true },
  pictures: {
    frontend: [{
      type: Map,
      of: String
    }],
    backend: [{
      type: Map,
      of: String
    }],
    generales: [{
      type: Map,
      of: String
    }]
  }
});




const aboutMe=new mongoose.Schema(
  {
    title: {
      es:  { type: String, required: true },
      en:  { type: String, required: true }
    },
    description: {
      es:  { type: String, required: true },
      en: { type: String, required: true }
    },
    mihistoria: {
      es: { type: String, required: true },
      en: { type: String, required: true }
    },
    mihistoriadesc: {
      es:  { type: String, required: true },
      en:  { type: String, required: true }
    }
  }
);

const Index=mongoose.model("INDEX",indexjs);
const Education = mongoose.model("EDUCATION", educationSchema);
const Aboutme =mongoose.model("ABOUTME",aboutMe);
const Skill = mongoose.model('SKILL', skillSchema);
const Projects = mongoose.model('PROJECTS', projectsSchema);
const Language = mongoose.model('LANGUAGE', languageSchema);

module.exports = {
  Index,
  Education,
  Skill,
  Aboutme,
  Projects,
  Language

};