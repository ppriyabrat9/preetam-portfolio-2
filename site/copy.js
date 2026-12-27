/* Short copy for the site. Titles, stats and links come from site/data.js. */
/* The order of the projects. Anything not named here follows in its order in data.js. */
const ORDER = ["mittalu", "guardian", "goat", "zoomies", "district", "phab", "kuku", "frnd", "brewcontent", "zepto", "barosi", "sova", "proteinpantry", "troovy", "snuglet"];
{ const at = w => { const i = ORDER.indexOf(w.id); return i < 0 ? 99 : i; }, was = new Map(WORK.map((w, i) => [w, i])); WORK.sort((a, b) => at(a) - at(b) || was.get(a) - was.get(b)); }

/* data.js names the original pictures. The site shows the same pictures in a lighter format. */
{ const lite = s => s && s.replace(/^(assets\/(?:work|covers)\/.+)\.jpg$/, "$1.webp"); WORK.forEach(w => ["image", "shot", "cover"].forEach(k => { if (w[k]) w[k] = lite(w[k]); }));
  const web = s => s && s.replace(/\.png$/, ".webp"); Object.values(LOGOS).forEach(l => { l.src = web(l.src); if (l.srcDark) l.srcDark = web(l.srcDark); }); Object.keys(TOOL_ICONS).forEach(k => { TOOL_ICONS[k] = web(TOOL_ICONS[k]); }); }

const SHORT = {
  troovy: "Every kids-first food brand together earns ₹150 to 300 Cr, so kids alone cannot get Troovy there. I sized the market, read the ads and channels, and set out five moves and the next launches.",
  snuglet: "Parents are not buying three hours of childcare. They are buying permission to walk out of the door. The plan covers positioning, voice, three campaigns, four Bengaluru localities and the first 90 days.",
  district: "I audited the live app across Gurugram and mapped the seven stages a store passes through before a shopper can decide. The plan is a 90-day pilot in one city, with a control and two treatments.",
  phab: "I captured every live ad from Phab and four rivals, tagged each by angle, concept and variant, and built a naming system so the ad account can learn which argument sells.",
  sasta: "I set every app to the same PIN code and priced the same basket in ten cities, 1,485 prices by hand. The site answers who is cheapest, shelf by shelf and city by city.",
  secondfit: "A WhatsApp capture at the till, a Fit ID that sizes a customer once and remembers it, and early access to drops in place of another discount.",
  kuku: "Four fifths of microdrama installs are bought. I rebuilt the plan around the event the spend optimises for, and moved the bid from signups to retained payers.",
  wakefit: "I reconciled the FY26 filings, verified capex per owned store at ₹26.4 lakh, and made the case for gating owned stores in favour of a multi-brand network 10.8 times the size.",
  brewcontent: "97% of traffic was direct, so nobody was discovering it. I repositioned the product around the job buyers already have, and chose sales-led outbound that gives something first.",
  zoomies: "I counted the shelf: 22 listings, 26 Blinkit pincodes, 30 Zepto stores. Stock was the constraint, not demand, so the plan fixes fill rate before it buys more traffic.",
  wondergifts: "I opened all 43 profiles on the list, cut five on brand safety and scored the rest. Each box carries a letter about its owner’s life, which is a better reason to post.",
  sova: "Sova sells a ₹4,000 gut test, then nothing for three weeks. The plan sets one price on every test, attaches a supplement to every report, and takes small packs to chemists.",
  hydration: "I sized a ₹165.7 Cr annual margin unlock across 2,443 dark stores, then wrote the 13-week plan to capture it, one physical constraint at a time.",
  subko: "I mapped the full catalogue against what performs on the channel, picked five SKUs, staged them across three cities, and set the volume below which entry destroys value.",
  nyod: "The product was not the problem. Visibility, acquisition cost and repeat were. The weekly model behind the diagnosis runs base, bull and bear cases with a cash view.",
  proteinpantry: "I sold five frozen products from a street stall, took ₹2,350 in two hours and logged every objection. Then I ran 143 shelf checks and wrote the growth plan.",
  mittalu: "Rod earns about 3% gross margin, and the open market stops at 2,500 tonnes a month. I compared ten product lines, chose overhead conductors, and wrote the plant, sales and risk plan around them.",
  guardian: "Spend, return, cost per purchase and creative results for five brands in one place, with rules that say what to scale, pause or refresh. The creatives are real ads. The performance figures are mock data, for demonstration.",
  frnd: "Revenue grew 88% while thousands of live ads kept new users coming. The plan turns one good call into a habit, from the first day to the win-back message.",
  goat: "I walked the whole store on a phone, from homepage to checkout. Each fix comes with a screenshot and a mock-up: clearer pack prices, a cart that sells up, and a plan that is the cheapest way to eat.",
  nova: "I ran the same five searches in two cities on every app. Ads, range, listings and pack prices each lose shoppers who have never heard of the brand. There is a fix for each, and a 90-day plan.",
  barosi: "I checked eight storefronts, read every live ad and the founders’ own interviews. The plan has two views: the brand’s own store, and the categories and channels it rents. No revenue is estimated.",
  zepto: "How I would run Meta and Google campaigns for Zepto’s brand partners: a ten-minute check each morning, a fixed order for finding the fault, and one number that brands can trust."
};

/* The four numbers, each with four parts. */
const NUMBERS = [
  { tab: "Revenue", n: "₹12 Cr", t: "Group revenue in one financial year, up from ₹7 Cr.", p: ["Bids and pricing led across six entities", "Three times as many bids entered", "Win rate up from 15% to 25%", "A price model built from past awards"] },
  { tab: "Procurement", n: "₹117 Cr", t: "Material sourced for an industrial group’s plants.", p: ["1,700+ purchase requisitions", "India, China, Turkey, Germany, Dubai, Ghana and South Africa", "3 to 7% under the last price paid", "15+ new vendors developed"] },
  { tab: "Ad return", n: "4.5x", t: "Return on ad spend, on a brand I paid for myself.", p: ["₹90 to win a customer", "Meta ads I set up and ran", "A Shopify store built to check out fast", "Prices from ₹39 to ₹499"] },
  { tab: "Delivery", n: "40%", t: "Fewer delivery delays, from one dashboard.", p: ["Every order tracked in one place", "50+ vendors", "150 to 200 dispatches a month", "12+ product categories"] }
];
