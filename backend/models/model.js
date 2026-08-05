
//backend/models/model.js
//Script to create the database model/Script para crear el modelo de la base de datos
const mongoose = require("mongoose");
//Index Schema/ Esquema para Index
const indexSchema = new mongoose.Schema({
  INDEXJS: {
    INTRO: {
      welcome: {
        es: { type: String, required: true },
        en: { type: String, required: true }
      },
      info: {
        es: {
          inicio: { type: String, required: true },
          nombre: { type: String, required: true },
          fin: { type: String, required: true },
          profesion: { type: String, required: true },
          description: { type: String, required: true }
        },
        en: {
          inicio: { type: String, required: true },
          nombre: { type: String, required: true },
          fin: { type: String, required: true },
          description: { type: String, required: true }
        }
      }
    },
    NAV: {
      home: {
        es: { type: String, required: true },
        en: { type: String, required: true }
      },
      education: {
        es: { type: String, required: true },
        en: { type: String, required: true }
      },
      projects: {
        es: { type: String, required: true },
        en: { type: String, required: true }
      },
      skills: {
        es: { type: String, required: true },
        en: { type: String, required: true }
      },
      about: {
        es: { type: String, required: true },
        en: { type: String, required: true }
      },
      contact: {
        es: { type: String, required: true },
        en: { type: String, required: true }
      }
    }
  }
});

//Education Schema/ Esquema para Educación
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

//Skill Schema/ Esquema para Habilidades
const skillSchema = new mongoose.Schema({
  DATA: {
    title: {
      es: { type: String, required: true },
      en: { type: String, required: true }
    },
    description: {
      es: { type: String, required: true },
      en: { type: String, required: true }
    },
    GeneralTitle: {
      es: { type: String, required: true },
      en: { type: String, required: true }
    }
  },
  pictures: {
    frontend: [{
      type: Map,
      of: String
    }],
    backend: [{
      type: Map,
      of: String
    }],
    general: [{
      type: Map,
      of: String
    }]
  }
});

// About Me Schema/ Esquema para Sobre Mí
const aboutMeSchema = new mongoose.Schema({
  title: { es: String, en: String },
  description: { es: String, en: String },
  mihistoria: { es: String, en: String },

  // 🟢 ESTRUCTURA DEFINIDA EXPLÍCITAMENTE
  storySections: {
    intro: { es: String, en: String },
    pillars: [
      { es: String, en: String }
    ],
    highlights: [
      { es: String, en: String }
    ]
  },

  PresentationTitle: { es: String, en: String },
  PresentationDescription: { es: String, en: String },
  OtherInfo: { es: String, en: String }
});

// Projects Schema/ Esquema para Proyectos
const projectsSchema = new mongoose.Schema({
  title: {
    es: { type: String, required: true },
    en: { type: String, required: true }
  },
  description: {
    es: { type: String, required: true },
    en: { type: String, required: true }
  },

  projects: [{
    title: {
      es: { type: String, required: true },
      en: { type: String, required: true }
    },
    description: {
      es: { type: String, required: true },
      en: { type: String, required: true }
    },
    technologies: {
      es: [{ type: String }],
      en: [{ type: String }]
    },
    challenges: {
      es: [{ type: String }],
      en: [{ type: String }]
    },
    achievements: {
      es: [{ type: String }],
      en: [{ type: String }]
    },
    imageUrl: { type: String },
    videoUrl: { type: String },
    imageSwiperUrl: { type: String },
    demourl: { type: String },
    repourl: { type: String },
  }]
}, { timestamps: true });

const contactSchema = new mongoose.Schema({
  title: {
    es: { type: String, required: true },
    en: { type: String, required: true }
  },
  description: {
    es: { type: String, required: true },
    en: { type: String, required: true }
  },
  fields: {
    name: {
      es: { type: String, required: true },
      en: { type: String, required: true }
    },
    email: {
      es: { type: String, required: true },
      en: { type: String, required: true }
    },
    message: {
      es: { type: String, required: true },
      en: { type: String, required: true }
    },
    submit: {
      es: { type: String, required: true },
      en: { type: String, required: true }
    }
  },
  thankyou: {
    title: {
      es: { type: String, required: true },
      en: { type: String, required: true }
    },
    description: {
      es: { type: String, required: true },
      en: { type: String, required: true }
    },
    back: {
      es: { type: String, required: true },
      en: { type: String, required: true }
    }
  }
});

//Language Schema/ Esquema para Idiomas
const languageSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  flag: { type: String, required: true }
});
const pictureSchema = new mongoose.Schema({
  imageUrl: { type: String, required: true }
});

const iconsSchema = new mongoose.Schema({
  name: String,
  path: String
});




//Model Creation/ Creación de modelos
const Index = mongoose.model("INDEX", indexSchema);
const Education = mongoose.model("EDUCATION", educationSchema);
const Skill = mongoose.model("SKILL", skillSchema);
const Aboutme = mongoose.model("ABOUTME", aboutMeSchema);
const Projects = mongoose.model("PROJECTS", projectsSchema);
const Contact = mongoose.model("CONTACT", contactSchema);
const Language = mongoose.model("LANGUAGE", languageSchema);
const Picture = mongoose.model("PICTURE", pictureSchema);
const Icons = mongoose.model('Icons', iconsSchema);

module.exports = {
  Index,
  Education,
  Skill,
  Aboutme,
  Projects,
  Contact,
  Language,
  Picture,
  Icons
};