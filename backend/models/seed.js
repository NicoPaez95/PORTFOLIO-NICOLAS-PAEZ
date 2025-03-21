//seed.js
const mongoose = require('mongoose');
const { Index, Education,Skill,Aboutme} = require('./model');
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
      DESCRIPTION: {
        es: "Soy Nico Páez, un desarrollador de software",
        en: "I'm Nico Páez, a software developer"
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
    },
      institution: {
        ies: {
          name: {
            es: "Colegio Universitario IES 21",
            en: "Colegio Universitario IES 21"
          },
          degree: {
            es: "Tecnico Superior en Desarrollo de Simulaciones Virtuales y Videojuegos",
            en: "Advanced Technician in Virtual Simulations and Video Game Development"
          },
          year: {
            es: "Graduado: 2023",
            en: "Graduated: 2023"
          }
        },
        quark: {
          name: {
            es: "Quark",
            en: "Quark"
          },
          degree: {
            es: "Certificación en C++",
            en: "C++ Certification"
          },
          year: {
            es: "Obtenido: 2023",
            en: "Obtained: 2023"
          }
        },
        quark: {
          name: {
            es: "Quark",
            en: "Quark"
          },
          degree: {
            es: "Principios Solid",
            en: "Solid Principles"
          },
          year: {
            es: "Obtenido: 2023",
            en: "Obtained: 2023"
          }
        },
        utn: {
          name: {
            es: "Universidad Tecnologica Nacional",
            en: "National Technological University"
          },
          degree: {
            es: "Desarrollo Frontend con React",
            en: "React Frontend Development"
          },
          year: {
            es: "Obtenido: 2023",
            en: "Obtained: 2023"
          }
        },
        utn: {
          name: {
            es: "Universidad Tecnologica Nacional",
            en: "National Technological University"
          },
          degree: {
            es: "Desarrollo Backend con Node.js",
            en: " Node.js Backend Development"
          },
          year: {
            es: "Obtenido: 2023",
            en: "Obtained: 2023"
          }
        },
        quark: {
          name: {
            es: "Quark",
            en: "Quark"
          },
          degree: {
            es: "Matematicas",
            en: "Maths"
          },
          year: {
            es: "Obtenido: 2023",
            en: "Obtained: 2023"
          }
        },
        
        
        unity: {
          name: {
            es: "Unity",
            en: "Unity"
          },
          degree: {
            es: "Programador Junior",
            en: "Junior Programmer"
          },
          year: {
            es: "Obtenido: 2023",
            en: "Obtained: 2023"
          }
        }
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
      es: "Full Stack Developer | Technical Solutions Architect As a passionate self-taught developer, I bring a comprehensive vision for building innovative solutions across diverse platforms. My expertise spans native application development to enterprise-grade web systems, specializing in architecting solutions that harmonize functionality, user-centric design, and scalable infrastructure. With full-stack proficiency in both frontend and backend technologies, I focus on delivering business-aligned products through: Agile methodologies for iterative development Waterfall frameworks for structured workflows Adaptive hybrid approaches tailored to project needsA strong advocate for cross-functional collaboration, I thrive in team environments by: Encouraging data-driven feedback cycles Implementing CI/CD best practices Maintaining rigorous quality assurance standards My technical philosophy emphasizes: Clean, modular code architecture Comprehensive test-driven development (TDD) Detailed technical documentation Performance optimization strategies I believe sustainable success stems from merging technical precision with clear stakeholder communication to deliver solutions that consistently surpass business objectives.",
      en: "As a passionate self-taught developer, I bring a comprehensive vision for building innovative solutions across diverse platforms. My expertise spans native application development to enterprise-grade web systems, specializing in architecting solutions that harmonize functionality, user-centric design, and scalable infrastructure. With full-stack proficiency in both frontend and backend technologies, I focus on delivering business-aligned products through: Agile methodologies for iterative development Waterfall frameworks for structured workflows Adaptive hybrid approaches tailored to project needs A strong advocate for cross-functional collaboration, I thrive in team environments by: Encouraging data-driven feedback cycles  Implementing CI/CD best practices Maintaining rigorous quality assurance standards My technical philosophy emphasizes: Clean, modular code architecture Comprehensive test-driven development (TDD) Detailed technical documentation Performance optimization strategies I believe sustainable success stems from merging technical precision with clear stakeholder communication to deliver solutions that consistently surpass business objectives."
      
    }
  }

};

