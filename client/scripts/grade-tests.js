const fs = require('fs');
const path = require('path');

const coveragePath = path.join(__dirname, '../coverage/coverage-summary.json');

if (!fs.existsSync(coveragePath)) {
  console.log('No coverage report found. Run tests with coverage first.');
  process.exit(1);
}

const coverage = JSON.parse(fs.readFileSync(coveragePath, 'utf8'));
const { total } = coverage;
const avgCoverage = (total.lines.pct + total.functions.pct + total.branches.pct + total.statements.pct) / 4;

let grade;
if (avgCoverage >= 95) grade = 'A+';
else if (avgCoverage >= 90) grade = 'A';
else if (avgCoverage >= 85) grade = 'A-';
else if (avgCoverage >= 80) grade = 'B+';
else if (avgCoverage >= 75) grade = 'B';
else if (avgCoverage >= 70) grade = 'B-';
else if (avgCoverage >= 65) grade = 'C+';
else if (avgCoverage >= 60) grade = 'C';
else if (avgCoverage >= 55) grade = 'C-';
else if (avgCoverage >= 50) grade = 'D';
else grade = 'F';

console.log(`Average Coverage: ${avgCoverage.toFixed(2)}%`);
console.log(`Grade: ${grade}`);

if (grade === 'F') {
  console.log('Quality gate failed: Coverage too low');
  process.exit(1);
}