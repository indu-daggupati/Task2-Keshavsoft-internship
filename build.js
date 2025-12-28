const nunjucks = require("nunjucks");
const fs = require("fs");
const path = require("path");

// Configure Nunjucks
nunjucks.configure("src/templates", { autoescape: true });

// Render index.njk → HTML
const output = nunjucks.render("index.njk");

// Ensure dist folder exists
if (!fs.existsSync("dist")) {
  fs.mkdirSync("dist");
}

// Write final HTML
fs.writeFileSync(path.join("dist", "index.html"), output);

console.log("✅ Nunjucks template compiled to dist/index.html");
