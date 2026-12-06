import { readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative } from "node:path";

const projectRoot = process.cwd();
const sourceDirectory = join(projectRoot, "src");
const tokenFile = join(sourceDirectory, "styles", "tokens.css");
const checkedExtensions = new Set([".css", ".ts", ".tsx"]);

const spacingAndTypeProperties = [
  "font-size",
  "line-height",
  "letter-spacing",
  "margin",
  "padding",
  "gap",
  "row-gap",
  "column-gap",
  "inset",
  "top",
  "right",
  "bottom",
  "left",
];

const rawLength = /(?<![\w-])-?\d*\.?\d+(px|rem|em)\b/;
const rawColor = /#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/i;
const comment = /\/\*|<!--|^\s*\/\//;
const declaration = /^\s*([a-z-]+)\s*:\s*(.+);\s*$/;

function listSourceFiles(directory) {
  return readdirSync(directory).flatMap((name) => {
    const path = join(directory, name);
    if (statSync(path).isDirectory()) {
      return listSourceFiles(path);
    }
    return checkedExtensions.has(extname(path)) ? [path] : [];
  });
}

function isSpacingOrType(property) {
  return spacingAndTypeProperties.some(
    (name) => property === name || property.startsWith(`${name}-`),
  );
}

function declarationProblems(line) {
  const match = line.match(declaration);
  if (!match) {
    return [];
  }
  const [, property, value] = match;
  const problems = [];
  if (isSpacingOrType(property) && rawLength.test(value.replace(/var\([^)]*\)/g, ""))) {
    problems.push(`raw value in ${property}: ${value}`);
  }
  if (rawColor.test(value)) {
    problems.push(`raw color in ${property}: ${value}`);
  }
  return problems;
}

function problemsIn(path) {
  const lines = readFileSync(path, "utf8").split(/\r?\n/);
  const checksTokens = path.endsWith(".css") && path !== tokenFile;
  return lines.flatMap((line, index) => {
    const messages = comment.test(line) ? ["comments are not allowed"] : [];
    if (checksTokens) {
      messages.push(...declarationProblems(line));
    }
    return messages.map((message) => `${relative(projectRoot, path)}:${index + 1}  ${message}`);
  });
}

const report = listSourceFiles(sourceDirectory).flatMap(problemsIn);

if (report.length > 0) {
  console.log(report.join("\n"));
  console.log(`\n${report.length} design rule violation(s).`);
  process.exit(1);
}

console.log("Passed: every value uses a design token and the code has no comments.");
