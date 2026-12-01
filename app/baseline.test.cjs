const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const source = fs.readFileSync(path.join(__dirname,'A06_Code.html'),'utf8');
const script = source.match(/<script id="logic">([\s\S]+?)<\/script>/)[1];
const { check, booking } = vm.runInNewContext(script + ';({check, booking})');
const initial = JSON.stringify(booking);
for (const [start, minutes, blocked, expected] of [
  [720,0,false,'DURATION'], [720,120,false,'FREE'], [720,121,false,'DURATION'],
  [630,30,false,'OVERLAP'], [720,30,true,'BLOCKED'], [570,30,false,'FREE'],
  [660,30,false,'FREE'], [540,30,false,'START']
]) {
  assert.equal(check(start,minutes,blocked), expected);
  assert.equal(JSON.stringify(booking), initial);
  console.log('PASS', start, minutes, blocked, expected);
}
