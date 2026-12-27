/* CONTENT for the main page. Projects, logos, tools, roles and the five questions. */
/* The six strands of work. They drive the rotating hero line,
   the index filters and the role picker. Keep the labels short. */
const PILLARS = [
  { k:"Marketing" }, { k:"Category" }, { k:"E-com & Q-com" },
  { k:"Growth" }, { k:"Strategy" }, { k:"Demand Gen" },
  { k:"Product Marketing" }
];

/* Brand marks, from assets/logos. inv:true for white-on-transparent marks. */
const LOGOS = {
  troovy:{src:"assets/logos/troovy.png"}, snuglet:{src:"assets/logos/snuglet.svg"},
  blinkit:{src:"assets/logos/blinkit.png"},
  brewcontent:{src:"assets/logos/brewcontent.svg"},
  district:{src:"assets/logos/district.png",dk:true},
  jiomart:{src:"assets/logos/jiomart.png",srcDark:"assets/logos/jiomart-dark.png"},
  kuku:{src:"assets/logos/kuku.png",srcDark:"assets/logos/kuku-dark.png"},
  nyod:{src:"assets/logos/nyod.png",inv:true},
  phab:{src:"assets/logos/phab.png"},
  proteinpantry:{src:"assets/logos/proteinpantry.png"},
  snitch:{src:"assets/logos/snitch.png",dk:true},
  sova:{src:"assets/logos/sova.png",srcDark:"assets/logos/sova-dark.png"},
  subko:{src:"assets/logos/subko.png",dk:true},
  wakefit:{src:"assets/logos/wakefit.png",srcDark:"assets/logos/wakefit-dark.png"},
  wondergifts:{src:"assets/logos/wondergifts.png",srcDark:"assets/logos/wondergifts-dark.png"},
  zoomies:{src:"assets/logos/zoomies.png",inv:true},
  mittalu:{src:"assets/logos/mittalu.png"},
  bellavita:{src:"assets/logos/bellavita.png"},
  bevzilla:{src:"assets/logos/bevzilla.png"},
  thrive:{src:"assets/logos/thrive.png"},
  gnc:{src:"assets/logos/gnc.png"},
  sleepycat:{src:"assets/logos/sleepycat.png"},
  nova:{src:"assets/logos/nova.png"},
  zepto:{src:"assets/logos/zepto.png"},
  goat:{src:"assets/logos/goat-ink.png"},
  barosi:{src:"assets/logos/barosi.png"},
  frnd:{src:"assets/logos/frnd.png"}
};

/* Tool marks, from assets/tools. A tool with no entry shows a lettermark. */
const TOOL_ICONS = {
  "Advanced Excel":"assets/tools/excel.svg",
  "YouTube Ads":"assets/tools/youtube.svg",
  "PowerPoint":"assets/tools/powerpoint.svg",
  "Meta Ads Manager":"assets/tools/meta.svg",
  "Meta Business Suite":"assets/tools/meta.svg",
  "Google Ads":"assets/tools/google-ads.svg",
  "Shopify":"assets/tools/shopify.svg",
  "Figma":"assets/tools/figma.svg",
  "Canva":"assets/tools/canva.svg",
  "Claude Code":"assets/tools/claude.svg",
  "SQL":"assets/tools/sql.svg",
  "Python":"assets/tools/python.svg",
  "Google Analytics 4":"assets/tools/google-analytics.svg",
  "Looker Studio":"assets/tools/looker.svg",
  "WhatsApp Business API":"assets/tools/whatsapp.svg",
  "SAP":"assets/tools/sap.svg",
  "Notion":"assets/tools/notion.svg",
  "Google Tag Manager":"assets/tools/gtm.svg",
  "Google Merchant Center":"assets/tools/merchant.svg",
  "Google Trends":"assets/tools/gtrends.png",
  "Amazon Ads":"assets/tools/amazon.svg",
  "Amazon Seller Central":"assets/tools/amazon.svg",
  "Mixpanel":"assets/tools/mixpanel.svg",
  "Amplitude":"assets/tools/amplitude.svg",
  "HubSpot CRM":"assets/tools/hubspot.svg",
  "Salesforce":"assets/tools/salesforce.svg",
  "Zoho CRM":"assets/tools/zoho.svg",
  "Hotjar":"assets/tools/hotjar.svg",
  "VWO":"assets/tools/vwo.svg",
  "Semrush":"assets/tools/semrush.svg",
  "Similarweb":"assets/tools/similarweb.svg",
  "Power BI":"assets/tools/powerbi.svg",
  "Tableau":"assets/tools/tableau.svg",
  "BigQuery":"assets/tools/bigquery.svg",
  "Microsoft Dynamics 365":"assets/tools/dynamics.svg",
  "Microsoft Clarity":"assets/tools/clarity.png",
  "Flipkart Seller Hub":"assets/tools/flipkart.png",
  "Blinkit, Zepto, Instamart seller portals":"assets/tools/blinkit.png",
  "Klaviyo":"assets/tools/klaviyo.png",
  "AppsFlyer":"assets/tools/appsflyer.png",
  "CleverTap":"assets/tools/clevertap.png",
  "MoEngage":"assets/tools/moengage.png",
  "WebEngage":"assets/tools/webengage.png",
  "Ahrefs":"assets/tools/ahrefs.png",
  "Sprout Social":"assets/tools/sproutsocial.png",
  "Shiprocket":"assets/tools/shiprocket.png",
  "Unicommerce":"assets/tools/unicommerce.svg",
  "GeM portal":"assets/tools/gem.svg"
};

