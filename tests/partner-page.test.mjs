import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {execFileSync} from "node:child_process";
test("freight quote and confirmation remain byte-for-byte unchanged",()=>{
  const current=readFileSync("index.html","utf8"),baseline=execFileSync("git",["show","44719d6d4e0b09d31ed93c1bfc7b1c29b03bed27:index.html"],{encoding:"utf8"});
  const form=(s)=>s.match(/<form\b[\s\S]*?<\/form>/g);
  assert.deepEqual(form(current),form(baseline));
  assert.deepEqual(current.match(/<script\b[\s\S]*?<\/script>/g),baseline.match(/<script\b[\s\S]*?<\/script>/g));
  assert.equal(readFileSync("quote-confirmation/index.html","utf8"),execFileSync("git",["show","44719d6d4e0b09d31ed93c1bfc7b1c29b03bed27:quote-confirmation/index.html"],{encoding:"utf8"}));
});
test("recruiting has no sensitive forms, no duplicate analytics and no freight conversion event",()=>{
  const page=readFileSync("partners/index.html","utf8"),js=readFileSync("partners/staging-access.js","utf8");
  assert(!/<form|type=["']file|generate_lead|gtag\(/.test(page));
  assert(page.includes('content="noindex,nofollow"'));
  assert(js.includes('"partner_portal_click"'));
  assert(!js.includes("generate_lead"));
  assert(js.includes('includes(window.location.hostname)'));
});
