import test from "node:test"; import assert from "node:assert/strict"; import {readFile} from "node:fs/promises";
const html=await readFile(new URL("../site/index.html",import.meta.url),"utf8"), css=await readFile(new URL("../site/styles.css",import.meta.url),"utf8"), app=await readFile(new URL("../site/app.js",import.meta.url),"utf8");
test("Arena shows squad creatures and action feedback",()=>{assert.match(html,/id="arena-combatants"/);assert.match(app,/getElementById\("arena-combatants"\)/);assert.match(css,/\.arena-combatant\.attacking/);});
test("Expedition shows its defence tower and wave threat",()=>{assert.match(html,/class="field-tower"/);assert.match(html,/id="enemy-fighter"/);assert.match(app,/field-wave-number/);assert.match(css,/\.field-monster-pack/);});
test("Capsule reveal shows sealed and active forms",()=>{assert.match(html,/id="reveal-sealed"/);assert.match(html,/id="reveal-active"/);assert.match(app,/transformation\.sealedForm/);});
