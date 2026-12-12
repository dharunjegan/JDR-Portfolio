const test = require("node:test");
const assert = require("node:assert/strict");
const Project = require("../models/Project");
const Profile = require("../models/Profile");
const data = require("../data/seedData");

test("all seeded projects satisfy schema validation", async () => {
  for (const project of data.projects) {
    await assert.doesNotReject(() => new Project(project).validate());
  }
});

test("project visual types describe generated covers honestly", () => {
  assert.ok(data.projects.length >= 6);
  assert.ok(data.projects.every((project) => ["generated-cover", "typographic-cover"].includes(project.visualType)));
  assert.ok(data.projects.every((project) => project.imageAlt.length > 8));
});

test("profile contains the verified public identity", async () => {
  await assert.doesNotReject(() => new Profile(data.profile).validate());
  assert.equal(data.profile.email, "thejdr2006@gmail.com");
  assert.equal(data.profile.name, "J. Dharun Reddy");
});
