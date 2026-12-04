import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {execFileSync} from "node:child_process";
import {runInNewContext} from "node:vm";
test("freight quote and confirmation remain byte-for-byte unchanged",()=>{
  const current=readFileSync("index.html","utf8"),baseline=execFileSync("git",["show","44719d6d4e0b09d31ed93c1bfc7b1c29b03bed27:index.html"],{encoding:"utf8"});
  const form=(s)=>s.match(/<form\b[\s\S]*?<\/form>/g);
  assert.deepEqual(form(current),form(baseline));
  assert.deepEqual(current.match(/<script\b[\s\S]*?<\/script>/g),baseline.match(/<script\b[\s\S]*?<\/script>/g));
  assert.equal(readFileSync("quote-confirmation/index.html","utf8"),execFileSync("git",["show","44719d6d4e0b09d31ed93c1bfc7b1c29b03bed27:quote-confirmation/index.html"],{encoding:"utf8"}));
});
test("applicant links enable only exact HTTPS staging host and preserved localhost",()=>{
  const source=readFileSync("partners/staging-access.js","utf8");
  for(const [hostname,protocol,origin] of [
    ["staging--pubbalogistics.netlify.app","https:","https://pubba-os-demo.vercel.app"],
    ["localhost","http:","http://localhost:3000"],
    ["127.0.0.1","http:","http://localhost:3000"],
    ["www.pubbalogistics.com","https:",null],
    ["pubbalogistics.com","https:",null],
    ["pubbalogistics.netlify.app","https:",null],
    ["deploy-preview-10--pubbalogistics.netlify.app","https:",null],
    ["staging--pubbalogistics.netlify.app.evil.example","https:",null],
    ["staging--pubbalogistics.netlify.app","http:",null],
    ["unapproved.example","https:",null],
  ]){
    const events=[];
    const links=["apply","login"].map(action=>({dataset:{partner:action},href:"#",disabled:true,removeAttribute(){this.disabled=false},addEventListener(_,fn){this.click=fn}}));
    const status={textContent:"Disabled"};
    runInNewContext(source,{window:{location:{hostname,protocol},gtag:(...args)=>events.push(args)},document:{querySelectorAll:()=>links,getElementById:()=>status}});
    for(const link of links){
      assert.equal(link.disabled,!origin,hostname);
      assert.equal(link.href,origin ? origin+(link.dataset.partner==="apply" ? "/partners/apply/pubba-logistics-demo" : "/partners/login") : "#",hostname);
      if(origin)link.click();
    }
    assert.equal(events.length,origin ? 2 : 0);
    if(origin)assert(events.every(e=>e[1]==="partner_portal_click"));
  }
});
test("recruiting has no sensitive forms, no duplicate analytics and no freight conversion event",()=>{
  const page=readFileSync("partners/index.html","utf8"),js=readFileSync("partners/staging-access.js","utf8");
  assert(!/<form|type=["']file|generate_lead|gtag\(/.test(page));
  assert(page.includes('content="noindex,nofollow"'));
  assert(js.includes('"partner_portal_click"'));
  assert(!js.includes("generate_lead"));
  assert(js.includes('includes(window.location.hostname)'));
});
