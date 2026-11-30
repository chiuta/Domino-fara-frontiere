// Tastele 1–9 aleg piesa din mână + aria-keyshortcuts. Rulare: node tests/taste-piese.test.mjs
import {launch, check, summary} from "./_lib.mjs";
const {browser, page, st} = await launch({reducedMotion: "reduce"});
await page.waitForTimeout(800);
await page.evaluate(() => { DFF.openSetup("allfives"); });
await page.waitForSelector("#dlgSetup[open]");
await page.fill("#setSeed", "7").catch(() => {});
await page.click("#setupGo");
await page.waitForSelector("#hand button.tilebtn");
await page.waitForTimeout(500);
const n = await page.$$eval("#hand button.tilebtn", b => b.length);
check("mâna are piese", n >= 5, n);
check("piesele 1–9 au aria-keyshortcuts", await page.$$eval("#hand button.tilebtn", bs => bs.slice(0, 9).every((b, i) => b.getAttribute("aria-keyshortcuts") === String(i + 1))));
check("mâna are descriere pentru taste", (await page.getAttribute("#hand", "aria-description") || "").length > 10);
const sel = () => page.$$eval("#hand button.tilebtn", bs => bs.map(b => b.getAttribute("aria-pressed")).indexOf("true"));
const human = await page.evaluate(() => document.querySelector("#hand .tilebtn.can") !== null);
if (human) {
  const idx = await page.$$eval("#hand button.tilebtn", bs => bs.findIndex(b => b.classList.contains("can")));
  if (idx >= 0 && idx < 9) { await page.keyboard.press(String(idx + 1)); await page.waitForTimeout(200); check("tasta " + (idx + 1) + " selectează piesa jucabilă", (await sel()) === idx || (await page.evaluate(() => !!document.querySelector("#actions, .dest-prompt")))); }
}
const acts = await page.$$eval("#actions button", bs => bs.map(b => [b.textContent, b.getAttribute("aria-keyshortcuts")]).filter(x => /\(([A-Z])\)$/.test(x[0])));
check("butoanele de acțiune cu (litera) au aria-keyshortcuts", acts.every(a => a[1] === /\(([A-Z])\)$/.exec(a[0])[1]), acts);
check("0 erori/CSP/rețea", st.errs.length === 0 && st.net.length === 0, [st.errs, st.net]);
await browser.close(); summary();
