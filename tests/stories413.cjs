const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const tales = vm.runInNewContext(fs.readFileSync('web/tales413.js','utf8')+'\ntales413')
const ids = Object.keys(tales)
assert.equal(ids.length,60)
assert.equal(ids.filter(k=>/^l\d+$/.test(k)).length,50)
for (let i=1;i<=10;i++) assert.ok(tales['w'+i])
for(const k of ids) {
  const story=tales[k]
  assert.ok(story.name && story.title && story.parts.length>=5,k)
  for(const [,title,body] of story.parts) assert.ok(title && body,k)
}
console.log('Verified 50 biographies and 10 world chapters')
