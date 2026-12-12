const mongoose = require("mongoose");

const experienceSchema = new mongoose.Schema({
  organisation: { type: String, required: true, trim: true },
  role: { type: String, required: true, trim: true },
  date: { type: String, required: true, trim: true },
  summary: { type: String, required: true, trim: true },
  contributions: [{ type: String, required: true, trim: true }],
  technologies: [{ type: String, required: true, trim: true }],
  displayOrder: { type: Number, min: 0, required: true }
}, { timestamps: true, versionKey: false });

module.exports = mongoose.model("Experience", experienceSchema);

