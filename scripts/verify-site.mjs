#!/usr/bin/env node
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const requiredRoutes = [
  "src/app/page.tsx",
  "src/app/register/page.tsx",
  "src/app/announcements/page.tsx",
  "src/app/announcements/[slug]/page.tsx",
  "src/app/programme/page.tsx",
  "src/app/cfp/page.tsx",
  "src/app/rules/page.tsx",
  "src/app/speakers/page.tsx",
  "src/app/about/page.tsx",
  "src/app/partners/page.tsx",
  "src/app/get-involved/page.tsx",
  "src/app/get-involved/organizations/page.tsx",
  "src/app/get-involved/individuals/page.tsx",
  "src/app/contact/page.tsx",
];

console.log("1. Checking required route files...");
for (const rel of requiredRoutes) {
  if (!fs.existsSync(path.join(process.cwd(), rel))) {
    console.error(`Missing route: ${rel}`);
    process.exit(1);
  }
}
console.log(`✓ All ${requiredRoutes.length} routes present.`);

console.log("2. Running TypeScript check...");
execSync("npx tsc --noEmit", { stdio: "inherit" });

console.log("3. Running Next.js production build...");
execSync("npm run build", { stdio: "inherit" });

console.log("✓ Verification complete.");
