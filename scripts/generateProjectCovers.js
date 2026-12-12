const fs = require("fs");
const path = require("path");

const output = path.join(__dirname, "..", "frontend", "public", "assets", "projects");

const projects = [
  { file: "document-verification-cover.svg", code: "DOC", title: "DOCUMENT\nVERIFICATION", bg: "#b9efdf", accent: "#ff6fa5", type: "document" },
  { file: "roadrush-2d-cover.svg", code: "RACE", title: "ROADRUSH\n2D", bg: "#ffc6dd", accent: "#58d3e8", type: "race" },
  { file: "python-todo-cover.svg", code: "PY", title: "PYTHON\nTO-DO LIST", bg: "#c8f1e5", accent: "#ffd93d", type: "todo" },
  { file: "pet-ecommerce-cover.svg", code: "PET", title: "PET E-COMMERCE\nSTORE", bg: "#ffd0a6", accent: "#6ee7b7", type: "pet" },
  { file: "supermarket-billing-cover.svg", code: "POS", title: "SUPERMARKET\nBILLING", bg: "#bcecf4", accent: "#ffd93d", type: "billing" },
  { file: "restaurant-food-cover.svg", code: "FOOD", title: "RESTAURANT\nWEBSITE", bg: "#ffc0d8", accent: "#ff9d5c", type: "food" },
  { file: "weather-system-cover.svg", code: "API", title: "WEATHER INFORMATION\nSYSTEM", bg: "#c7eee1", accent: "#58d3e8", type: "weather" }
];

const icons = {
  document: `<rect x="720" y="210" width="330" height="430" rx="18" fill="#fff" stroke="#080808" stroke-width="14"/><path d="M950 210v115h100" fill="#f7e8cf" stroke="#080808" stroke-width="14"/><path d="M790 390h190M790 450h150M790 510h170" stroke="#080808" stroke-width="16" stroke-linecap="round"/><circle cx="1050" cy="620" r="90" fill="#6ee7b7" stroke="#080808" stroke-width="14"/><path d="m1005 620 30 30 62-70" fill="none" stroke="#080808" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>`,
  race: `<path d="M660 610h480l-38-150-105-65H790l-88 65Z" fill="#58d3e8" stroke="#080808" stroke-width="14"/><path d="m815 410 42-90h120l58 90" fill="#fff" stroke="#080808" stroke-width="14"/><circle cx="790" cy="625" r="55" fill="#222" stroke="#080808" stroke-width="14"/><circle cx="1030" cy="625" r="55" fill="#222" stroke="#080808" stroke-width="14"/><path d="M1180 330h210M1210 390h160M1160 450h210" stroke="#080808" stroke-width="18" stroke-linecap="round"/>`,
  todo: `<rect x="720" y="190" width="430" height="500" rx="18" fill="#fff" stroke="#080808" stroke-width="14"/><rect x="790" y="285" width="50" height="50" fill="#ffd93d" stroke="#080808" stroke-width="10"/><path d="m800 310 15 15 32-40" fill="none" stroke="#080808" stroke-width="12"/><path d="M885 310h190M885 420h190M885 530h150" stroke="#080808" stroke-width="18" stroke-linecap="round"/><rect x="790" y="395" width="50" height="50" fill="#fff" stroke="#080808" stroke-width="10"/><rect x="790" y="505" width="50" height="50" fill="#fff" stroke="#080808" stroke-width="10"/>`,
  pet: `<path d="M730 635c-18-90 28-170 110-190 32-8 55-30 62-60 14-63 94-63 110 0 8 31 30 52 61 60 82 20 128 100 110 190Z" fill="#fff" stroke="#080808" stroke-width="14"/><circle cx="830" cy="350" r="53" fill="#6ee7b7" stroke="#080808" stroke-width="14"/><circle cx="955" cy="290" r="53" fill="#ffd93d" stroke="#080808" stroke-width="14"/><circle cx="1080" cy="350" r="53" fill="#ff6fa5" stroke="#080808" stroke-width="14"/><path d="M760 720h460" stroke="#080808" stroke-width="16"/><rect x="1220" y="250" width="170" height="190" fill="#58d3e8" stroke="#080808" stroke-width="14"/><path d="M1260 310h90l-12 78h-66Z" fill="#fff" stroke="#080808" stroke-width="12"/>`,
  billing: `<rect x="690" y="180" width="410" height="510" rx="18" fill="#fff" stroke="#080808" stroke-width="14"/><rect x="755" y="250" width="280" height="100" fill="#c8f1e5" stroke="#080808" stroke-width="12"/><g fill="#ffd93d" stroke="#080808" stroke-width="10"><rect x="755" y="395" width="65" height="60"/><rect x="860" y="395" width="65" height="60"/><rect x="965" y="395" width="65" height="60"/><rect x="755" y="500" width="65" height="60"/><rect x="860" y="500" width="65" height="60"/><rect x="965" y="500" width="65" height="60"/></g><path d="M1180 250h180l-20 330h-140Z" fill="#fff" stroke="#080808" stroke-width="14"/><path d="M1220 330h100M1220 390h100M1220 450h75" stroke="#080808" stroke-width="14"/>`,
  food: `<circle cx="930" cy="440" r="230" fill="#fff" stroke="#080808" stroke-width="14"/><circle cx="930" cy="440" r="145" fill="#ffd93d" stroke="#080808" stroke-width="12"/><path d="M850 410c50-70 130-70 170 5-45 70-125 80-170-5Z" fill="#ff9d5c" stroke="#080808" stroke-width="12"/><path d="M690 230v450M650 230v170M730 230v170M1220 230v450c-95-70-90-220 0-270" fill="none" stroke="#080808" stroke-width="18" stroke-linecap="round"/>`,
  weather: `<circle cx="875" cy="330" r="125" fill="#ffd93d" stroke="#080808" stroke-width="14"/><g stroke="#080808" stroke-width="14" stroke-linecap="round"><path d="M875 145v-65M875 580v65M690 330h-65M1125 330h65M745 200l-50-50M1005 200l50-50"/></g><path d="M720 610c-75 0-115-48-115-105 0-60 46-107 106-110 28-92 169-112 229-22 87-25 175 35 175 125 0 62-50 112-112 112Z" fill="#fff" stroke="#080808" stroke-width="14"/><path d="M790 675l-35 70M930 675l-35 70M1070 675l-35 70" stroke="#58d3e8" stroke-width="18" stroke-linecap="round"/>`
};

