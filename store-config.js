/* NOTE: the links below currently open the ProjectKits Order Form (Google Form) with the kit and add-ons already ticked. Replace any of them with a payment link when payments open.

   ProjectKits store settings. This is the ONLY file you need to edit to turn on payments.

   HOW TO USE
   1. Create a Razorpay Payment Link or Payment Page for a kit.
   2. Paste its URL between the quotes next to that kit below (example: "https://rzp.io/l/abc123").
   3. Save. The "Buy now" button on that kit page starts opening your Razorpay page.

   While a link is empty (""), the button does NOT take any money. It only says "Payments opening soon".

   Each kit has these link slots. Make the amount on each Razorpay link match the price shown here:
     kit    = the kit alone
     doubt  = kit + 1:1 doubt session
     report = kit + Report, PPT and review
     both   = kit + both add-ons
     page   = (optional) ONE Razorpay Payment Page where the buyer picks add-ons himself.
              Used for any combination that has no link of its own above.
*/
window.STORE_CONFIG = {
  addons: { doubt: 100, report: 200 },   // add-on prices in rupees
  products: {
    "online-retail":          { name: "Online Retail II Sales Analytics",  price: 1099, links: { kit: "https://tally.so/r/OQ50vg?kits=Online%20Retail%20II%20Sales%20Analytics%20%28Rs%201%2C099%29", doubt: "https://tally.so/r/OQ50vg?kits=Online%20Retail%20II%20Sales%20Analytics%20%28Rs%201%2C099%29&addons=1%3A1%20doubt%20session%2C%2045%20minutes%20%28Rs%20100%2C%20once%20per%20order%29", report: "https://tally.so/r/OQ50vg?kits=Online%20Retail%20II%20Sales%20Analytics%20%28Rs%201%2C099%29&addons=Report%20%2B%20PPT%20%2B%20review%20practice%20%28Rs%20200%29", both: "https://tally.so/r/OQ50vg?kits=Online%20Retail%20II%20Sales%20Analytics%20%28Rs%201%2C099%29&addons=1%3A1%20doubt%20session%2C%2045%20minutes%20%28Rs%20100%2C%20once%20per%20order%29%2C%20Report%20%2B%20PPT%20%2B%20review%20practice%20%28Rs%20200%29", page: "" } },
    "supplychain-iq":         { name: "SupplyChain IQ",                    price: 1099, links: { kit: "https://tally.so/r/OQ50vg?kits=SupplyChain%20IQ%20%28Rs%201%2C099%29", doubt: "https://tally.so/r/OQ50vg?kits=SupplyChain%20IQ%20%28Rs%201%2C099%29&addons=1%3A1%20doubt%20session%2C%2045%20minutes%20%28Rs%20100%2C%20once%20per%20order%29", report: "https://tally.so/r/OQ50vg?kits=SupplyChain%20IQ%20%28Rs%201%2C099%29&addons=Report%20%2B%20PPT%20%2B%20review%20practice%20%28Rs%20200%29", both: "https://tally.so/r/OQ50vg?kits=SupplyChain%20IQ%20%28Rs%201%2C099%29&addons=1%3A1%20doubt%20session%2C%2045%20minutes%20%28Rs%20100%2C%20once%20per%20order%29%2C%20Report%20%2B%20PPT%20%2B%20review%20practice%20%28Rs%20200%29", page: "" } },
    "travel-loft":            { name: "Travel Loft",                       price: 1099, links: { kit: "https://tally.so/r/OQ50vg?kits=Travel%20Loft%20%28Rs%201%2C099%29", doubt: "https://tally.so/r/OQ50vg?kits=Travel%20Loft%20%28Rs%201%2C099%29&addons=1%3A1%20doubt%20session%2C%2045%20minutes%20%28Rs%20100%2C%20once%20per%20order%29", report: "https://tally.so/r/OQ50vg?kits=Travel%20Loft%20%28Rs%201%2C099%29&addons=Report%20%2B%20PPT%20%2B%20review%20practice%20%28Rs%20200%29", both: "https://tally.so/r/OQ50vg?kits=Travel%20Loft%20%28Rs%201%2C099%29&addons=1%3A1%20doubt%20session%2C%2045%20minutes%20%28Rs%20100%2C%20once%20per%20order%29%2C%20Report%20%2B%20PPT%20%2B%20review%20practice%20%28Rs%20200%29", page: "" } },
    "empowerher":             { name: "EmpowerHER",                        price: 1099, links: { kit: "https://tally.so/r/OQ50vg?kits=EmpowerHER%20%28Rs%201%2C099%29", doubt: "https://tally.so/r/OQ50vg?kits=EmpowerHER%20%28Rs%201%2C099%29&addons=1%3A1%20doubt%20session%2C%2045%20minutes%20%28Rs%20100%2C%20once%20per%20order%29", report: "https://tally.so/r/OQ50vg?kits=EmpowerHER%20%28Rs%201%2C099%29&addons=Report%20%2B%20PPT%20%2B%20review%20practice%20%28Rs%20200%29", both: "https://tally.so/r/OQ50vg?kits=EmpowerHER%20%28Rs%201%2C099%29&addons=1%3A1%20doubt%20session%2C%2045%20minutes%20%28Rs%20100%2C%20once%20per%20order%29%2C%20Report%20%2B%20PPT%20%2B%20review%20practice%20%28Rs%20200%29", page: "" } },
    "bizbrain-ai":            { name: "BizBrain AI",                       price: 1299, links: { kit: "https://tally.so/r/OQ50vg?kits=BizBrain%20AI%20%28Rs%201%2C299%29", doubt: "https://tally.so/r/OQ50vg?kits=BizBrain%20AI%20%28Rs%201%2C299%29&addons=1%3A1%20doubt%20session%2C%2045%20minutes%20%28Rs%20100%2C%20once%20per%20order%29", report: "https://tally.so/r/OQ50vg?kits=BizBrain%20AI%20%28Rs%201%2C299%29&addons=Report%20%2B%20PPT%20%2B%20review%20practice%20%28Rs%20200%29", both: "https://tally.so/r/OQ50vg?kits=BizBrain%20AI%20%28Rs%201%2C299%29&addons=1%3A1%20doubt%20session%2C%2045%20minutes%20%28Rs%20100%2C%20once%20per%20order%29%2C%20Report%20%2B%20PPT%20%2B%20review%20practice%20%28Rs%20200%29", page: "" } },
    "ai-job-assistant":       { name: "AI Job Application Assistant",      price: 1299, links: { kit: "https://tally.so/r/OQ50vg?kits=AI%20Job%20Application%20Assistant%20%28Rs%201%2C299%29", doubt: "https://tally.so/r/OQ50vg?kits=AI%20Job%20Application%20Assistant%20%28Rs%201%2C299%29&addons=1%3A1%20doubt%20session%2C%2045%20minutes%20%28Rs%20100%2C%20once%20per%20order%29", report: "https://tally.so/r/OQ50vg?kits=AI%20Job%20Application%20Assistant%20%28Rs%201%2C299%29&addons=Report%20%2B%20PPT%20%2B%20review%20practice%20%28Rs%20200%29", both: "https://tally.so/r/OQ50vg?kits=AI%20Job%20Application%20Assistant%20%28Rs%201%2C299%29&addons=1%3A1%20doubt%20session%2C%2045%20minutes%20%28Rs%20100%2C%20once%20per%20order%29%2C%20Report%20%2B%20PPT%20%2B%20review%20practice%20%28Rs%20200%29", page: "" } },
    "fraudscope-kit":         { name: "FraudScope: Banking Fraud Investigation", price: 1499, links: { kit: "https://tally.so/r/OQ50vg?kits=FraudScope%3A%20Banking%20Fraud%20Investigation%20%28Rs%201%2C499%29", doubt: "https://tally.so/r/OQ50vg?kits=FraudScope%3A%20Banking%20Fraud%20Investigation%20%28Rs%201%2C499%29&addons=1%3A1%20doubt%20session%2C%2045%20minutes%20%28Rs%20100%2C%20once%20per%20order%29", report: "https://tally.so/r/OQ50vg?kits=FraudScope%3A%20Banking%20Fraud%20Investigation%20%28Rs%201%2C499%29&addons=Report%20%2B%20PPT%20%2B%20review%20practice%20%28Rs%20200%29", both: "https://tally.so/r/OQ50vg?kits=FraudScope%3A%20Banking%20Fraud%20Investigation%20%28Rs%201%2C499%29&addons=1%3A1%20doubt%20session%2C%2045%20minutes%20%28Rs%20100%2C%20once%20per%20order%29%2C%20Report%20%2B%20PPT%20%2B%20review%20practice%20%28Rs%20200%29", page: "" } },
    "transaction-monitoring": { name: "Real-Time Transaction Monitoring",  price: 1499, links: { kit: "https://tally.so/r/OQ50vg?kits=Real-Time%20Transaction%20Monitoring%20%28Rs%201%2C499%29", doubt: "https://tally.so/r/OQ50vg?kits=Real-Time%20Transaction%20Monitoring%20%28Rs%201%2C499%29&addons=1%3A1%20doubt%20session%2C%2045%20minutes%20%28Rs%20100%2C%20once%20per%20order%29", report: "https://tally.so/r/OQ50vg?kits=Real-Time%20Transaction%20Monitoring%20%28Rs%201%2C499%29&addons=Report%20%2B%20PPT%20%2B%20review%20practice%20%28Rs%20200%29", both: "https://tally.so/r/OQ50vg?kits=Real-Time%20Transaction%20Monitoring%20%28Rs%201%2C499%29&addons=1%3A1%20doubt%20session%2C%2045%20minutes%20%28Rs%20100%2C%20once%20per%20order%29%2C%20Report%20%2B%20PPT%20%2B%20review%20practice%20%28Rs%20200%29", page: "" } },
    "heart-disease":          { name: "Heart Disease Prediction System",   price: 1499, links: { kit: "https://tally.so/r/OQ50vg?kits=Heart%20Disease%20Prediction%20System%20%28Rs%201%2C499%29", doubt: "https://tally.so/r/OQ50vg?kits=Heart%20Disease%20Prediction%20System%20%28Rs%201%2C499%29&addons=1%3A1%20doubt%20session%2C%2045%20minutes%20%28Rs%20100%2C%20once%20per%20order%29", report: "https://tally.so/r/OQ50vg?kits=Heart%20Disease%20Prediction%20System%20%28Rs%201%2C499%29&addons=Report%20%2B%20PPT%20%2B%20review%20practice%20%28Rs%20200%29", both: "https://tally.so/r/OQ50vg?kits=Heart%20Disease%20Prediction%20System%20%28Rs%201%2C499%29&addons=1%3A1%20doubt%20session%2C%2045%20minutes%20%28Rs%20100%2C%20once%20per%20order%29%2C%20Report%20%2B%20PPT%20%2B%20review%20practice%20%28Rs%20200%29", page: "" } },
    "bundle-starter":         { name: "Starter Bundle",                    price: 3499, links: { kit: "https://tally.so/r/OQ50vg?kits=Starter%20Bundle%2C%204%20starter%20kits%20%28Rs%203%2C499%29" } },
    "bundle-everything":      { name: "Everything Bundle",                 price: 6999, links: { kit: "https://tally.so/r/OQ50vg?kits=Everything%20Bundle%2C%20all%209%20kits%20%28Rs%206%2C999%29" } }
  }
};

