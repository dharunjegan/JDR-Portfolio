const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  problem: { type: String, required: true, trim: true },
  summary: { type: String, required: true, trim: true },
  features: [{ type: String, required: true, trim: true }],
  technologies: [{ type: String, required: true, trim: true }],
  categories: [{ type: String, required: true, trim: true }],
  image: { type: String, default: "" },
  imageAlt: { type: String, required: true },
  visualType: { type: String, enum: ["real-screenshot", "generated-cover", "typographic-cover"], required: true },
  githubUrl: { type: String, required: true },
  liveUrl: { type: String, default: "" },
  status: { type: String, enum: ["In Progress", "Completed", "Prototype", "Learning project"], required: true },
  featured: { type: Boolean, default: false },
  displayOrder: { type: Number, min: 0, required: true }
}, { timestamps: true, versionKey: false });

module.exports = mongoose.model("Project", projectSchema);
