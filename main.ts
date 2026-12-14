const fs = require('fs');
const path = require('path');

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const inputName = fs.readdirSync(inputDir)[0];
const text = fs.readFileSync(path.join(inputDir, inputName), 'utf8');

const lines = text.split('\n');
const t = Number(lines[0]);

// Encode one line: each maximal run becomes its length followed by its letter.
function encode(line) {
  return line.replace(/(.)\1*/g, (run) => run.length + run[0]);
}

const answers = [];
for (let k = 1; k <= t; k++) {
  answers.push(encode(lines[k]));
}

fs.mkdirSync(outputDir, { recursive: true });
const outputName = inputName.replace(/\.in$/, '.out');
fs.writeFileSync(path.join(outputDir, outputName), answers.join('\n') + '\n');