const TOOLS = [
  "Advanced Excel","PowerPoint","Meta Ads Manager","Meta Business Suite","Google Ads","Shopify",
  "Microsoft Dynamics 365","SAP","GeM portal","Figma","Canva","Claude Code","Notion",
  "SQL","Python","BigQuery","Google Analytics 4","Looker Studio","Power BI","Tableau",
  "Google Tag Manager","Google Trends","Google Merchant Center","Microsoft Clarity","Hotjar","VWO",
  "YouTube Ads","Amazon Ads","Amazon Seller Central","Flipkart Seller Hub","Blinkit, Zepto, Instamart seller portals",
  "Shiprocket","Unicommerce","WhatsApp Business API","CleverTap","MoEngage","WebEngage","Klaviyo",
  "AppsFlyer","Mixpanel","Amplitude","HubSpot CRM","Salesforce","Zoho CRM",
  "Semrush","Ahrefs","Similarweb","Sprout Social"
];

/* ALL INDEPENDENT WORK. One list feeds the carousel, the index,
   the filter counts, the logo row and the cards.
   status: "live" (has a url), "progress", "done".
   featured:true puts it in the carousel. image: the card picture. */
const WORK = [
  { id:"mittalu", featured:true, status:"live", type:"Live study", brand:"Mittalu", logo:"mittalu", tone:"#FBE7EA", acc:"#5A0A1C", url:"https://mittalu-forward-integration-plan.netlify.app/", tags:["Strategy","Growth"], image:"assets/work/mittalu.jpg", shot:"assets/work/mittalu-shot.jpg", kicker:"Five-year growth plan, Founder’s Office", title:"A five-year plan to turn aluminium rod into grid-grade conductors.", stats:[["10","product lines compared before choosing one"],["16.1%","project IRR on a ₹124 Cr plant"],["3% → 9.6%","gross margin, rod today against the new line in year three"]] },

  { id:"guardian", featured:true, status:"live", type:"Live dashboard", brand:"One Guardian", logo:"bellavita", logos:["bellavita","bevzilla","thrive","gnc","sleepycat"], tone:"#ECE9FB", acc:"#1B1452", url:"https://performance-dashboard-one.netlify.app/", tags:["Growth","Marketing","E-com & Q-com"], image:"assets/work/guardian.jpg", shot:"assets/work/guardian-shot.jpg", kicker:"Performance dashboard, Meta and Google", title:"One performance dashboard for five D2C brands, across Meta and Google.", stats:[["5","brands: Bellavita, Bevzilla, The ThriveCo, GNC and SleepyCat"],["7","views, from the overview down to a single creative"],["2","ad platforms, read separately or blended"]] },

  { id:"zoomies", brand:"Zoomies", logo:"zoomies", tone:"#E6F0F7", acc:"#0F3A5C", status:"live", featured:true,
    url:"https://zoomies-category-preetam.netlify.app/", type:"Live study", tags:["Category","E-com & Q-com","Strategy"],
    image:"assets/work/zoomies.jpg", shot:"assets/work/zoomies-shot.jpg", kicker:"Live study · Category, pet food",
    title:"Back the winners, keep shelves full, and show the proof.",
    q:"Back the winners, keep shelves full, and show the proof.",
    a:"I counted the shelf instead of reading the deck: 22 live listings, 45 pack options, 26 Blinkit pincodes and 30 Zepto stores. Availability, not demand, was the binding constraint, with 29% of Blinkit listings in stock and the brand absent from the top 12 in all 26 pincodes. The plan concentrates spend behind the one line already carrying 43% of visible Amazon demand and fixes fill rate before it buys more traffic.",
    stats:[["29%","of Blinkit listings in stock across 26 pincodes"],["43%","of visible Amazon demand from one line"],["0 of 26","pincodes with a top-12 Blinkit placement"]] },

  { id:"frnd", featured:true, status:"live", type:"Live study", brand:"FRND", logo:"frnd", tone:"#FFE3EE", acc:"#8E0F45", url:"https://frnd-retention-strategy.netlify.app/", tags:["Growth","Strategy","Marketing"], image:"assets/work/frnd.jpg", shot:"assets/work/frnd-shot.jpg", kicker:"Retention-first growth plan, voice app", title:"A retention-first growth plan for the voice app of small-town India.", stats:[["~5,700","live Meta ads carrying new users in"],["~9%","of all-time installs active in a month"],["5","stages, from the first call to win-back"]] },

  { id:"goat", featured:true, status:"live", type:"Live study", brand:"GOAT Life", logo:"goat", tone:"#FFEBD2", acc:"#6B2A06", url:"https://goatlife-d2c.netlify.app/", tags:["E-com & Q-com","Growth","Marketing"], image:"assets/work/goat.jpg", shot:"assets/work/goat-shot.jpg", kicker:"D2C storefront teardown, overnight oats", title:"127K visits a month. Make more of them buy, buy bigger and come back.", stats:[["127K","store visits a month, estimated by Similarweb"],["₹0","saved today by subscribing instead of buying once"],["21","listings priced across seven shelves"]] },

  { id:"district", brand:"District by Zomato", logo:"district", tone:"#ECE6F3", acc:"#2A1240", status:"live", featured:true,
    url:"https://sunny-taffy-78ea64.netlify.app/", type:"Live study", tags:["Category","E-com & Q-com","Strategy"],
    image:"assets/work/district.jpg", shot:"assets/work/district-shot.jpg", kicker:"Live study · Category, Electronics",
    title:"A category plan for Electronics on District Stores.",
    q:"A category plan for Electronics on District Stores.",
    a:"I audited the live app across Gurugram, mapped the seven stages a store passes through to become decision-ready, and designed a 90-day one-city pilot with a control and two treatments.",
    stats:[["7 stages","store readiness, listed to decision-ready"],["90 days","pilot design, control plus two treatments"],["1 city","every screen captured on the live app"]] },

  { id:"nova", featured:true, status:"live", type:"Live study", brand:"Nova Nova", logo:"nova", tone:"#ECE4FA", acc:"#2C1A56", url:"https://nova-nova.netlify.app/", tags:["E-com & Q-com","Category","Growth"], image:"assets/work/nova.jpg", shot:"assets/work/nova-shot.jpg", kicker:"Key account plan, chocolate snacks", title:"Shoppers who know Nova Nova find it. Everyone else does not.", stats:[["0 of 6","apps show it for “chocolate gift box”"],["21 vs 6","packs listed on Blinkit and on Instamart, same city"],["29","packs checked across seven channels"]] },

  { id:"phab", brand:"Phab", logo:"phab", tone:"#E3E8F5", acc:"#1E2E7A", status:"live", featured:true,
    url:"https://phab-creative-teardown.netlify.app/", type:"Live study", tags:["Marketing","Growth"],
    image:"assets/work/phab.jpg", shot:"assets/work/phab-shot.jpg", kicker:"Live study · Meta Ad Library snapshot",
    title:"A tagged teardown of 210 live Meta ads across five protein brands.",
    q:"A tagged teardown of 210 live Meta ads across five protein brands.",
    a:"I captured every live ad from the Meta Ad Library, sorted them by angle, concept and variant, and built a naming system that lets the ad account learn which argument actually sells.",
    stats:[["210","live ads captured and tagged"],["5 brands","Phab and its four closest competitors"],["3 axes","angle, concept and variant on every ad"]] },

  { id:"proteinpantry", brand:"Protein Pantry", logo:"proteinpantry", tone:"#EEF0E6", acc:"#7A2A10", status:"live", featured:true,
    url:"https://protein-pantry.netlify.app/", type:"Live study", tags:["Growth","Marketing","E-com & Q-com","Category"],
    image:"assets/work/proteinpantry.jpg", shot:"assets/work/proteinpantry-shot.jpg", kicker:"Live study · Outside-in growth audit",
    title:"I sold the range myself, then audited the brand from the outside in.",
    q:"I sold the range myself, then audited the brand from the outside in.",
    a:"I carried five frozen SKUs to a street stall and took ₹2,350 in two hours, logging every objection at the point of sale. Then I did the desk half properly: 143 shelf checks across Blinkit, Flipkart Minutes and FirstClub, 44 products benchmarked and 22 live Meta ads reviewed, and wrote the growth plan that fell out of it.",
    stats:[["143","shelf checks across three platforms"],["44","products benchmarked on price and protein"],["22","live Meta ads reviewed for the creative read"]] },

  { id:"barosi", featured:true, status:"live", type:"Live study", brand:"Barosi", logo:"barosi", tone:"#FFF0C2", acc:"#3A180C", url:"https://barosi-category-growth.netlify.app/", tags:["Category","E-com & Q-com","Growth"], image:"assets/work/barosi.jpg", shot:"assets/work/barosi-shot.jpg", kicker:"Growth and key accounts audit, dairy", title:"Barosi built ₹180 Cr on rented shelves. How to earn more from each one.", stats:[["8","storefronts checked, product by product"],["122","live Meta ads read and coded"],["₹1,028","gap between apps on the same 5 litre tin"]] },

  { id:"brewcontent", brand:"Brewcontent", logo:"brewcontent", tone:"#EFE8FB", acc:"#4A1D86", status:"live", featured:true,
    url:"https://brewcontent-growth-strategy.netlify.app/", type:"Live study", tags:["Demand Gen","Product Marketing","Growth"],
    image:"assets/work/brewcontent.jpg", shot:"assets/work/brewcontent-shot.jpg", kicker:"Live study · B2B SaaS, demand and positioning",
    title:"A demand engine for a seed-stage SaaS with no inbound and no proof.",
    q:"A demand engine for a seed-stage SaaS with no inbound and no proof.",
    a:"97% of traffic was direct, which means nobody was discovering it. The product was fine; the category it sold into was one nobody searches for. I repositioned it against the job buyers actually have, chose a sales-led, product-assisted motion with give-first outbound to agencies and D2C brands, and set a month-6 bar: 20 design partners, six named case studies and a known CAC and payback for every channel.",
    stats:[["97%","of traffic direct, so no discovery engine at all"],["~158","unique people a month behind 1,080 visits"],["20","design partners as the month-6 proof bar"]] },

  { id:"secondfit", brand:"Snitch", logo:"snitch", tone:"#ECEBE5", acc:"#1C1C19", status:"live", featured:true,
    url:"https://snitch-retention-strategy.netlify.app/", type:"Live study", tags:["Growth","Marketing"],
    image:"assets/work/snitch.jpg", shot:"assets/work/snitch-shot.jpg", kicker:"Live study · Retention plan",
    title:"A retention plan for turning store walk-ins into second orders.",
    q:"A retention plan for turning store walk-ins into second orders.",
    a:"A WhatsApp capture at the till, a Fit ID that sizes a customer once and remembers it, and an early-access ladder that replaces discount-led loyalty.",
    stats:[["1 fit","sized once at the till, reused every order"],["WhatsApp","where the second order actually happens"],["Access","early drops instead of another discount"]] },

  { id:"zepto", featured:true, status:"live", type:"Live study", brand:"Zepto", logo:"zepto", tone:"#F1E3FB", acc:"#2A0650", url:"https://zepto-growth.netlify.app/", tags:["Growth","E-com & Q-com","Demand Gen"], image:"assets/work/zepto.jpg", shot:"assets/work/zepto-shot.jpg", kicker:"Ads playbook for brand partners", title:"Most lost ad return is lost after the auction.", stats:[["6","steps between an ad and an order where money leaks"],["31%","of planned revenue lost in the worked example"],["10 min","daily check that catches the leaks"]] },

  { id:"troovy", brand:"Troovy", logo:"troovy", tone:"#FFE4F1", acc:"#7A0A4C", status:"doc", featured:true, url:"", type:"Growth strategy", tags:["Strategy","Growth","Category"],
    image:"assets/work/troovy.jpg", cover:"assets/covers/troovy.jpg", kicker:"Founder’s Office diagnosis · 10 pages",
    title:"₹6.1 Cr to ₹100 Cr: what it takes for a kids’ food brand.",
    stats:[["₹2.66","spent for every ₹1 earned in FY25"],["55%","of ₹100 Cr has to come from shoppers not buying only for a child"],["5","moves, each with one number to watch"]],
    docs:[{label:"Diagnosis and strategy", file:"assets/docs/Troovy-Founders-Office-Diagnosis-and-Strategy.pdf", kind:"PDF"}] },
  { id:"snuglet", brand:"Snuglet", logo:"snuglet", tone:"#FFE9D6", acc:"#7A3200", status:"doc", featured:true, url:"", type:"Brand plan", tags:["Marketing","Brand","Growth"],
    image:"assets/work/snuglet.jpg", cover:"assets/covers/snuglet.jpg", kicker:"Brand Lead plan · 10 pages",
    title:"Make leaving feel safe: a brand plan for nannies on demand.",
    stats:[["85%","of reel views came from three reels"],["3","flagship campaigns under one long-running idea"],["90 days","of plan, starting with proof parents can see"]],
    docs:[{label:"Brand plan", file:"assets/docs/Snuglet-Brand-Lead-Plan.pdf", kind:"PDF"}] },
  { id:"sasta", brand:"Sasta Kaun?", logo:"jiomart", tone:"#FFF1B8", acc:"#3A2A00", status:"live", featured:true,
    url:"https://sasta-kaun-quickcom-competitive-snap.netlify.app/", type:"Live study", tags:["Category","E-com & Q-com"],
    image:"assets/work/sasta.jpg", shot:"assets/work/sasta-shot.jpg", kicker:"Live study · Six apps, ten cities",
    title:"A price study of 28 everyday groceries across six 10-minute apps.",
    q:"A price study of 28 everyday groceries across six 10-minute apps.",
    a:"I set every app to the same PIN code and priced the same basket in ten cities, 1,485 prices in all, then published the shelf-by-shelf and city-by-city answer as a live site.",
    stats:[["1,485","prices checked by hand"],["28 × 6 × 10","items, apps and cities"],["₹100","the same market-rate basket, every time"]] },

  { id:"kuku", brand:"Kuku", logo:"kuku", tone:"#F8E5E2", acc:"#7A1B14", status:"doc", featured:true, url:"", type:"Growth diagnostic", tags:["Growth","Marketing","Strategy"],
    image:"assets/work/kuku.jpg", cover:"assets/covers/kuku.jpg", kicker:"Growth diagnostic · 12 pages",
    title:"A 12-week plan to buy retained payers instead of installs.",
    q:"A 12-week plan to buy retained payers instead of installs.",
    a:"Four fifths of microdrama installs are bought, so I rebuilt the plan around which event the spend optimises for and moved the bid from signups to retained payers.",
    stats:[["80%","of category installs are paid, not organic"],["2.3×","the Android baseline CPI in this category"],["₹26 lakh","Kuku already recovered by cleaning its traffic"]],
    docs:[{label:"Growth diagnostic",file:"assets/docs/Kuku-Buying-Retained-Payers.pdf",kind:"PDF"}] },

  { id:"wakefit", brand:"Wakefit", logo:"wakefit", tone:"#E8E6F6", acc:"#3A2A75", status:"doc", featured:true, url:"", type:"Growth strategy memo", tags:["Strategy","Growth"],
    image:"assets/work/wakefit.jpg", cover:"assets/covers/wakefit.jpg", kicker:"12-month strategy memo · 6 pages",
    title:"A 12-month call on where the next rupee of retail capital should go.",
    q:"A 12-month call on where the next rupee of retail capital should go.",
    a:"I reconciled the FY26 exchange filings, verified capex per owned store at ₹26.4 lakh, and made the case for gating owned-store expansion in favour of a multi-brand network already 10.8 times the size.",
    stats:[["₹26.4L","capex per owned store, RHP-verified"],["1,504","multi-brand outlets already reached"],["10.8×","the owned footprint, at a fraction of the capital"]],
    docs:[{label:"12-month strategy memo",file:"assets/docs/Wakefit-12-Month-Growth-Strategy.pdf",kind:"PDF"}] },

  { id:"wondergifts", brand:"Wondergifts", logo:"wondergifts", tone:"#E6EDF7", acc:"#012C59", status:"doc", featured:true, url:"",
    type:"Celebrity gifting plan", tags:["Marketing","Strategy","Growth"],
    image:"assets/work/wondergifts.jpg", cover:"assets/covers/wondergifts.jpg", kicker:"Celebrity gifting plan \u00b7 10 pages",
    title:"Every box holds a letter written in the language of its owner’s life.",
    q:"Every box holds a letter written in the language of its owner’s life.",
    a:"The agency’s deal buys one story, posted only if the celebrity feels like it, so the box has to be about her rather than about us. I opened all 43 profiles on the list in a day, cut five on brand safety and scored the rest, then wrote two ready-to-shoot scripts: a classified mission brief for a soap lead five years married with twin toddlers, and an offer letter for an ex-Google engineer who bet on herself. Same retainer, same single story, a better reason to post.",
    stats:[["43 → 15","profiles opened, scored and cut to a roster"],["5 cut","on brand safety before anything else"],["15 letters","one per life, each timed to a real milestone"]],
    docs:[{label:"Celebrity gifting plan",file:"assets/docs/Wondergifts-Celebrity-Gifting-Plan.pdf",kind:"PDF"},
          {label:"The brief I was given",file:"assets/docs/Wondergifts-Assignment-Brief.docx",kind:"DOCX"},
          {label:"The agency's media plan",file:"assets/docs/Wondergifts-x-GMH-Plan.xlsx",kind:"XLSX"}] },

  { id:"sova", brand:"Sova Health", logo:"sova", tone:"#E3F2E9", acc:"#133026", status:"live", featured:true,
    url:"https://sova-category-plan.netlify.app/", type:"Live study", tags:["Category","E-com & Q-com","Growth","Marketing"],
    image:"assets/work/sova.jpg", shot:"assets/work/sova-shot.jpg", kicker:"Live study \u00b7 Category, gut health",
    title:"Tests bring people in. Supplements have to pay the bills.",
    q:"Tests bring people in. Supplements have to pay the bills.",
    a:"Sova sells a \u20b94,000 gut test, then nothing to buy for the three weeks until the report lands. I read all 26 products, all 69 live Meta ads and both storefronts, and found the same test priced \u20b91,000 apart across two sites and not one ad selling a supplement. The plan puts one price on every test, attaches a supplement to every report, and takes the \u20b999 to \u20b9499 packs onto chemist shelves where pharma already owns 90% of a \u20b92,070 Cr category.",
    stats:[["69 ads","live on Meta. None of them sells a supplement"],["\u20b91,000","gap on the same test across two Sova sites"],["90%","of a \u20b92,070 Cr probiotics market held by pharma"]] },

  { id:"hydration", brand:"Blinkit", logo:"blinkit", tone:"#FBF1CF", acc:"#4A3B00", status:"doc", featured:true, url:"", type:"Category thesis", tags:["Category","Strategy","E-com & Q-com"],
    image:"assets/work/hydration.jpg", cover:"assets/covers/hydration.jpg", kicker:"Category thesis · 6 pages",
    title:"A Drinks and Juices thesis built on rider payload and cold-chain economics.",
    q:"A Drinks and Juices thesis built on rider payload and cold-chain economics.",
    a:"I sized a ₹165.7 Cr annualised margin unlock across 2,443 dark stores, then wrote the 13-week plan to capture it in three sprints, one physical constraint at a time.",
    stats:[["₹165.7 Cr","annualised margin unlock sized"],["2,443","dark stores in scope"],["13 weeks","three sprints, one constraint each"]],
    docs:[{label:"Category thesis",file:"assets/docs/Blinkit-Drinks-and-Juices-Category-Thesis.pdf",kind:"PDF"}] },

  { id:"subko", brand:"Subko Coffee Roasters", logo:"subko", tone:"#F1E9DE", acc:"#3B2A1A", status:"doc", featured:true, url:"", type:"Strategy report", tags:["Category","E-com & Q-com","Strategy"],
    image:"assets/work/subko.jpg", cover:"assets/covers/subko.jpg", kicker:"Strategy report · 6 pages",
    title:"A quick commerce entry strategy for a specialty coffee roaster.",
    q:"A quick commerce entry strategy for a specialty coffee roaster.",
    a:"I mapped Subko's full catalogue against what performs on the channel, picked five SKUs, staged them across three cities, and set the volume floor below which entry destroys value.",
    stats:[["5 SKUs","two standalone, three bundles"],["3 cities","staged, so each stage earns the next"],["3 lines","catalogue mapped, one judged shelf-ready"]],
    docs:[{label:"Strategy report",file:"assets/docs/Subko-Quick-Commerce-Entry-Strategy.pdf",kind:"PDF"}] },

  { id:"nyod", brand:"NYOD", logo:"nyod", tone:"#1F3B30", acc:"#0B2A1F", status:"doc", featured:true, url:"", type:"Strategic diagnosis", tags:["Marketing","Strategy","Growth"],
    image:"assets/work/nyod.jpg", cover:"assets/covers/nyod.jpg", kicker:"Diagnosis and forecast model · 12 pages",
    title:"A strategic diagnosis and a 52-week forecast model for a functional beverage launch.",
    q:"A strategic diagnosis and a 52-week forecast model for a functional beverage launch.",
    a:"I named visibility, acquisition efficiency and repeat as the real constraints rather than the product, then built a driver-based weekly model with base, bull and bear scenarios and a cash view.",
    stats:[["52 weeks","driver-based rollout, modelled week by week"],["3 scenarios","base, bull and bear on one switch"],["7 sheets","assumptions, engine, rollout, cash, sensitivity"]],
    docs:[{label:"Strategic diagnosis",file:"assets/docs/NYOD-Strategic-Diagnosis.pdf",kind:"PDF"},
          {label:"Weekly forecast model",file:"assets/docs/NYOD-Weekly-Forecast-Model.xlsx",kind:"XLSX"}] }
];
const STATUS={live:"Live site",progress:"In progress",done:"Finished",doc:"Document",soon:"Write-up coming soon"};

