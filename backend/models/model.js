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
          es: { type: String, required: true },
          en: { type: String, required: true }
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

// models/Skill.js

// Crear el esquema para la imagen


const skillSchema = new mongoose.Schema({
  DATA: { type: Object, required: true },
  pictures: [
    {
      frontend: [
        {
          type: Map,
          of: String,
        },
      ],
      backend: [
        {
          type: Map,
          of: String,
        },
      ],
      generales: [
        {
          type: Map,
          of: String,
        },
      ],
    },
  ],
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

module.exports = {
  Index,
  Education,
  Skill,
  Aboutme

};