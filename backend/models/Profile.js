const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  initials: { type: String, required: true, trim: true },
  role: { type: String, required: true, trim: true },
  supportingRoles: [{ type: String, trim: true }],
  headline: { type: String, required: true, trim: true },
  intro: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  location: { type: String, trim: true },
  availability: { type: String, trim: true },
  degree: { type: String, required: true, trim: true },
  college: { type: String, required: true, trim: true },
  studyPeriod: { type: String, trim: true },
  cgpa: { type: String, trim: true },
  portrait: { type: String, required: true },
  resume: { type: String, required: true },
  social: {
    github: { type: String, required: true },
    linkedin: { type: String, required: true },
    email: { type: String, required: true },
    leetcode: { type: String }
  },
  techRow: [{ type: String, trim: true }]
}, { timestamps: true, versionKey: false });

module.exports = mongoose.model("Profile", profileSchema);

