const fs = require("fs");
const path = require("path");

const srcDir = path.join(__dirname, "..", "src", "app");

function fixStyleProps(content) {
  // Fix style="background-image: url('...')" -> style={{ backgroundImage: "url('...')" }}
  content = content.replace(
    /style="background-image:\s*url\('([^']+)'\)"/g,
    (_, url) => `style={{ backgroundImage: "url('${url}')" }}`
  );

  // Fix style="font-variation-settings: 'FILL' N;" -> style={{ fontVariationSettings: "'FILL' N" }}
  content = content.replace(
    /style="font-variation-settings:\s*'([^']+)'\s*(\d+\.?\d*);?"/g,
    (_, setting, val) => {
      const jsxVal = `'${setting}' ${val}`;
      return `style={{ fontVariationSettings: "${jsxVal}" }}`;
    }
  );

  return content;
}

const files = [
  "page.js",
  "shop/page.js",
  "bespoke/page.js",
  "training/page.js",
];

files.forEach((f) => {
  const p = path.join(srcDir, f);
  let content = fs.readFileSync(p, "utf-8");
  const fixed = fixStyleProps(content);
  if (content !== fixed) {
    fs.writeFileSync(p, fixed, "utf-8");
    console.log(`✓ Fixed styles in ${f}`);
  } else {
    console.log(`- No changes in ${f}`);
  }
});
