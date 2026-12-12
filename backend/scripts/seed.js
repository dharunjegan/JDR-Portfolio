const mongoose = require("mongoose");
const env = require("../config/env");
const Profile = require("../models/Profile");
const Project = require("../models/Project");
const Experience = require("../models/Experience");
const Skill = require("../models/Skill");
const Achievement = require("../models/Achievement");
const data = require("../data/seedData");

async function seed() {
  await mongoose.connect(env.mongoUri, { serverSelectionTimeoutMS: 5000 });
  await Promise.all([Profile.deleteMany({}), Project.deleteMany({}), Experience.deleteMany({}), Skill.deleteMany({}), Achievement.deleteMany({})]);
  await Promise.all([
    Profile.create(data.profile),
    Project.insertMany(data.projects),
    Experience.insertMany(data.experience),
    Skill.insertMany(data.skills),
    Achievement.insertMany(data.achievements)
  ]);
  const counts = await Promise.all([Profile.countDocuments(), Project.countDocuments(), Experience.countDocuments(), Skill.countDocuments(), Achievement.countDocuments()]);
  console.log(`Seed complete: ${counts[0]} profile, ${counts[1]} projects, ${counts[2]} experiences, ${counts[3]} skill groups, ${counts[4]} achievements.`);
  await mongoose.disconnect();
}

seed().catch(async (error) => {
  console.error(`Seed failed: ${error.message}`);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});

