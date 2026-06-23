const fs = require("fs");
const path = require("path");

const srcDir = path.join(__dirname, "..", "src", "app");

function cleanup(content) {
  // Remove the first <header>...</header> block
  let cleaned = content.replace(/^\s*<header[\s\S]*?<\/header>\s*/m, "");

  // Remove the last <footer>...</footer> block
  cleaned = cleaned.replace(/<footer[\s\S]*?<\/footer>\s*$/m, "");

  // Convert onclick="functionName(args)" to onClick={() => functionName(args)}
  cleaned = cleaned.replace(
    /onclick="([^("]+)\(([^)]*)\)"/g,
    (_, fn, args) => {
      const cleanArgs = args.trim();
      if (cleanArgs) {
        return `onClick={() => ${fn}(${cleanArgs})}`;
      }
      return `onClick={() => ${fn}()}`;
    }
  );

  // Convert onclick="simpleCall()" to onClick={() => simpleCall()}
  cleaned = cleaned.replace(
    /onclick="([^"]+)"/g,
    (_, code) => `onClick={() => { ${code} }}`
  );

  // Convert data-alt to alt on div/img elements
  cleaned = cleaned.replace(/\bdata-alt="/g, 'alt="');

  // Fix self-closing img tags: <img ... > → <img ... />
  cleaned = cleaned.replace(/<img\b([^>]*?)\s*>/g, (m, attrs) => {
    if (m.endsWith("/>")) return m;
    return `<img ${attrs.trim()} />`;
  });

  // Fix self-closing input, br, hr tags
  cleaned = cleaned.replace(/<(input|br|hr)\b([^>]*?)\s*>/g, (m, tag, attrs) => {
    if (m.endsWith("/>")) return m;
    return `<${tag} ${attrs.trim()} />`;
  });

  return cleaned;
}

const pages = ["page.js", "shop/page.js", "bespoke/page.js", "training/page.js"];

pages.forEach((p) => {
  const filePath = path.join(srcDir, p);
  let content = fs.readFileSync(filePath, "utf-8");
  const cleaned = cleanup(content);
  fs.writeFileSync(filePath, cleaned, "utf-8");
  console.log(`✓ Cleaned ${p}`);
});
