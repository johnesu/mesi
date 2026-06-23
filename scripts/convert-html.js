const fs = require("fs");
const path = require("path");

const exportDir = path.join(__dirname, "..", "..", "export");

const pages = [
  { file: "transforming_lives.html", route: "page.js", desc: "Home" },
  { file: "couture_shop.html", route: "shop/page.js", desc: "Shop" },
  { file: "bespoke_design_request.html", route: "bespoke/page.js", desc: "Bespoke" },
  { file: "training_programs.html", route: "training/page.js", desc: "Training" },
];

function convertBody(html) {
  let body = html;
  // class -> className
  body = body.replace(/\bclass=/g, "className=");
  // for -> htmlFor (inside labels)
  body = body.replace(/<label\s+([^>]*?)\bfor=/g, '<label $1htmlFor=');
  // Remove HTML comments
  body = body.replace(/<!--.*?-->/gs, "");
  // Script tags - wrap content to avoid issues
  body = body.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (m) => "".trim());
  // Style tags - inline styles stay but remove the tag wrappers
  body = body.replace(/<style\b[^>]*>([\s\S]*?)<\/style>/gi, (m, content) => {
    const cleaned = content
      .replace(/\.material-symbols-outlined\s*\{[^}]*\}/g, "")
      .trim();
    return cleaned ? `<style>${cleaned}</style>` : "";
  });
  // Boolean attributes
  body = body.replace(/\b(disabled|required|readonly|multiple|selected|checked|autofocus)\b(?!\s*=)/g, '$1={true}');
  return body;
}

function extractBody(filePath) {
  const content = fs.readFileSync(filePath, "utf-8");
  const match = content.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  if (!match) throw new Error("No body found in " + filePath);
  return match[1];
}

function wrapPage(body, title) {
  const converted = convertBody(body);
  return `export default function Page() {
  return (
    <>
      ${converted.trim()}
    </>
  );
}
`;
}

pages.forEach(({ file, route, desc }) => {
  const htmlPath = path.join(exportDir, file);
  const outPath = path.join(__dirname, "..", "src", "app", route);

  try {
    const body = extractBody(htmlPath);
    const pageContent = wrapPage(body, desc);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, pageContent, "utf-8");
    console.log(`✓ ${file} → ${route}`);
  } catch (err) {
    console.error(`✗ ${file}: ${err.message}`);
  }
});
