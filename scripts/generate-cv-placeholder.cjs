// Generates a minimal, valid one-page placeholder CV PDF at public/cv/.
// Replace this file with the real resume PDF.
const fs = require("fs");
const path = require("path");

const lines = [
  ["Luqman Hadi Sudiana", 20, 740, "bold"],
  ["Product & Project Management", 12, 716, "normal"],
  ["Connecting business, technology, and execution.", 11, 698, "normal"],
  ["", 11, 0, "normal"],
  ["THIS IS A PLACEHOLDER CV", 13, 664, "bold"],
  ["Replace public/cv/Luqman-Hadi-Sudiana-CV.pdf with the final resume.", 11, 646, "normal"],
  ["", 11, 0, "normal"],
  ["Professional experience", 13, 614, "bold"],
  ["- Product & project management across professional roles.", 11, 596, "normal"],
  ["- Freelance product & project engagements.", 11, 578, "normal"],
  ["", 11, 0, "normal"],
  ["Expertise", 13, 546, "bold"],
  ["- Product Management   - IT Project Management", 11, 528, "normal"],
  ["- Business Analysis    - System Analysis", 11, 510, "normal"],
  ["- IT Business Partnering / System Integration", 11, 492, "normal"],
  ["- Digital Transformation / AI-enabled Products", 11, 474, "normal"],
  ["", 11, 0, "normal"],
  ["Contact", 13, 442, "bold"],
  ["Email and LinkedIn: see portfolio site.", 11, 424, "normal"],
];

function esc(s) {
  return s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

let content = "";
for (const [text, size, y, font] of lines) {
  if (!text) continue;
  content += `BT /${font === "bold" ? "F2" : "F1"} ${size} Tf 72 ${y} Td (${esc(text)}) Tj ET\n`;
}

const objects = [];
objects.push("<< /Type /Catalog /Pages 2 0 R >>");
objects.push("<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
objects.push(
  "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
);
objects.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
objects.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>");
objects.push(`<< /Length ${Buffer.byteLength(content)} >>\nstream\n${content}endstream`);

let pdf = "%PDF-1.4\n";
const offsets = [0];
for (let i = 0; i < objects.length; i++) {
  offsets.push(Buffer.byteLength(pdf));
  pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
}
const xrefPos = Buffer.byteLength(pdf);
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
for (let i = 1; i <= objects.length; i++) {
  pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;

const outDir = path.join(process.cwd(), "public", "cv");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "Luqman-Hadi-Sudiana-CV.pdf"), pdf, "latin1");
console.log("CV placeholder written:", path.join(outDir, "Luqman-Hadi-Sudiana-CV.pdf"));
