export const glossaryTerms = [
  // ===== FINANCING TERMS =====
  {
    id: 1,
    term: "Amortization",
    category: "Financing",
    definition: "The process of paying off a loan through regular scheduled payments over time. Each payment covers interest owed plus a portion of principal, gradually reducing the loan balance to zero.",
    usage: "Used when discussing how mortgage payments are structured. Example: 'Your 30-year amortization schedule shows you'll pay $X in interest over the life of the loan.'",
    example: "On a $300,000 mortgage at 6.5%, your first payment of $1,896 covers ~$1,625 in interest and only ~$271 in principal. By year 15, the split reverses.",
    relatedTerms: ["Mortgage", "Principal", "Interest", "Loan Balance"]
  },
  {
    id: 2,
    term: "ARM (Adjustable Rate Mortgage)",
    category: "Financing",
    definition: "A mortgage where the interest rate changes periodically based on a market index. Often starts with a lower fixed rate for an initial period (e.g., 5 years), then adjusts annually.",
    usage: "When discussing loan types with buyers who may move or refinance within 5-7 years.",
    example: "'A 5/1 ARM has a fixed rate for 5 years then adjusts annually — you could save $300/month vs. a fixed rate if you're planning to sell in 4 years.'",
    relatedTerms: ["Fixed Rate Mortgage", "Index", "Cap Rate", "Teaser Rate"]
  },
  {
    id: 3,
    term: "Points / Discount Points",
    category: "Financing",
    definition: "Prepaid interest paid at closing to reduce (buy down) the mortgage interest rate. One point = 1% of the loan amount. Each point typically reduces the rate by 0.25%.",
    usage: "When discussing closing costs and rate negotiation. Buyers with long horizons benefit most.",
    example: "'Paying 2 points on your $400,000 loan costs $8,000 upfront but saves you $120/month. Your break-even is about 5.5 years — worthwhile if you're staying long-term.'",
    relatedTerms: ["Interest Rate", "Closing Costs", "Buy-Down", "APR"]
  },
  {
    id: 4,
    term: "Pre-Approval vs. Pre-Qualification",
    category: "Financing",
    definition: "Pre-qualification is an informal estimate of what a buyer might borrow based on self-reported info. Pre-approval is a conditional commitment from a lender after verifying income, assets, and credit — much stronger.",
    usage: "Critical when representing buyers in competitive markets.",
    example: "'Your pre-approval letter carries real weight with sellers — it means your lender has verified your income and credit. Sellers will take your offer seriously over unverified buyers.'",
    relatedTerms: ["Lender", "Credit Score", "DTI", "Underwriting"]
  },
  {
    id: 5,
    term: "DTI (Debt-to-Income Ratio)",
    category: "Financing",
    definition: "The percentage of a borrower's gross monthly income that goes toward monthly debt payments. Lenders use front-end DTI (housing costs only) and back-end DTI (all debts). Conventional loans typically require under 43%.",
    usage: "Explaining why a buyer may need to pay off debt before qualifying for a larger loan.",
    example: "'With $6,000 gross monthly income and $500 in car/student loan payments, your back-end DTI on a $1,500 mortgage would be 33% — well within guidelines.'",
    relatedTerms: ["Pre-Approval", "Underwriting", "Credit", "Loan Qualification"]
  },
  {
    id: 6,
    term: "PMI (Private Mortgage Insurance)",
    category: "Financing",
    definition: "Insurance that protects the LENDER (not the buyer) if the buyer defaults, required on conventional loans with less than 20% down. Costs roughly 0.5%–1.5% of loan amount annually.",
    usage: "Explaining the true cost of a lower down payment to buyers.",
    example: "'On a $350,000 loan, PMI might add $175–$438 per month to your payment until you reach 20% equity. That's roughly $4–5 extra per year — is the smaller down payment worth it?'",
    relatedTerms: ["LTV", "Down Payment", "FHA", "Conventional Loan"]
  },
  {
    id: 7,
    term: "Escrow",
    category: "Financing",
    definition: "A neutral third party (usually the title company in Texas) holds funds or documents until conditions are met. Also refers to the lender's account that collects monthly tax and insurance payments.",
    usage: "Throughout the transaction — for earnest money, closing funds, and ongoing tax/insurance collection by the lender.",
    example: "'Your monthly payment includes $1,800 in P&I plus $400 into escrow for property taxes and insurance — the lender pays those bills from the escrow account when they come due.'",
    relatedTerms: ["Earnest Money", "Title Company", "Closing", "Impound Account"]
  },
  {
    id: 8,
    term: "APR (Annual Percentage Rate)",
    category: "Financing",
    definition: "The true annual cost of borrowing, expressed as a percentage. It includes the interest rate PLUS fees (origination, points, mortgage insurance). APR is always higher than the note rate and required to be disclosed by law.",
    usage: "When helping buyers compare loan offers from different lenders.",
    example: "'Lender A has a 6.5% rate with high fees — APR of 6.85%. Lender B has a 6.6% rate with lower fees — APR of 6.65%. Lender B is actually cheaper over the full loan term.'",
    relatedTerms: ["Interest Rate", "Points", "Closing Costs", "Truth in Lending"]
  },
  {
    id: 9,
    term: "Hard Money Loan",
    category: "Financing",
    definition: "A short-term, asset-based loan from a private lender (not a bank). Based primarily on the property's value rather than the borrower's creditworthiness. High interest rates (10–15%+), used by investors for quick purchases or when traditional financing isn't available.",
    usage: "Commonly used by fix-and-flip investors who need fast closing or cannot qualify for traditional financing.",
    example: "'We can close this distressed property in 10 days with a hard money loan. Yes, it's 12% interest, but we're only holding it 6 months while we renovate — then we refinance or sell.'",
    relatedTerms: ["Bridge Loan", "Fix and Flip", "Private Lender", "LTV"]
  },
  {
    id: 10,
    term: "1031 Exchange",
    category: "Financing",
    definition: "A tax strategy allowing investors to defer capital gains taxes by exchanging one investment property for a like-kind investment property. Must identify replacement property within 45 days, close within 180 days, and use a qualified intermediary.",
    usage: "When helping investor clients sell and reinvest without triggering a massive tax bill.",
    example: "'You bought this rental for $200K, it's now worth $500K. Selling normally means capital gains on $300K. A 1031 exchange lets you roll all proceeds into a new property and defer that tax indefinitely.'",
    relatedTerms: ["Capital Gains", "Investment Property", "Qualified Intermediary", "Depreciation"]
  },

  // ===== CONTRACT TERMS =====
  {
    id: 11,
    term: "Earnest Money",
    category: "Contracts",
    definition: "A good-faith deposit made by the buyer when submitting an offer, held in escrow. Demonstrates serious intent to purchase. Applied to buyer's costs at closing. May be forfeited if buyer defaults without valid contractual reason.",
    usage: "Negotiation tool — higher earnest money shows stronger intent and can help win competitive offers.",
    example: "'In this market, putting down $10,000 vs. the minimum $1,000 tells the seller you're serious and financially capable. It strengthens your offer significantly.'",
    relatedTerms: ["Option Fee", "Escrow", "Closing", "Default"]
  },
  {
    id: 12,
    term: "Option Period / Termination Option",
    category: "Contracts",
    definition: "A Texas-specific provision where the buyer pays a non-refundable 'option fee' to the seller in exchange for the unrestricted right to terminate the contract for any reason during the negotiated period (typically 5-10 days).",
    usage: "Critical for buyers to negotiate — allows time for inspections, lender review, and due diligence without commitment.",
    example: "'We're negotiating a 7-day option period for $200. That gives you time for inspections, to review the HOA docs, and change your mind for any reason — it's your escape hatch.'",
    relatedTerms: ["Earnest Money", "Inspection", "Due Diligence", "TREC Contract"]
  },
  {
    id: 13,
    term: "Contingency",
    category: "Contracts",
    definition: "A condition that must be satisfied for the contract to proceed. If a contingency cannot be met, the buyer can typically terminate and receive their earnest money back. Common types: financing, inspection, appraisal, home sale.",
    usage: "Protecting buyers during the contract period — explaining what each contingency means and when to waive them.",
    example: "'Your financing contingency means if you can't get the loan despite good-faith effort, you can exit and get your earnest money back. In a hot market, sellers may ask you to waive it — understand that risk.'",
    relatedTerms: ["Option Period", "Earnest Money", "Appraisal", "Contract"]
  },
  {
    id: 14,
    term: "Addendum",
    category: "Contracts",
    definition: "A document attached to and made part of a contract that adds, modifies, or clarifies specific terms. In Texas, TREC has standard promulgated addenda for common situations (financing, property condition, back-up contract, etc.).",
    usage: "When the standard contract form doesn't cover a specific situation or when parties agree to special terms.",
    example: "'We'll attach the Addendum for Property Subject to Mandatory Membership in HOA — it gives you the right to review HOA documents during the option period.'",
    relatedTerms: ["Promulgated Forms", "TREC", "Contract", "Amendment"]
  },
  {
    id: 15,
    term: "Amendment",
    category: "Contracts",
    definition: "A written modification to an existing contract, signed by all parties. Used to change closing date, purchase price, or other terms after the contract is executed.",
    usage: "When circumstances change after contract signing — delayed inspections, appraisal issues, extension of closing date.",
    example: "'The buyer's lender needs 5 more days — we'll prepare a TREC Amendment to extend the closing date. Both you and the buyer need to sign today for it to be valid.'",
    relatedTerms: ["Addendum", "Contract", "Closing Date", "Modification"]
  },
  {
    id: 16,
    term: "As-Is Sale",
    category: "Contracts",
    definition: "The seller makes no representations about the property's condition and agrees to make no repairs. The buyer accepts the property in its current state. In Texas, sellers still must disclose known defects in the SDN even on as-is sales.",
    usage: "Common in distressed, estate, or investor sales. Buyers still have the right to inspect.",
    example: "'This is an as-is sale — the estate won't make any repairs. You can still inspect and back out during your option period if you find something unacceptable, but once that expires, you're buying what you see.'",
    relatedTerms: ["Seller's Disclosure", "Inspection", "Option Period", "Property Condition"]
  },

  // ===== AGENCY / REPRESENTATION TERMS =====
  {
    id: 17,
    term: "Fiduciary Duty",
    category: "Agency",
    definition: "The highest standard of legal obligation — to act in another's best interest. In real estate (OLDCAR): Obedience, Loyalty, Disclosure, Confidentiality, Accounting, Reasonable Care. Owed by agent to client only, not to customers.",
    usage: "Core concept explaining agent's legal and ethical obligations when representing a client.",
    example: "'As your buyer's agent, I have a fiduciary duty to YOU. That means I'm legally required to tell you about the foundation crack I noticed, even if the seller didn't disclose it.'",
    relatedTerms: ["Agency", "Client", "Customer", "OLDCAR"]
  },
  {
    id: 18,
    term: "Intermediary",
    category: "Agency",
    definition: "Texas-specific term for when a broker represents both buyer and seller in the same transaction, with written consent from both parties. The broker acts as a neutral facilitator and may appoint associated licensees to each party.",
    usage: "When one brokerage has both the listing and a buyer client for the same property.",
    example: "'Our brokerage has listed this home and I also have you as a buyer client. For this transaction to work, we'd need to move to an intermediary relationship — here's what that means for both of you.'",
    relatedTerms: ["Dual Agency", "Fiduciary", "IABS", "Disclosure"]
  },
  {
    id: 19,
    term: "Buyer Representation Agreement (BRA)",
    category: "Agency",
    definition: "A written contract between a buyer and a broker establishing the agency relationship. Specifies: duration, geographic area, compensation, exclusivity, and agent's duties. Required before an agent can represent a buyer's interests.",
    usage: "Essential to establish before showing properties or writing offers for buyer clients.",
    example: "'Before we start touring homes, I need you to sign this Buyer Representation Agreement. It formalizes that I'm working exclusively for you, and clarifies how I'm compensated.'",
    relatedTerms: ["Listing Agreement", "Agency", "Fiduciary", "Commission"]
  },
  {
    id: 20,
    term: "MLS (Multiple Listing Service)",
    category: "Agency",
    definition: "A cooperative database maintained by real estate brokers where listed properties are shared with cooperating brokers. Members agree to compensate cooperating brokers who bring buyers. Access is limited to licensed professionals.",
    usage: "Explaining listing exposure to sellers and search tools to buyers.",
    example: "'Listing on MLS means every agent in the area can show your home. Your property will automatically feed to Zillow, Realtor.com, and hundreds of websites — maximum exposure to buyers.'",
    relatedTerms: ["Listing", "Cooperation", "Commission Split", "Clear Cooperation"]
  },

  // ===== PROPERTY TERMS =====
  {
    id: 21,
    term: "Comp (Comparable Sale)",
    category: "Valuation",
    definition: "A recently sold property similar to the subject property in size, condition, location, and features. Used to determine market value in a CMA or appraisal. Usually within 1 mile and sold within the last 3-6 months.",
    usage: "When pricing a listing or evaluating an offer price.",
    example: "'The best comp for your home is 123 Oak Street — same floor plan, updated kitchen, sold last month for $485,000. Your additional bedroom adds about $15K. We should list around $495-500K.'",
    relatedTerms: ["CMA", "Appraisal", "Market Value", "Adjustment"]
  },
  {
    id: 22,
    term: "CMA (Comparative Market Analysis)",
    category: "Valuation",
    definition: "An analysis performed by a real estate agent (not an appraiser) comparing recently sold, active, and expired listings to estimate a property's current market value. Used to advise on listing price or offer price.",
    usage: "Standard practice before every listing presentation and when writing offers.",
    example: "'I've pulled 8 comps for your neighborhood — 3 active, 3 sold in the last 90 days, 2 expired. Based on this CMA, your home should price between $420,000-$435,000.'",
    relatedTerms: ["Comp", "Market Value", "Listing Price", "BPO"]
  },
  {
    id: 23,
    term: "Appraisal",
    category: "Valuation",
    definition: "A formal, licensed professional opinion of value required by lenders before funding a mortgage. Uses three approaches: sales comparison, cost, and income. Protects the lender from overfunding the loan.",
    usage: "Explaining the appraisal contingency and what happens if a property appraises below purchase price.",
    example: "'The lender won't give you a mortgage for more than the property appraises for. If your $420K offer gets a $400K appraisal, we need to renegotiate, you pay the $20K gap in cash, or both.'",
    relatedTerms: ["Appraiser", "Market Value", "Appraisal Gap", "Contingency"]
  },
  {
    id: 24,
    term: "Appraisal Gap",
    category: "Valuation",
    definition: "The difference between the agreed purchase price and the appraised value when the appraised value comes in lower. The lender will only finance up to the appraised value, leaving a gap the buyer must cover or renegotiate.",
    usage: "In competitive markets where buyers bid above asking price, understanding this risk is critical.",
    example: "'You offered $50K over asking in this bidding war. If the appraisal comes in at list price, you'd need $50K extra in cash to close, or we negotiate the price down — sellers may not agree.'",
    relatedTerms: ["Appraisal", "Contingency", "Waiving Appraisal", "Market Value"]
  },
  {
    id: 25,
    term: "Days on Market (DOM)",
    category: "Valuation",
    definition: "The number of days a property has been listed and available on MLS. Low DOM indicates a hot market or well-priced property. High DOM may signal overpricing, condition issues, or weak demand.",
    usage: "Negotiation strategy — high DOM properties often have motivated sellers.",
    example: "'This listing has been sitting at 65 days on market — the average is 12 in this area. That tells me the price is wrong. Let's offer 8% below asking and see what happens.'",
    relatedTerms: ["MLS", "Active Listing", "Expired Listing", "Market Conditions"]
  },
  {
    id: 26,
    term: "Seller's Market vs. Buyer's Market",
    category: "Valuation",
    definition: "Seller's market: Low inventory, high demand — sellers have leverage, prices rise, multiple offers common. Buyer's market: High inventory, low demand — buyers have leverage, prices fall, longer negotiations. Balanced market: Supply = demand.",
    usage: "Setting expectations for clients and advising on offer/list price strategy.",
    example: "'We're in a strong seller's market — 3 weeks of inventory vs. the 6-month balanced market standard. Your offer needs to be clean and competitive. This is not the time to lowball.'",
    relatedTerms: ["Absorption Rate", "Months of Inventory", "DOM", "Pricing Strategy"]
  },
  {
    id: 27,
    term: "Absorption Rate",
    category: "Valuation",
    definition: "The rate at which available homes sell in a given market over a period of time. Calculated as: (Number of sales per month) ÷ (Current active listings) = months of inventory remaining.",
    usage: "Explaining market conditions to clients and setting pricing/offer strategy.",
    example: "'There are 50 active homes and we're selling 25/month — that's 2 months of inventory. This is a strong seller's market. Anything under 4 months favors sellers.'",
    relatedTerms: ["Seller's Market", "Inventory", "DOM", "Market Analysis"]
  },
  {
    id: 28,
    term: "Concession",
    category: "Contracts",
    definition: "Something given up or offered to facilitate a deal. Seller concessions: paying buyer's closing costs, price reduction, repair credits. Buyer concessions: waiving contingencies, flexible closing date, above-list price offers.",
    usage: "Negotiation tool — understanding what each side can offer to make a deal work.",
    example: "'The seller won't budge on price, but they'll give you a $5,000 closing cost credit. You keep your cash, roll closing costs into the loan — effectively the same as a price reduction.'",
    relatedTerms: ["Negotiation", "Closing Costs", "Credits", "Seller's Contribution"]
  },

  // ===== TRANSACTION TERMS =====
  {
    id: 29,
    term: "Title Insurance",
    category: "Title & Closing",
    definition: "Insurance protecting against title defects that existed BEFORE the purchase — unknown liens, forged deeds, errors in public records, undisclosed heirs. Owner's policy protects buyer; lender's policy (required) protects the mortgage lender.",
    usage: "Explaining the closing cost line items and why title insurance matters.",
    example: "'What if the previous owner's ex-spouse claims they never signed the divorce decree transferring the house? Title insurance means the insurance company defends your ownership and pays any covered claims.'",
    relatedTerms: ["Title Search", "Chain of Title", "Deed", "Closing Costs"]
  },
  {
    id: 30,
    term: "Closing Disclosure (CD)",
    category: "Title & Closing",
    definition: "A 5-page federal form that shows all final loan terms, monthly payments, and all closing costs. Must be received by the borrower at least 3 business days before closing under TRID rules.",
    usage: "Helping buyers understand what to expect and reviewing for accuracy before closing day.",
    example: "'Review your CD carefully — compare it to the Loan Estimate you received at application. Call me if any numbers look wrong. Any changes may require a new 3-day waiting period.'",
    relatedTerms: ["Loan Estimate", "RESPA", "TRID", "Closing Costs"]
  },
  {
    id: 31,
    term: "Proration",
    category: "Title & Closing",
    definition: "The fair division of ongoing property costs (taxes, HOA dues, insurance, rent) between buyer and seller at closing based on the closing date. The party who owned the property on that day pays their share.",
    usage: "Explaining the closing statement line items to clients.",
    example: "'Annual taxes are $6,000. Closing is July 1st — seller owes 6 months ($3,000). That credit goes to you at closing. You'll pay the second half when the tax bill arrives in the fall.'",
    relatedTerms: ["Closing Statement", "HUD-1", "Property Taxes", "HOA"]
  },
  {
    id: 32,
    term: "Recording",
    category: "Title & Closing",
    definition: "The process of filing a deed or other real estate document with the county clerk's office to create a public record. Recording protects the buyer's ownership rights by providing constructive notice to the world.",
    usage: "Explaining why closing doesn't necessarily mean 'immediate ownership' until recording.",
    example: "'The deed is recorded at the county courthouse — usually same day as closing. That's when your ownership is officially public record and fully protected against future claims.'",
    relatedTerms: ["Deed", "Title", "Constructive Notice", "Public Records"]
  },
  {
    id: 33,
    term: "Possession Date",
    category: "Contracts",
    definition: "The date the buyer takes physical possession of the property. May differ from closing date if seller needs additional time (leaseback/seller's temporary residential lease) or if buyer needs occupancy early.",
    usage: "Negotiating timing for sellers who need extra time or buyers who need to move in quickly.",
    example: "'The seller needs 2 weeks after closing to move. We can structure this as a Seller's Temporary Residential Lease — they pay you daily rent for those 14 days and carry their own renters insurance.'",
    relatedTerms: ["Closing Date", "Leaseback", "Seller's Temporary Lease", "Occupancy"]
  },

  // ===== INVESTMENT SLANG / TERMS =====
  {
    id: 34,
    term: "Fix and Flip",
    category: "Investment",
    definition: "An investment strategy where an investor buys a distressed property at a discount, renovates it, and sells it quickly for profit. Requires understanding renovation costs, ARV (after-repair value), and holding costs.",
    usage: "Working with investor clients or understanding why cash buyers move fast on distressed properties.",
    example: "'The ARV on this house is $350K. I can buy for $185K and spend $80K on renovations. After commissions and holding costs, I clear about $50-60K profit — that's a healthy flip.'",
    relatedTerms: ["ARV", "Hard Money", "Distressed Property", "Holding Costs"]
  },
  {
    id: 35,
    term: "ARV (After Repair Value)",
    category: "Investment",
    definition: "The estimated market value of a property after all planned renovations are complete. Used by investors to calculate maximum purchase price and profit potential.",
    usage: "Core calculation for any renovation investment — sets the ceiling for what an investor will pay.",
    example: "'70% rule: Never pay more than 70% of ARV minus repair costs. ARV $400K × 70% = $280K - $50K repairs = $230K max offer. That leaves room for profit and carrying costs.'",
    relatedTerms: ["Fix and Flip", "Hard Money", "70% Rule", "Market Value"]
  },
  {
    id: 36,
    term: "Cash-on-Cash Return",
    category: "Investment",
    definition: "An investment metric measuring annual pre-tax cash flow relative to the total cash invested. Cash-on-Cash = Annual Cash Flow ÷ Total Cash Invested. More relevant to leveraged investors than cap rate.",
    usage: "Explaining rental property returns to investor clients.",
    example: "'You invested $80K in down payment and closing costs. The property generates $8,000/year in cash flow after the mortgage, taxes, insurance, and maintenance. That's a 10% cash-on-cash return.'",
    relatedTerms: ["Cap Rate", "NOI", "Cash Flow", "ROI"]
  },
  {
    id: 37,
    term: "NOI (Net Operating Income)",
    category: "Investment",
    definition: "Gross rental income minus all operating expenses (taxes, insurance, management, maintenance, vacancy) — BEFORE mortgage payments. The foundation of income property valuation.",
    usage: "Evaluating rental and commercial properties.",
    example: "'Gross rents: $36,000. Vacancy (5%): -$1,800. Operating expenses: -$14,000. NOI = $20,200. At a 6% cap rate, this property is worth $336,667.'",
    relatedTerms: ["Cap Rate", "Gross Rent", "Vacancy Rate", "Operating Expenses"]
  },
  {
    id: 38,
    term: "Pocket Listing",
    category: "Professional Slang",
    definition: "A property listed for sale but not on the public MLS. Sold through private networks, agent-to-agent contacts, or direct marketing. May limit buyer exposure but can offer privacy to sellers.",
    usage: "Understanding where off-market deals come from and how to find them.",
    example: "'My seller doesn't want neighbors to know they're listing. We're doing a private showing next week — it's a pocket listing. Want me to send you the details before it hits the market?'",
    relatedTerms: ["MLS", "Off-Market", "Clear Cooperation", "Private Network"]
  },
  {
    id: 39,
    term: "Off-Market Deal",
    category: "Professional Slang",
    definition: "A property purchase that occurs without the property being publicly listed on MLS. Found through direct mail, networking, driving for dollars, agent relationships, or platforms like PropStream.",
    usage: "Advanced technique for finding deals in competitive markets — especially for investors.",
    example: "'I build my investor network by calling expired listings and FSBOs. Off-market deals are where the real value is — less competition, more negotiating room.'",
    relatedTerms: ["Pocket Listing", "Direct Mail", "Driving for Dollars", "FSBO"]
  },
  {
    id: 40,
    term: "FSBO (For Sale By Owner)",
    category: "Professional Slang",
    definition: "A property being sold directly by the owner without listing with a real estate agent. Owners try to save the listing commission, but often leave money on the table due to limited exposure and negotiating experience.",
    usage: "Prospecting opportunity — many FSBO sellers eventually hire an agent after struggling to sell.",
    example: "'That FSBO on Maple Street has been for sale 3 months. The owner is pricing it correctly but doesn't understand how to market or negotiate. Call them — 70% of FSBOs eventually list with an agent.'",
    relatedTerms: ["Listing", "Prospecting", "Commission", "MLS"]
  },

  // ===== COMMON TRANSACTION SLANG =====
  {
    id: 41,
    term: "Under Contract",
    category: "Professional Slang",
    definition: "A property that has an accepted offer and executed contract — not yet closed. MLS status changes to 'Pending' or 'Under Contract.' May still fall through if contingencies aren't met.",
    usage: "Status update language when tracking active transactions.",
    example: "'Your dream home just went under contract yesterday. There's always a chance it falls through during inspection — want to be a backup offer, or should we move to the next property?'",
    relatedTerms: ["Pending", "Option Period", "Contingency", "Closing"]
  },
  {
    id: 42,
    term: "Contingent vs. Pending",
    category: "Professional Slang",
    definition: "Contingent: Property is under contract but active contingencies remain (inspection, financing) — may return to market. Pending: All contingencies cleared, moving toward closing. Both are 'under contract.'",
    usage: "Reading MLS status to advise buyers on whether to pursue a backup position.",
    example: "'That listing status says contingent — means there's an offer but they may still be in their option period. If we act fast, we might get a backup position in case it falls through.'",
    relatedTerms: ["Under Contract", "Option Period", "Backup Offer", "Active"]
  },
  {
    id: 43,
    term: "Leaseback",
    category: "Contracts",
    definition: "An arrangement where the seller, after closing, becomes a tenant in the property they just sold for a specified period. Used when sellers need time to move or close on their next home. In Texas, over 90 days requires a property manager.",
    usage: "Helping sellers who close before finding their next home.",
    example: "'You'll close on the sale Friday but need 3 weeks to move into your new place. We'll attach a Seller's Temporary Residential Lease for 21 days — you pay $100/day rent to the buyers.'",
    relatedTerms: ["Possession Date", "Seller's Temporary Lease", "TREC Forms", "Closing"]
  },
  {
    id: 44,
    term: "Inspection Contingency",
    category: "Contracts",
    definition: "A contract provision allowing the buyer to have the property professionally inspected. Depending on the contract, the buyer may negotiate repairs, request credits, or terminate the contract if the inspection reveals unsatisfactory conditions.",
    usage: "Guiding buyers through the inspection process and negotiating repair requests.",
    example: "'Your inspector found a cracked heat exchanger in the furnace — that's a safety issue. We can ask for a credit to replace it, ask the seller to replace it before closing, or terminate if they refuse.'",
    relatedTerms: ["Home Inspector", "Option Period", "Repair Addendum", "Credits"]
  },
  {
    id: 45,
    term: "Bridge Loan",
    category: "Financing",
    definition: "A short-term loan that 'bridges the gap' when a buyer needs to purchase a new home before their current home sells. Secured by the current home's equity. Higher rates, usually 6-12 month terms.",
    usage: "Helping move-up buyers who are ready to purchase before their current home sells.",
    example: "'You have $200K in equity in your current home. A bridge loan lets you use that equity as a down payment on the new house now, then pay off the bridge when your home closes in 60-90 days.'",
    relatedTerms: ["Home Sale Contingency", "Equity", "Hard Money", "Gap Financing"]
  },
  {
    id: 46,
    term: "Homestead Exemption",
    category: "Texas Specific",
    definition: "Texas's constitutional protection for a primary residence — protects the home from forced sale by most creditors and provides a property tax reduction. Must apply with the county appraisal district. One of the strongest in the nation.",
    usage: "Advising buyer clients to file immediately after purchase — saves hundreds on property taxes.",
    example: "'File your homestead exemption with the county appraisal district by April 30th. It reduces your taxable value by $100,000+ and gives you the 10% annual appraisal cap protection.'",
    relatedTerms: ["Property Tax", "CAD", "Over-65 Exemption", "Texas Law"]
  },
  {
    id: 47,
    term: "Survey",
    category: "Title & Closing",
    definition: "A legal document prepared by a licensed surveyor showing the exact boundaries of a property, easements, improvements, and encroachments. Required by most lenders and title companies in Texas.",
    usage: "Explaining the survey requirement at closing and the T-47 affidavit for using an existing survey.",
    example: "'We found an existing survey from 2018. If nothing has changed since then, the seller can sign a T-47 Affidavit and we can use it instead of paying $500+ for a new one.'",
    relatedTerms: ["T-47 Affidavit", "Legal Description", "Encroachment", "Title Insurance"]
  },
  {
    id: 48,
    term: "CAP (Appraisal Cap)",
    category: "Texas Specific",
    definition: "Texas homestead properties have a 10% annual cap on assessed value increases for property tax purposes. Non-homestead properties have no cap. The cap resets if the property changes ownership.",
    usage: "Explaining to buyers why their first year taxes may be higher after purchase.",
    example: "'The seller's taxes were low because they've owned it 15 years with the 10% cap. When you buy, the appraisal district can reset to full market value. Budget for significantly higher taxes in year 1.'",
    relatedTerms: ["Homestead Exemption", "Property Tax", "CAD", "Assessed Value"]
  },
  {
    id: 49,
    term: "Deed of Trust",
    category: "Financing",
    definition: "The security instrument used in Texas (instead of a mortgage) where the borrower transfers title to a neutral trustee as security for the loan. Allows non-judicial foreclosure through the power of sale clause if the borrower defaults.",
    usage: "Understanding Texas's foreclosure process and why deeds of trust are used.",
    example: "'In Texas, you don't get a mortgage — you get a deed of trust. It's functionally similar but allows the lender to foreclose without going to court if you default.'",
    relatedTerms: ["Mortgage", "Foreclosure", "Trustee", "Power of Sale"]
  },
  {
    id: 50,
    term: "Disclosure",
    category: "Legal",
    definition: "The legal requirement to reveal known material facts about a property or transaction. Texas requires a Seller's Disclosure Notice (SDN) for most residential sales. Agents must also disclose material facts they observe.",
    usage: "Risk management — explaining what sellers must and must not disclose.",
    example: "'You told me the AC compressor went out twice in two years. That's a known material defect — it goes on the SDN. Hiding it exposes you to DTPA claims and rescission if the buyer finds out after closing.'",
    relatedTerms: ["SDN", "Material Fact", "DTPA", "Liability"]
  },
  {
    id: 51,
    term: "MUD (Municipal Utility District)",
    category: "Texas Specific",
    definition: "A special taxing district in Texas that provides water, sewer, and drainage infrastructure to areas outside city limits. Properties in MUDs have an additional MUD tax rate on top of other taxes — can add 0.5-2.5% to the tax rate.",
    usage: "Critical disclosure when showing new construction in suburban areas of Houston, Dallas, Austin.",
    example: "'This house has a 3.2% total tax rate because it's in a MUD. The MUD rate is 1.5% — that's paying off the water and sewer infrastructure. Taxes will drop significantly once the bonds are paid off in ~20 years.'",
    relatedTerms: ["Property Tax", "HOA", "New Construction", "Tax Rate"]
  },
  {
    id: 52,
    term: "Curtilage",
    category: "Legal",
    definition: "The land and grounds immediately surrounding and used in connection with a dwelling. Important in property rights, zoning setbacks, and search/seizure law.",
    usage: "Property descriptions and understanding what 'comes with' a residential property.",
    example: "'The curtilage includes the backyard, front yard, and garage area — everything within the fence line is considered part of the home's curtilage and enjoys the same property rights as the house itself.'",
    relatedTerms: ["Property Rights", "Setback", "Legal Description", "Easement"]
  },
  {
    id: 53,
    term: "Subordination Clause",
    category: "Financing",
    definition: "A mortgage provision that states the lender's lien will be subordinate (secondary) to a new mortgage. Allows refinancing without losing existing lease or lien position agreements.",
    usage: "Commercial leases and refinancing scenarios with existing liens.",
    example: "'Your tenant's lease has a subordination clause — if you refinance, their lease stays in place but is subordinate to the new lender's first position. The tenant should also have a non-disturbance agreement.'",
    relatedTerms: ["Lien Priority", "Refinancing", "Estoppel Certificate", "SNDA"]
  },
  {
    id: 54,
    term: "Short Sale",
    category: "Distressed Property",
    definition: "A sale where the lender agrees to accept less than the full loan balance as full payoff, allowing the homeowner to avoid foreclosure. Requires lender approval, lengthy process (can take 3-6 months), and the seller receives no proceeds.",
    usage: "Helping distressed homeowners understand their options and buyers looking for below-market deals.",
    example: "'Your home is worth $280K but you owe $320K. A short sale lets you sell now, the bank takes a $40K loss, and your credit takes less damage than a foreclosure. You also avoid a deficiency judgment usually.'",
    relatedTerms: ["Foreclosure", "Distressed Property", "Deficiency", "Underwater"]
  },
  {
    id: 55,
    term: "REO (Real Estate Owned)",
    category: "Distressed Property",
    definition: "Property owned by a lender (bank or institution) after an unsuccessful foreclosure auction. Banks sell REOs 'as-is' and usually through asset management companies or designated real estate brokers.",
    usage: "Finding discounted properties for investor clients — banks want these off their books.",
    example: "'This REO property has been sitting vacant 8 months — the bank is motivated. Let's offer 85% of list price as-is, quick close with a 15-day option period to inspect. Banks move faster when you show urgency.'",
    relatedTerms: ["Foreclosure", "Bank-Owned", "As-Is", "Asset Manager"]
  },
  {
    id: 56,
    term: "Wraparound Mortgage",
    category: "Financing",
    definition: "A form of seller financing where the seller creates a new loan that 'wraps around' (includes) the existing mortgage. The buyer makes payments to the seller, who continues paying the original mortgage. Common when the underlying loan has a due-on-sale clause risk.",
    usage: "Creative financing strategy, but risky if the underlying lender calls the note due.",
    example: "'Seller has a $200K loan at 3.5% and you're buying for $350K. A wrap-around mortgage means you pay the seller on the full $350K while they keep paying their 3.5% rate — below-market financing for you.'",
    relatedTerms: ["Owner Financing", "Subject-To", "Due on Sale", "Seller Financing"]
  },
  {
    id: 57,
    term: "Due-on-Sale Clause",
    category: "Financing",
    definition: "A mortgage provision requiring the full loan balance to be paid when the property is sold or transferred. Prevents buyers from assuming the seller's low-rate mortgage without lender approval.",
    usage: "Understanding creative financing limitations and subject-to deal risks.",
    example: "'Every conventional loan has a due-on-sale clause. If you do a subject-to deal and the lender discovers the property transferred, they could call the note — demanding full payment immediately.'",
    relatedTerms: ["Subject-To", "Loan Assumption", "Wraparound", "Seller Financing"]
  },
  {
    id: 58,
    term: "Principal",
    category: "Financing",
    definition: "The original loan amount borrowed, or the outstanding balance not yet repaid. In agency, 'principal' also refers to the client (seller or buyer) an agent represents.",
    usage: "Mortgage discussions (principal vs. interest) and agency relationship explanation.",
    example: "Loan context: 'Your $2,000 payment this month covers $1,400 interest and $600 principal — your loan balance drops by $600.' Agency context: 'As your agent, I represent you as my principal — I'm acting on your behalf.'",
    relatedTerms: ["Interest", "Amortization", "Agent", "Client"]
  },
  {
    id: 59,
    term: "Equity",
    category: "Investment",
    definition: "The difference between a property's market value and the amount owed on it. Equity = Market Value - Loan Balance. Grows through appreciation and principal paydown. Can be accessed through refinancing, HELOC, or sale.",
    usage: "Helping homeowners understand their wealth position and leverage for next purchase.",
    example: "'Your home is worth $450K and you owe $280K — that's $170K in equity. We could use a HELOC to access $100K tax-free for renovations or a down payment on an investment property.'",
    relatedTerms: ["LTV", "HELOC", "Appreciation", "Cash-Out Refinance"]
  },
  {
    id: 60,
    term: "Zoning",
    category: "Legal",
    definition: "Government regulation of land use dividing areas into zones (residential, commercial, industrial, agricultural). Controls building height, density, setbacks, and permitted uses. Key consideration for development and investment.",
    usage: "Due diligence on any property — especially before commercial purchase or investor renovation.",
    example: "'Before buying this property to run your business from, we need to verify the zoning allows commercial use. It's currently zoned R-1 residential — converting it requires a variance or rezoning application.'",
    relatedTerms: ["Variance", "Conditional Use Permit", "Land Use", "Setback"]
  }
]

export const getCategories = () => {
  const categories = [...new Set(glossaryTerms.map(t => t.category))]
  return categories.sort()
}
