const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  title: { type: String, default: "" },             
  description: { type: String, default: "" },
  link: { type: String, default: "" },
  techStack: { type: [String], default: [] }
});

const portfolioSchema = new mongoose.Schema(
  {
    name: { type: String, default: "" },             
    email: { type: String, default: "" },            
    title: { type: String, default: "" },            

    about: { type: String, default: "" },
    skills: { type: [String], default: [] },
    projects: { type: [projectSchema], default: [] },

    socialLinks: {
      github: { type: String, default: "" },
      linkedin: { type: String, default: "" },
      website: { type: String, default: "" }
    },

    profilePhoto: { type: String, default: "" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Portfolio", portfolioSchema);