const indexejs = {
  INDEXJS: {
    INTRO: {
      WELCOME: {
        es: translations.INDEXEJS.INTRO.WELCOME.es,
        en: translations.INDEXEJS.INTRO.WELCOME.en,
      },
      DESCRIPTION: {
        es: translations.INDEXEJS.INTRO.DESCRIPTION.es,
        en: translations.INDEXEJS.INTRO.DESCRIPTION.en,
      },
    },
    NAV: {
      HOME: {
        es: translations.INDEXEJS.NAV.HOME.es,
        en: translations.INDEXEJS.NAV.HOME.en,
      },
      EDUCATION: {
        es: translations.INDEXEJS.NAV.EDUCATION.es,
        en: translations.INDEXEJS.NAV.EDUCATION.en,
      },
      PROYECTOS: {
        es: translations.INDEXEJS.NAV.PROYECTOS.es,
        en: translations.INDEXEJS.NAV.PROYECTOS.en,
      },
      HABILIDADES: {
        es: translations.INDEXEJS.NAV.HABILIDADES.es,
        en: translations.INDEXEJS.NAV.HABILIDADES.en,
      },
      SOBRE_MI: {
        es: translations.INDEXEJS.NAV.SOBRE_MI.es,
        en: translations.INDEXEJS.NAV.SOBRE_MI.en,
      },
      CONTACTO: {
        es: translations.INDEXEJS.NAV.CONTACTO.es,
        en: translations.INDEXEJS.NAV.CONTACTO.en,
      },
    },
  },
};

const education = {
  title: {
    es: translations.EDUCACION.title.es,
    en: translations.EDUCACION.title.en
  },
  description: {
    es: translations.EDUCACION.description.es,
    en: translations.EDUCACION.description.en
  },
  institution: new Map([
    ['ies', {
      name: {
        es: translations.EDUCACION.institution.ies.name.es,
        en: translations.EDUCACION.institution.ies.name.en
      },
      degree: {
        es: translations.EDUCACION.institution.ies.degree.es,
        en: translations.EDUCACION.institution.ies.degree.en
      },
      year: {
        es: translations.EDUCACION.institution.ies.year.es,
        en: translations.EDUCACION.institution.ies.year.en
      }
    }],
    ['quark', {
      name: {
        es: translations.EDUCACION.institution.quark.name.es,
        en: translations.EDUCACION.institution.quark.name.en
      },
      degree: {
        es: translations.EDUCACION.institution.quark.degree.es,
        en: translations.EDUCACION.institution.quark.degree.en
      },
      year: {
        es: translations.EDUCACION.institution.quark.year.es,
        en: translations.EDUCACION.institution.quark.year.en
      }
    }
  
  
  ],
  ['quark', {
    name: {
      es: translations.EDUCACION.institution.quark.name.es,
      en: translations.EDUCACION.institution.quark.name.en
    },
    degree: {
      es: translations.EDUCACION.institution.quark.degree.es,
      en: translations.EDUCACION.institution.quark.degree.en
    },
    year: {
      es: translations.EDUCACION.institution.quark.year.es,
      en: translations.EDUCACION.institution.quark.year.en
    }
  },

],
['utn', {
  name: {
    es: translations.EDUCACION.institution.utn.name.es,
    en: translations.EDUCACION.institution.utn.name.en
  },
  degree: {
    es: translations.EDUCACION.institution.utn.degree.es,
    en: translations.EDUCACION.institution.utn.degree.en
  },
  year: {
    es: translations.EDUCACION.institution.utn.year.es,
    en: translations.EDUCACION.institution.utn.year.en
  }
},

],
['utn', {
  name: {
    es: translations.EDUCACION.institution.utn.name.es,
    en: translations.EDUCACION.institution.utn.name.en
  },
  degree: {
    es: translations.EDUCACION.institution.utn.degree.es,
    en: translations.EDUCACION.institution.utn.degree.en
  },
  year: {
    es: translations.EDUCACION.institution.utn.year.es,
    en: translations.EDUCACION.institution.utn.year.en
  }
},

],
['unity', {
  name: {
    es: translations.EDUCACION.institution.unity.name.es,
    en: translations.EDUCACION.institution.unity.name.en
  },
  degree: {
    es: translations.EDUCACION.institution.unity.degree.es,
    en: translations.EDUCACION.institution.unity.degree.en
  },
  year: {
    es: translations.EDUCACION.institution.unity.year.es,
    en: translations.EDUCACION.institution.unity.year.en
  }
},

],

  ])
};