/* BUILD YOUR OWN BUNDLE (homepage). Change the discount tiers, the cap or the form link here.
   tiers: the highest "min" that the number of ticked kits reaches is used (percent off the sum of kit prices).
   cap: the bundle total is never above this (the Everything Bundle price).
   labels: the kit names passed to the order form (it shows them as the selected kits). */
window.STORE_CONFIG.builder = {
  tiers: [ { min: 2, pct: 10 }, { min: 3, pct: 15 }, { min: 4, pct: 20 } ],
  cap: 6999,
  formUrl: "https://tally.so/r/OQ50vg",
  kitField: "kits",
  labels: {
    "online-retail": "Online Retail II Sales Analytics (Rs 1,099)",
    "supplychain-iq": "SupplyChain IQ (Rs 1,099)",
    "travel-loft": "Travel Loft (Rs 1,099)",
    "empowerher": "EmpowerHER (Rs 1,099)",
    "bizbrain-ai": "BizBrain AI (Rs 1,299)",
    "ai-job-assistant": "AI Job Application Assistant (Rs 1,299)",
    "fraudscope-kit": "FraudScope: Banking Fraud Investigation (Rs 1,499)",
    "transaction-monitoring": "Real-Time Transaction Monitoring (Rs 1,499)",
    "heart-disease": "Heart Disease Prediction System (Rs 1,499)"
  }
};
