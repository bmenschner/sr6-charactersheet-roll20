#!/usr/bin/env node
const fs = require("fs");
const path = require("path");

const testsDir = path.join(__dirname, "tests");
const testFiles = fs.readdirSync(testsDir).filter((file) => file.endsWith(".test.js")).sort();

testFiles.forEach((testFile) => {
  require(path.join(testsDir, testFile))();
  console.log(`[test] ${testFile}`);
});

console.log(`[test] ${testFiles.length} test file(s) passed`);
