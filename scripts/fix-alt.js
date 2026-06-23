const fs = require("fs");
const path = require("path");

const srcDir = path.join(__dirname, "..", "src", "app");

const files = [
  "page.js",
  "shop/page.js",
  "bespoke/page.js",
  "training/page.js",
];

files.forEach((f) => {
  const p = path.join(srcDir, f);
  let content = fs.readFileSync(p, "utf-8");
  // Replace alt="..." on div elements that have backgroundImage in their style prop
  const fixed = content.replace(
    /(<div[\s\S]*?)(\s+)alt="([^"]*?)"([\s\S]*?)(backgroundImage)/g,
    (match, before, space, altText, after, bgImg) => {
      return `${before}${space}data-alt="${altText}"${after}${bgImg}`;
    }
  );
  if (content !== fixed) {
    fs.writeFileSync(p, fixed, "utf-8");
    console.log(`✓ Fixed alt→data-alt in ${f}`);
  } else {
    console.log(`- No changes in ${f}`);
  }
});
