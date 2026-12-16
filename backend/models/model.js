// backend/models/model.js
const mongoose = require("mongoose");

const localizedString = (required = true) => ({
  es: { type: String, required },
  en: { type: String, required }
});

const localizedStringArray = {
  es: [{ type: String }],
  en: [{ type: String }]
};

const profileInfoSchema = new mongoose.Schema(
  {
    inicio: { type: String, required: true },
    nombre: { type: String, required: true },
    fin: { type: String, required: true },
    profesion: { type: String, required: true },
    description: { type: String, required: true }
  },
  { _id: false }
);

// 1. Index / Navegación e Inicio
const indexSchema = new mongoose.Schema(
  {
    nav: {
      home: localizedString(),
      education: localizedString(),
      projects: localizedString(),
      skills: localizedString(),
      about: localizedString(),
      contact: localizedString()
    },
    intro: {
      welcome: localizedString(),
      info: {
        es: { type: profileInfoSchema, required: true },
        en: { type: profileInfoSchema, required: true }
      }
    }
  },
  { timestamps: true }
);

// 2. Education
const educationItemSchema = new mongoose.Schema(
  {
    key: { type: String, required: true },
    name: localizedString(),
    degree: localizedString(),
    year: localizedString()
  },
  { _id: false }
);

const educationSchema = new mongoose.Schema(
  {
    title: localizedString(),
    description: localizedString(),
    institutions: [educationItemSchema]
  },
  { timestamps: true }
);

// 3. Skills
const skillIconSchema = new mongoose.Schema(
  {
    skill: { type: String, required: true },
    url: { type: String, required: true }
  },
  { _id: false }
);

const skillSchema = new mongoose.Schema(
  {
    title: localizedString(),
    description: localizedString(),
    generalTitle: localizedString(),
    pictures: {
      frontend: [skillIconSchema],
      backend: [skillIconSchema],
      general: [skillIconSchema]
    }
  },
  { timestamps: true }
);

// 4. About Me
const aboutMeSchema = new mongoose.Schema(
  {
    title: localizedString(),
    description: localizedString(),
    storyTitle: localizedString(),
    storySections: {
      intro: localizedString(),
      pillars: [localizedString()],
      highlights: [localizedString()]
    },
    presentationTitle: localizedString(),
    presentationDescription: localizedString(),
    otherInfo: localizedString()
  },
  { timestamps: true }
);

// 5. Projects
const projectItemSchema = new mongoose.Schema(
  {
    title: localizedString(),
    description: localizedString(),
    technologies: localizedStringArray,
    challenges: localizedStringArray,
    achievements: localizedStringArray,
    imageUrl: { type: String },
    videoUrl: { type: String },
    imageSwiperUrl: { type: String },
    demourl: { type: String },
    repourl: { type: String }
  },
  { _id: false }
);

const projectsSchema = new mongoose.Schema(
  {
    title: localizedString(),
    featuredTitle: localizedString(),
    description: localizedString(),
    labels: {
      description: localizedString(),
      challenges: localizedString(),
      achievements: localizedString()
    },
    projects: [projectItemSchema]
  },
  { timestamps: true }
);

// 6. Contact
const contactSchema = new mongoose.Schema(
  {
    title: localizedString(),
    description: localizedString(),
    fields: {
      name: localizedString(),
      email: localizedString(),
      message: localizedString(),
      submit: localizedString()
    },
    thankyou: {
      title: localizedString(),
      description: localizedString(),
      back: localizedString()
    }
  },
  { timestamps: true }
);

// 7. Language & Picture
const languageSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  flag: { type: String, required: true }
});

const pictureSchema = new mongoose.Schema({
  imageUrl: { type: String, required: true }
});

const Index = mongoose.model("INDEX", indexSchema);
const Education = mongoose.model("EDUCATION", educationSchema);
const Skill = mongoose.model("SKILL", skillSchema);
const Aboutme = mongoose.model("ABOUTME", aboutMeSchema);
const Projects = mongoose.model("PROJECTS", projectsSchema);
const Contact = mongoose.model("CONTACT", contactSchema);
const Language = mongoose.model("LANGUAGE", languageSchema);
const Picture = mongoose.model("PICTURE", pictureSchema);

module.exports = {
  Index,
  Education,
  Skill,
  Aboutme,
  Projects,
  Contact,
  Language,
  Picture
};