/*
const skillData = [

  {
    title: {
      es: 'HTML',
      en: 'HTML',
    },
    description: {
      es: 'Lenguaje de marcado de hipertexto',
      en: 'Hypertext Markup Language',
    },
  },
  {
    title: {
      es: 'CSS',
      en: 'CSS',
    },
    description: {
      es: 'Hojas de estilo en cascada',
      en: 'Cascading Style Sheets',
    },
  },
];
*/

// Aquí arreglé el problema con la sobrecarga de definición y organicé la estructura.
var skillData={"DATA":translations.SKILLS,
  "pictures":[
    {"frontend":[{"html": "./img/skills/frontend/html.svg"},{"css": "./img/skills/frontend/css.svg"},{"react": "./img/skills/frontend/react.svg"}, {"tailwindcss":"./img/skills/frontend/tailwindcss.svg"}]},
    {"backend":[ {"nodejs":  "./img/skills/backend/nodejs.svg"},{"express":  " ./img/skills/backend/express.svg"}, {"postgress": "./img/skills/backend/postgress.svg"}, {"mongoDB":  "./img/skills/backend/mongoDB.svg"}]},
    {"generales":[{"javascript": "./img/skills/generales/javascript.svg"},{"c++": "./img/skills/generales/c++.svg"},{"csharp": "./img/skills/generales/csharp.svg"}, {"scrum":"./img/skills/generales/scrum.svg",}, {"unity":"./img/skills/generales/unity.svg",}, {"solid":"./img/skills/generales/solid.svg"}, {"cleancode":"./img/skills/generales/cleancode.svg",}]},
    
  ]
};





const  aboutMe ={
  title: {
    es: translations.ABOUT_ME.title.es,
    en: translations.ABOUT_ME.title.en
  },
  description: {
    es: translations.ABOUT_ME.description.es,
    en: translations.ABOUT_ME.description.en
  },
  mihistoria: {
    es: translations.ABOUT_ME.mihistoria.es,
    en: translations.ABOUT_ME.mihistoria.en
  },
  mihistoriadesc: {
    es: translations.ABOUT_ME.mihistoriadesc.es,
    en: translations.ABOUT_ME.mihistoriadesc.en
  }
}



const seedDatabase = async () => {
  

  try {
    // Eliminar todos los documentos existentes
    await Index.deleteMany({});
    await Education.deleteMany({});
    await Skill.deleteMany({});
    await Aboutme.deleteMany({});
//aca iria el await borrar education

    // Insertar el nuevo documento
    await Index.create(indexejs);
    await Education.create(education);
    await Skill.create(skillData);
    await Aboutme.create(aboutMe);
//aca iria el await crear education
    console.log('Datos de indexejs insertados correctamente');
    console.log('Datos de educación insertados correctamente');
    console.log('Datos de skills insertados correctamente');
    console.log('Datos de aboutMe insertados correctamente');
  } catch (error) {
    console.error('Error al insertar los datos de indexejs:', error);
    console.error('Error al insertar los datos de educación:', error);
    console.error('Error al insertar los datos de aboutMe:', error);
  } finally {
    mongoose.connection.close();
  }



};




seedDatabase();