const CAPS = [
  { t:"Marketing and brand", items:["Brand positioning and architecture","360 campaign planning","Performance marketing: Meta, Google, YouTube","Creative strategy and testing","Consumer insights and research","Creator and influencer marketing","Content and storytelling","Agency management"] },
  { t:"Category and commercial", items:["Category management","Assortment and selection gaps","Pricing, price ladders and promotions","Margin management","Vendor negotiation: ZOPA, BATNA","Demand forecasting","Category P&L","Sourcing and landed cost"] },
  { t:"E-commerce and quick commerce", items:["Listing and catalog health","Fill rate, availability and POs","Marketplace and q-commerce ads","Key account management","Shopify storefront","Conversion rate optimisation","Fulfilment and logistics","Channel contribution margin"] },
  { t:"Growth, product and strategy", items:["Full-funnel growth: AARRR","Activation and onboarding","Retention, CRM and lifecycle","A/B testing and cohort analysis","CAC, ROAS, LTV and payback","P&L and unit economics","AOP and driver-based forecasting","SQL and dashboards"] }
];

const STC=[["--blue","--blue-s"],["--amber","--amber-s"],["--rose","--rose-s"],["--green","--green-s"],["--violet","--violet-s"]];
const FUNNEL = [
  { n:"01", t:"Acquisition", q:"Where do the right customers come from, at a CAC we can afford?", w:"100%",
    lv:["Channel mix across Meta, Google, creators and platform ads","Creative testing with weekly kill criteria","Audience and ICP definition before spend","Quick commerce search and sponsored placements"],
    mx:["CAC","CPM","CTR","ROAS","Blended CAC"],
    ev:"<b>Where I have done it:</b> a teardown of every live ad from Phab and four rivals, a paid plan for Kuku that bids on retained payers, and Meta and Google campaigns for Zepto’s brand partners." },
  { n:"02", t:"Activation", q:"What is the first moment a customer gets real value?", w:"90%",
    lv:["Landing page and PDP conversion","First-order offers that do not train discounting","Onboarding and first-session design","Bundles that lift the first basket"],
    mx:["Conversion rate","First AOV","Time to value","Add to cart"],
    ev:"<b>Where I have done it:</b> clearer pack prices and a cart that sells up for GOAT Life, a store journey in seven stages for District, and a street stall that sold ₹2,350 of Protein Pantry in two hours." },
  { n:"03", t:"Retention", q:"Why would they come back without being paid to?", w:"80%",
    lv:["Lifecycle journeys on WhatsApp, email and push","Replenishment timing for consumables","Cohort-level diagnosis of drop-off","Availability, because out of stock kills repeat"],
    mx:["D30 repeat","Cohort retention","Churn","Purchase frequency"],
    ev:"<b>Where I have done it:</b> a retention-first plan for FRND, retention levers in the Kuku teardown, repeat government orders at Priyabrat Industries." },
  { n:"04", t:"Revenue", q:"Does each order actually make money?", w:"70%",
    lv:["Price ladders and pack architecture","Margin floors and promo guardrails","Channel-level contribution margin","Cost to serve and working capital"],
    mx:["AOV","Gross margin","CM1, CM2","LTV to CAC","Payback"],
    ev:"<b>Where I have done it:</b> L1 bid pricing on GeM that lifted win rate from 15% to 25%, receivables halved from ₹2 Cr to ₹1 Cr, and the Minus30 and Snitch margin models." },
  { n:"05", t:"Referral", q:"How does one customer bring the next?", w:"60%",
    lv:["Referral loops with a real reason to share","Reviews and ratings on platforms","Creator and community programmes","Brand moments worth talking about"],
    mx:["Referral rate","K-factor","Ratings","NPS"],
    ev:"<b>Where I have done it:</b> a plan for Snuglet where parents bring in parents, one housing society at a time, and a gifting plan for Wondergifts built so each box earns a post." }
];