function render(project) {
  const lines = project.title.split("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000" viewBox="0 0 1600 1000" role="img" aria-labelledby="title desc">
  <title id="title">${lines.join(" ")} project illustration</title><desc id="desc">A branded concept illustration for the ${lines.join(" ")} project.</desc>
  <rect width="1600" height="1000" fill="#fbfaf4"/><g stroke="#d9d3c6" stroke-width="1" opacity=".7"><path d="M0 80h1600M0 160h1600M0 240h1600M0 320h1600M0 400h1600M0 480h1600M0 560h1600M0 640h1600M0 720h1600M0 800h1600M0 880h1600M80 0v1000M160 0v1000M240 0v1000M320 0v1000M400 0v1000M480 0v1000M560 0v1000M640 0v1000M720 0v1000M800 0v1000M880 0v1000M960 0v1000M1040 0v1000M1120 0v1000M1200 0v1000M1280 0v1000M1360 0v1000M1440 0v1000M1520 0v1000"/></g>
  <circle cx="1450" cy="130" r="190" fill="${project.accent}"/><circle cx="110" cy="900" r="230" fill="${project.bg}"/>
  <rect x="60" y="60" width="1480" height="880" rx="20" fill="none" stroke="#080808" stroke-width="14"/>
  <rect x="130" y="125" width="1340" height="750" rx="30" fill="#fffdf8" stroke="#080808" stroke-width="12"/>
  <g transform="translate(-245 25) scale(1.28)">${icons[project.type]}</g>
  <g fill="${project.bg}" stroke="#080808" stroke-width="9"><rect x="170" y="160" width="68" height="68"/><rect x="255" y="160" width="68" height="68" fill="${project.accent}"/><rect x="340" y="160" width="68" height="68" fill="#ffd93d"/></g>
  <path d="M1180 810h210M1210 842h180M1160 874h220" stroke="#080808" stroke-width="13"/>
  </svg>`;
}

fs.mkdirSync(output, { recursive: true });
projects.forEach((project) => fs.writeFileSync(path.join(output, project.file), render(project), "utf8"));
console.log(`Generated ${projects.length} project covers in ${output}`);
