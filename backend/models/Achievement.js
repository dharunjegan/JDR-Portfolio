const mongoose = require("mongoose");

const achievementSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  issuer: { type: String, required: true, trim: true },
  detail: { type: String, required: true, trim: true },
  accent: { type: String, enum: ["cyan", "yellow", "mint", "pink", "orange"], required: true },
  displayOrder: { type: Number, min: 0, required: true }
}, { timestamps: true, versionKey: false });

module.exports = mongoose.model("Achievement", achievementSchema);