const GRIPPLY_PHOTOS = {
  booth:  { src:"assets/img/g_booth.webp",  title:"Pop-up day: the full range on one table" },
  poster: { src:"assets/img/g_poster.webp", title:"Launch poster: Better Grip. Better Days." },
  trying: { src:"assets/img/g_try.webp",    title:"Shoppers trying MagSafe wallets and cases" },
  stand:  { src:"assets/img/g_stand.webp",  title:"Hero product: the silicone foldable stand, ₹499" },
  table:  { src:"assets/img/g_table.webp",  title:"Merchandising the table by price point" },
  ad1:    { src:"assets/img/g_ad1.webp",    title:"Walking shoppers through our Instagram demos" },
  ad2:    { src:"assets/img/g_ad2.webp",    title:"Content that did the selling on the floor" },
  pack:   { src:"assets/img/gripply.webp",  title:"Packaging system: cases, wallets and suction pads" }
};
const GRIPPLY_LAYOUT = [
  "poster", "trying",
  {tile:"tag"}, "stand", "table",
  {tile:"stats"}, "ad1", "ad2",
  {tile:"ladder"}, "pack", "booth"
];
const GRIPPLY_WIDE = ["poster"];  /* portrait, needs two rows */
const LADDER=[["Cable protector",39],["Silicone suction pad",69],["MagSafe clear case",199],["iPhone silicone case",249],["MagSafe wallet",349],["MagSafe anti-yellow case",499],["Silicone foldable stand",499]];

