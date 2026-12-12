const express = require("express");
const controller = require("../controllers/contentController");
const requireDatabase = require("../middleware/requireDatabase");

const router = express.Router();

router.use(requireDatabase);
router.get("/profile", controller.getProfile);
router.get("/projects/featured", controller.getFeaturedProjects);
router.get("/projects", controller.getProjects);
router.get("/experience", controller.getExperience);
router.get("/skills", controller.getSkills);
router.get("/achievements", controller.getAchievements);

module.exports = router;

