import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {join} from "node:path";
import test from "node:test";
import ts from "typescript";
import vm from "node:vm";

function loadAdsConversions() {
  const source = readFileSync(join(process.cwd(), "lib", "adsConversions.ts"), "utf8");
  const compiled = ts.transpileModule(source, {
    compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020}
  }).outputText;
  const sandbox = {exports: {}};
  vm.runInNewContext(compiled, sandbox, {filename: "adsConversions.ts"});
  return sandbox.exports;
}

test("WhatsApp and phone links map to the right Google Ads conversion", () => {
  const {conversionForHref} = loadAdsConversions();

  assert.equal(conversionForHref("https://wa.me/919999999999?text=Hi"), "whatsappClick");
  assert.equal(conversionForHref("https://api.whatsapp.com/send?phone=919999999999"), "whatsappClick");
  assert.equal(conversionForHref("tel:+919999999999"), "phoneClick");
  assert.equal(conversionForHref("mailto:emergedentalstudio@gmail.com"), null);
  assert.equal(conversionForHref("https://www.google.com/maps/dir/?api=1"), null);
  assert.equal(conversionForHref("/contact"), null);
});

test("conversions are wired into the layout and booking form", () => {
  const layout = readFileSync(join(process.cwd(), "app", "layout.tsx"), "utf8");
  const bookingForm = readFileSync(join(process.cwd(), "components", "BookingForm.tsx"), "utf8");

  assert.match(layout, /<AdsClickTracking \/>/);
  assert.match(layout, /gtag\('config', 'AW-11461978643'\)/);
  assert.match(bookingForm, /trackAdsConversion\("bookingForm"\)/);
  assert.match(bookingForm, /name="phone"[\s\S]*required/);
});
