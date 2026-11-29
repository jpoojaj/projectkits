/* ProjectKits store settings. This is the ONLY file you need to edit to turn on payments.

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
    "online-retail":          { name: "Online Retail II Sales Analytics",  price: 1099, links: { kit: "", doubt: "", report: "", both: "", page: "" } },
    "supplychain-iq":         { name: "SupplyChain IQ",                    price: 1099, links: { kit: "", doubt: "", report: "", both: "", page: "" } },
    "travel-loft":            { name: "Travel Loft",                       price: 1099, links: { kit: "", doubt: "", report: "", both: "", page: "" } },
    "empowerher":             { name: "EmpowerHER",                        price: 1099, links: { kit: "", doubt: "", report: "", both: "", page: "" } },
    "bizbrain-ai":            { name: "BizBrain AI",                       price: 1299, links: { kit: "", doubt: "", report: "", both: "", page: "" } },
    "ai-job-assistant":       { name: "AI Job Application Assistant",      price: 1299, links: { kit: "", doubt: "", report: "", both: "", page: "" } },
    "fraudscope-kit":         { name: "FraudScope: Banking Fraud Investigation", price: 1499, links: { kit: "", doubt: "", report: "", both: "", page: "" } },
    "transaction-monitoring": { name: "Real-Time Transaction Monitoring",  price: 1499, links: { kit: "", doubt: "", report: "", both: "", page: "" } },
    "heart-disease":          { name: "Heart Disease Prediction System",   price: 1499, links: { kit: "", doubt: "", report: "", both: "", page: "" } },
    "bundle-starter":         { name: "Starter Bundle",                    price: 3499, links: { kit: "" } },
    "bundle-everything":      { name: "Everything Bundle",                 price: 6999, links: { kit: "" } }
  }
};
