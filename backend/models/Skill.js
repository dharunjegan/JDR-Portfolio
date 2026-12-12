const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema({
  title: { type: String, required: true, unique: true, trim: true },
  icon: { type: String, required: true, trim: true },
  accent: { type: String, enum: ["cyan", "yellow", "mint", "pink", "orange"], required: true },
  items: [{ type: String, required: true, trim: true }],
  displayOrder: { type: Number, min: 0, required: true }
}, { timestamps: true, versionKey: false });

module.exports = mongoose.model("Skill", skillSchema);

