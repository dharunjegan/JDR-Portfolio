const Profile = require("../models/Profile");
const Project = require("../models/Project");
const Experience = require("../models/Experience");
const Skill = require("../models/Skill");
const Achievement = require("../models/Achievement");
const asyncHandler = require("../utils/asyncHandler");
const bundled = require("../data/seedData");

const send = (response, data) => response.json({ success: true, data });

exports.getProfile = asyncHandler(async (request, response) => {
  if (request.useBundledContent) return send(response, bundled.profile);
  const data = await Profile.findOne().lean();
  if (!data) return response.status(404).json({ success: false, error: "Profile content has not been seeded." });
  return send(response, data);
});

exports.getProjects = asyncHandler(async (request, response) => {
  if (request.useBundledContent) {
    const data = request.query.category
      ? bundled.projects.filter((project) => project.categories.includes(request.query.category))
      : bundled.projects;
    return send(response, data);
  }
  const filter = {};
  if (request.query.category) filter.categories = request.query.category;
  const data = await Project.find(filter).sort({ displayOrder: 1 }).lean();
  return send(response, data);
});

exports.getFeaturedProjects = asyncHandler(async (request, response) => {
  if (request.useBundledContent) return send(response, bundled.projects.filter((project) => project.featured));
  const data = await Project.find({ featured: true }).sort({ displayOrder: 1 }).lean();
  return send(response, data);
});

exports.getExperience = asyncHandler(async (request, response) => send(response, request.useBundledContent ? bundled.experience : await Experience.find().sort({ displayOrder: 1 }).lean()));
exports.getSkills = asyncHandler(async (request, response) => send(response, request.useBundledContent ? bundled.skills : await Skill.find().sort({ displayOrder: 1 }).lean()));
exports.getAchievements = asyncHandler(async (request, response) => send(response, request.useBundledContent ? bundled.achievements : await Achievement.find().sort({ displayOrder: 1 }).lean()));

