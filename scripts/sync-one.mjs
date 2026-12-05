import fs from "fs";

const tsxPath = process.argv[2];
const tsx = fs.readFileSync(tsxPath, "utf8").replace(/\r\n/g, "\n");
const escaped = tsx.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
const outPath = tsxPath.replace(/\.tsx$/, ".code.js");
fs.writeFileSync(outPath, `const code = \`${escaped}\`;\n\nexport default code;\n`);
console.log(outPath);