/* Tools grouped into three shelves for the stack section. */
const TOOL_SHELVES = [
  { t:"Marketing and commerce", items:["Meta Ads Manager","Meta Business Suite","Google Ads","YouTube Ads","Amazon Ads","Amazon Seller Central","Flipkart Seller Hub","Blinkit, Zepto, Instamart seller portals","Shopify","Shiprocket","Unicommerce","Google Merchant Center","Figma","Canva","Semrush","Ahrefs"] },
  { t:"Analytics and experimentation", items:["Advanced Excel","SQL","Python","BigQuery","Google Analytics 4","Looker Studio","Power BI","Tableau","Google Tag Manager","Google Trends","Microsoft Clarity","Hotjar","VWO","Mixpanel","Amplitude","AppsFlyer","Similarweb"] },
  { t:"CRM, lifecycle and operations", items:["WhatsApp Business API","CleverTap","MoEngage","WebEngage","Klaviyo","HubSpot CRM","Salesforce","Zoho CRM","Sprout Social","Microsoft Dynamics 365","SAP","GeM portal","PowerPoint","Notion","Claude Code"] }
];

const WRITING = [
  { url:"https://www.linkedin.com/posts/preetam-priyabrat_quick-commerce-playbook-ugcPost-7541720732041441280-ffH4/", t:"The Quick Commerce Playbook",
    d:"Six months of tracking prices, stock gaps and availability across PIN codes, condensed into a short guide on how new brands enter, operate and scale." },
  { url:"https://www.linkedin.com/feed/update/urn:li:activity:7541366992868507648/", t:"Ten functions, three hires",
    d:"Why a young consumer brand should build a small team of generalists who understand how demand, assortment and supply work together." },
  { url:"https://www.linkedin.com/feed/update/urn:li:activity:7497869127890563072/", t:"Attribution in India is broken by design",
    d:"The sale runs through WhatsApp, where no pixel fires. Stop asking which channel gets the credit. Switch one off and watch what drops." }
];
