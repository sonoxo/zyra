// Generate a reviewable candidate. Never auto-commit or weaken audit policy.
"use strict";
const fs = require("node:fs");
const p = JSON.parse(fs.readFileSync("package.json","utf8"));
Object.assign(p.dependencies, {
  "zod": "^4.6.7",
  "zod-validation-error": "^4.0.0",
  "drizzle-zod": "^0.8.3",
  "@hookform/resolvers": "^5.2.0",
  "ws": "^8.23.3"
});
p.devDependencies.vite = "^7.3.8";
p.devDependencies["postcss-selector-parser"] = "7.1.8";
p.overrides["@tailwindcss/typography"] = {"postcss-selector-parser": "7.1.8"};
p.overrides["postcss-selector-parser@6"] = "6.1.6";
fs.writeFileSync("package.json",JSON.stringify(p,null,2)+"\n");
