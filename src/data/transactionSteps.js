export const buyerJourney = [
  {
    step: 1,
    title: "Financial Pre-Planning",
    icon: "💰",
    duration: "1-4 weeks before serious search",
    description: "Before anything else, get your financial house in order. This determines what you can afford and how competitive you'll be as a buyer.",
    actions: [
      "Check and improve your credit score (target 720+ for best rates)",
      "Calculate your budget: income, debts, savings, down payment",
      "Save for down payment (3.5% FHA, 5-20% conventional) AND closing costs (2-5% of price)",
      "Avoid major financial changes: no new credit cards, car loans, or job changes",
      "Gather financial documents: 2 years tax returns, W-2s, 3 months pay stubs, bank statements"
    ],
    parties: ["Buyer", "Financial Advisor (optional)"],
    agentTips: "Coach your clients to get a credit check early — 3-6 months before buying. A single collection account can drop scores 50-100 points. Time to fix issues takes months, not days.",
    commonMistakes: "Buyers who make large purchases on credit right before closing — this changes their DTI and can kill the loan approval at the last minute."
  },
  {
    step: 2,
    title: "Mortgage Pre-Approval",
    icon: "🏦",
    duration: "1-2 weeks",
    description: "Get formally pre-approved by a lender — not just pre-qualified. This tells you exactly what you can borrow and makes your offer competitive.",
    actions: [
      "Contact 2-3 lenders to compare rates, fees, and service (shopping within 14-45 days counts as one credit inquiry)",
      "Submit full application with all financial documents",
      "Understand all loan types: conventional, FHA, VA, USDA, jumbo",
      "Get pre-approval letter specifying amount, loan type, and expiration",
      "Ask about Texas VLB loans if buyer is a veteran"
    ],
    parties: ["Buyer", "Mortgage Lender/Loan Officer"],
    agentTips: "Build a roster of 3-5 reliable local lenders you can recommend. A great lender can save a deal; a bad one kills it. Know their communication style and turnaround times.",
    commonMistakes: "Using an online lender with poor local communication. In competitive markets, listing agents check who the lender is — a local, reputable lender strengthens the offer."
  },
  {
    step: 3,
    title: "Hiring a Buyer's Agent",
    icon: "🤝",
    duration: "Concurrent with pre-approval",
    description: "Sign a Buyer Representation Agreement with a licensed real estate agent who will represent YOUR interests exclusively throughout the transaction.",
    actions: [
      "Interview 2-3 agents — ask about experience in target neighborhoods, average DOM, and number of transactions",
      "Review and sign the Buyer Representation Agreement (BRA)",
      "Discuss how agent is compensated and by whom",
      "Clarify communication expectations and availability",
      "Set up automated MLS alerts for target criteria"
    ],
    parties: ["Buyer", "Buyer's Agent/Broker"],
    agentTips: "The consultation is where deals are won or lost. Spend 45 minutes understanding the buyer's goals, timeline, non-negotiables, and lifestyle. Ask: 'What does your ideal home feel like?' not just 'How many bedrooms?'",
    commonMistakes: "Working with multiple agents without commitment — this dilutes service. A buyer with a signed BRA gets an agent's full attention and access to off-market deals."
  },
  {
    step: 4,
    title: "Property Search",
    icon: "🔍",
    duration: "2 weeks to 6+ months",
    description: "Actively searching for properties that meet the buyer's criteria using MLS, agent networks, and online platforms.",
    actions: [
      "Refine search criteria: location, size, price range, must-haves vs. nice-to-haves",
      "Tour homes with agent — take notes and photos",
      "Research neighborhoods: schools, crime stats, flood zones, future development",
      "Monitor new listings daily — good homes sell fast in competitive markets",
      "Consider: FSBO properties, pre-MLS listings, expired listings, off-market deals"
    ],
    parties: ["Buyer", "Buyer's Agent"],
    agentTips: "Take clients on a needs/wants analysis tour first — show 3-4 homes at different price points to calibrate expectations. Listen for what they say when leaving each home. The hesitation tells you more than the excitement.",
    commonMistakes: "Falling in love with the first house before seeing comparable options. Also: visiting without pre-approval in competitive markets — by the time paperwork is done, the home is gone."
  },
  {
    step: 5,
    title: "Making an Offer",
    icon: "📝",
    duration: "Same day in competitive markets",
    description: "Preparing and submitting a formal purchase offer using TREC promulgated forms, with all terms carefully negotiated.",
    actions: [
      "Agent prepares CMA to determine competitive offer price",
      "Decide on: price, earnest money, option period/fee, closing date, contingencies",
      "Prepare TREC One to Four Family Residential Contract or appropriate form",
      "Include pre-approval letter, proof of earnest money funds",
      "Consider escalation clause in multiple-offer situations",
      "Submit offer per seller's instructions (time matters)"
    ],
    parties: ["Buyer", "Buyer's Agent", "Seller's Agent", "Seller"],
    agentTips: "In competitive markets, call the listing agent BEFORE submitting. Ask: 'What matters most to your seller — price, closing date, clean contract?' That conversation can win the deal before the offer arrives.",
    commonMistakes: "Writing a low offer to 'test the water.' In competitive markets, you signal weak intent. Also: leaving the option period too long — sellers see long option periods as commitment risk."
  },
  {
    step: 6,
    title: "Negotiation & Contract Execution",
    icon: "⚖️",
    duration: "1-3 days",
    description: "Back-and-forth between buyer and seller on price, terms, and conditions until both parties agree and execute (sign) the contract.",
    actions: [
      "Review and respond to counteroffers promptly",
      "Negotiate: price, seller concessions, closing costs, repairs, possession date",
      "All parties sign — contract is 'executed' (binding) when last signature is obtained",
      "Deliver earnest money and option fee per contract terms (usually within 3 business days)",
      "Schedule inspections and notify lender to order appraisal"
    ],
    parties: ["Buyer", "Seller", "Both Agents", "Title Company (for earnest money)"],
    agentTips: "Know your client's walk-away number BEFORE negotiating. Also negotiate last — ask the seller to respond first on price. Never negotiate against yourself. Silence is a powerful tool.",
    commonMistakes: "Counter-offering before consulting the buyer. Always call your client to get instructions before responding to any counteroffer."
  },
  {
    step: 7,
    title: "Option Period & Inspections",
    icon: "🔧",
    duration: "Negotiated (typically 5-10 days)",
    description: "The buyer's due diligence window — time to inspect the property, review documents, and decide whether to proceed, negotiate repairs, or walk away.",
    actions: [
      "Hire licensed home inspector — attend the inspection if possible",
      "Order additional specialized inspections: foundation, roof, HVAC, pest, septic, pool, radon",
      "Review HOA documents, financials, and rules (if applicable)",
      "Review survey if available",
      "Read Seller's Disclosure Notice (SDN) carefully",
      "Decide: accept as-is, request repairs/credits, or terminate"
    ],
    parties: ["Buyer", "Buyer's Agent", "Licensed Home Inspector", "Specialized Inspectors"],
    agentTips: "Always attend inspections. Don't rely on just the report — listen to the inspector explain everything. Your presence lets you gauge severity firsthand and helps you advise the buyer accurately.",
    commonMistakes: "Asking for too many minor repairs after inspection — sellers can become defensive. Focus on safety issues, material defects, and items most costly to address later."
  },
  {
    step: 8,
    title: "Mortgage Processing & Underwriting",
    icon: "📊",
    duration: "14-30 days",
    description: "The lender verifies all financial information, orders the appraisal, and underwrites the loan. The most paperwork-intensive phase.",
    actions: [
      "Submit full loan application and all documents to lender",
      "Appraisal ordered by lender — appraiser visits and values the property",
      "Underwriter reviews: income, assets, credit, property, appraisal",
      "Respond quickly to all lender requests (Conditions) — delays cost closing dates",
      "Lock in interest rate if not already done",
      "Do NOT make any major financial changes (new credit, large deposits/withdrawals)",
      "Review Closing Disclosure when received (at least 3 days before closing)"
    ],
    parties: ["Buyer", "Loan Officer", "Underwriter", "Appraiser", "Title Company"],
    agentTips: "Stay in weekly contact with the loan officer. Know the status at every stage: application → processing → underwriting → conditional approval → clear to close. Proactively identify potential delays.",
    commonMistakes: "Buyers who don't respond to lender document requests promptly. One missing pay stub can delay closing 3-5 days. Also: changing jobs, buying a car, or making large cash deposits during this period."
  },
  {
    step: 9,
    title: "Title Search & Title Insurance",
    icon: "📋",
    duration: "Running concurrently, 2-4 weeks",
    description: "The title company examines the property's ownership history to ensure clear title and issues title insurance to protect both buyer and lender.",
    actions: [
      "Title company conducts title search — reviews public records going back decades",
      "Title commitment issued showing any exceptions/requirements",
      "Address any title issues: liens, judgments, errors, missing heirs",
      "Buyer decides whether to purchase owner's title insurance (strongly recommended)",
      "Survey reviewed or new survey ordered"
    ],
    parties: ["Title Company/Title Officer", "Buyer", "Seller", "Lender"],
    agentTips: "In Texas, the seller typically pays for the owner's title insurance policy. Know the local customs in your market — in some South Texas counties, it's the buyer. Negotiate this in the contract.",
    commonMistakes: "Clients skipping owner's title insurance to save $1,000-2,000 on closing costs. The protection it provides against undiscovered title defects is invaluable — often the cheapest insurance they'll ever buy."
  },
  {
    step: 10,
    title: "Final Walk-Through",
    icon: "🚶",
    duration: "1-2 days before closing",
    description: "The buyer's final inspection of the property to verify its condition matches the contract, agreed repairs are complete, and nothing has changed since the option period.",
    actions: [
      "Verify agreed repairs are completed — get receipts and warranties",
      "Check that all included items (appliances, fixtures) are still present",
      "Confirm property is in same or better condition as when offer was made",
      "Test all appliances, HVAC, plumbing, electrical switches",
      "Document any issues to raise before closing",
      "Confirm seller has vacated (if possession is at closing)"
    ],
    parties: ["Buyer", "Buyer's Agent"],
    agentTips: "Never skip the final walk-through — even in non-repair situations. Sellers have been known to remove fixtures, leave damage, or fail to complete repairs. Catching issues before closing gives you leverage.",
    commonMistakes: "Skipping walk-through because 'nothing could go wrong.' A client who closed without a walk-through discovered the seller removed the dishwasher and decorative lights that were supposed to convey."
  },
  {
    step: 11,
    title: "Closing",
    icon: "🔑",
    duration: "1-2 hours (closing day)",
    description: "All parties sign final documents, funds are exchanged, and ownership is officially transferred to the buyer.",
    actions: [
      "Review Closing Disclosure — compare to Loan Estimate for accuracy",
      "Bring: valid government ID, certified funds (cashier's check or wire) for closing costs",
      "Sign loan documents, deed of trust, and all transfer documents",
      "Pay closing costs and remaining down payment",
      "Title company records deed with county clerk",
      "Receive keys and possession (per contract terms)",
      "Set up mortgage autopay and file for homestead exemption"
    ],
    parties: ["Buyer", "Seller (sometimes separate)", "Both Agents", "Closing Attorney/Title Officer", "Lender (via docs)"],
    agentTips: "Prepare clients for what to expect — the signing marathon (50-100 signatures) can feel overwhelming. Review the Closing Disclosure with them the night before so there are no surprises at the table.",
    commonMistakes: "Wiring closing funds to the wrong account (wire fraud). ALWAYS verify wire instructions via a phone call to the title company using a phone number you find independently — not from an email."
  },
  {
    step: 12,
    title: "Post-Closing",
    icon: "🏠",
    duration: "First month after closing",
    description: "Administrative tasks and next steps after receiving keys. Setting the buyer up for success as a homeowner.",
    actions: [
      "File homestead exemption with county appraisal district (by April 30th)",
      "Transfer utilities and update address with USPS, bank, DMV",
      "Review recorded deed and title insurance policy",
      "Change locks — you don't know who has keys",
      "Set up property tax monitoring (Texas values can increase dramatically)",
      "Document home condition with photos/video for insurance purposes",
      "Ask agent for referrals: contractors, painters, pest control, landscaping"
    ],
    parties: ["Buyer", "Buyer's Agent (follow-up)"],
    agentTips: "The post-closing follow-up separates top agents from average ones. Send a closing gift, check in at 30/60/90 days, remind them about homestead exemption deadline, and ask for referrals when they're happiest — right after moving in.",
    commonMistakes: "Forgetting the homestead exemption — this Texas-specific benefit can save hundreds on property taxes and limits future appraisal increases. Must be filed by April 30th of the following year."
  }
]

export const sellerJourney = [
  {
    step: 1,
    title: "Pre-Listing Preparation",
    icon: "🏡",
    duration: "2-4 weeks before listing",
    description: "Strategic preparation before listing to maximize sale price and minimize time on market.",
    actions: [
      "Hire a real estate agent — interview 2-3, evaluate marketing plans and CMAs",
      "Get a pre-listing inspection to identify and fix issues before buyers discover them",
      "Declutter, depersonalize, and deep clean — think 'model home'",
      "Make strategic improvements: fresh paint (neutral colors), landscaping, minor repairs",
      "Review your SDN (Seller's Disclosure Notice) and disclose all known issues",
      "Gather documents: survey, HOA documents, warranties, tax records"
    ],
    parties: ["Seller", "Listing Agent", "Inspector (optional)", "Stager/Contractor"],
    agentTips: "Walk the property with the seller on day one. Create a prioritized list of improvements — focus on what buyers see first (curb appeal, entry, kitchen, bathrooms). ROI on paint and cleaning is enormous.",
    commonMistakes: "Overimproving before listing — spending $30K on a remodel that only adds $15K in value. Stick to cosmetic improvements with high ROI."
  },
  {
    step: 2,
    title: "Pricing Strategy",
    icon: "💲",
    duration: "1-2 days",
    description: "Determining the optimal listing price based on market analysis, property condition, and seller goals.",
    actions: [
      "Agent prepares a detailed CMA with recent comparable sales",
      "Discuss market conditions: seller's market vs. buyer's market, DOM trends",
      "Review active competition (homes currently for sale)",
      "Set a pricing strategy: at market, slightly below (generate multiple offers), or with room to negotiate",
      "Discuss the cost of overpricing: stigma from sitting too long, eventual price reductions"
    ],
    parties: ["Seller", "Listing Agent"],
    agentTips: "The most common seller mistake is overpricing. Research shows homes listed at market value sell faster AND at higher net prices than overpriced homes that sit and reduce. Use data, not emotion, to set the price.",
    commonMistakes: "Pricing based on 'what I need to net' or 'what my neighbor got in 2022.' The market determines value, not the seller's goals or past comps from a different market cycle."
  },
  {
    step: 3,
    title: "Listing Agreement & Marketing Prep",
    icon: "📸",
    duration: "1 week",
    description: "Signing the listing agreement and preparing professional marketing materials to launch the property.",
    actions: [
      "Sign listing agreement — review type, duration, commission, and cancellation terms",
      "Professional photography (always) — twilight shots, aerial drone if applicable",
      "Virtual tour/3D Matterport for out-of-state buyers (increasingly standard)",
      "Prepare compelling property description highlighting unique features",
      "Install lockbox, set showing instructions, prepare showing notes for agents",
      "Install yard sign, prepare property brochures",
      "Set up Coming Soon status in MLS (if desired) to build anticipation"
    ],
    parties: ["Seller", "Listing Agent", "Photographer", "Stager"],
    agentTips: "Never list with mediocre photos. In 2024, 97% of buyers search online first. Your photos ARE your first impression. Invest in professional photography — it pays back many times over in buyer interest.",
    commonMistakes: "Listing immediately after signing without proper preparation. Taking photos of a cluttered, poorly lit home costs thousands in final sale price."
  },
  {
    step: 4,
    title: "Active Listing & Showings",
    icon: "👁️",
    duration: "Days to weeks (varies by market)",
    description: "The property is live on MLS and showings are occurring. Maximum availability and presentation quality are critical.",
    actions: [
      "Be show-ready at all times — maintain clean/staged condition throughout",
      "Vacate during showings (buyers talk more freely without sellers present)",
      "Collect feedback from showing agents — patterns of feedback indicate issues",
      "Monitor DOM and showing activity with your agent weekly",
      "Adjust strategy if activity is low: price check, staging issues, marketing review",
      "Consider open house strategy in first weekend"
    ],
    parties: ["Seller", "Listing Agent", "Buyer Agents", "Prospective Buyers"],
    agentTips: "Teach sellers to leave during showings. A seller who inserts themselves into the tour (even to point out features) makes buyers uncomfortable and shortens showings. Leave the lights on, bake cookies — let the home sell itself.",
    commonMistakes: "Sellers who refuse weekend showings or require 48-hour notice. Every showing barrier costs offers. In a competitive market, buyers tour dozens of homes — if yours is hard to see, they'll skip it."
  },
  {
    step: 5,
    title: "Receiving & Negotiating Offers",
    icon: "📨",
    duration: "Ongoing",
    description: "Reviewing offers, understanding all terms, and negotiating to achieve the best outcome — not just highest price.",
    actions: [
      "Agent presents all offers within 24 hours of receipt",
      "Evaluate: price, terms, financing type, option period, closing date, contingencies",
      "Counter-offer, accept, or reject — review all terms, not just price",
      "In multiple offer situations: call for highest and best by deadline",
      "Consider: FHA/VA (appraisal risk), cash (fastest, fewer conditions), conventional",
      "Negotiate win-win: price, closing timeline, leaseback, repairs, seller concessions"
    ],
    parties: ["Seller", "Listing Agent", "Buyer's Agent", "Buyer"],
    agentTips: "Train sellers to look past headline price. A $10K higher offer with VA financing and a 60-day close might net LESS than a cash offer $5K lower with 21-day close. Model out the true net for each scenario.",
    commonMistakes: "Sellers who reject low offers without countering. Every offer is an opportunity to start a negotiation. Even an insulting low offer gets a respectful counter — you never know what the buyer's ceiling is."
  },
  {
    step: 6,
    title: "Contract to Close Management",
    icon: "⏱️",
    duration: "21-45 days",
    description: "Managing the transaction from signed contract through closing — staying on top of deadlines and keeping the deal together.",
    actions: [
      "Track all contract deadlines in a calendar",
      "Cooperate with buyer's inspection — be available for access",
      "Negotiate inspection items: repairs, credits, or as-is stance",
      "Provide buyer's lender with any requested documents promptly",
      "Monitor buyer's financing progress through your agent",
      "Arrange moving and coordinate possession/key transfer",
      "Complete SDN and disclose any new issues discovered"
    ],
    parties: ["Seller", "Listing Agent", "Buyer's Agent", "Title Company", "Buyer's Lender"],
    agentTips: "Be the quarterback for your seller during option period negotiations. Have a predetermined strategy: what you'll fix, what you'll credit, and your walk-away position on repairs. Don't react emotionally to inspection demands.",
    commonMistakes: "Sellers who refuse all inspection repair requests, even legitimate safety issues. This often causes buyers to terminate rather than negotiate. Meet buyers halfway on legitimate items."
  },
  {
    step: 7,
    title: "Appraisal Management",
    icon: "📐",
    duration: "1-2 weeks for results",
    description: "The buyer's lender orders an appraisal. If it comes in below purchase price, the deal may need to be renegotiated.",
    actions: [
      "Make property accessible and clean for the appraiser",
      "Agent prepares a comparable sales package for the appraiser",
      "If appraisal comes in low: renegotiate price, buyer pays the gap, split the difference, or terminate",
      "Request reconsideration of value (ROV) if appraisal is inaccurate",
      "Cash offers don't require appraisals — a major advantage in tight appraisal markets"
    ],
    parties: ["Seller", "Listing Agent", "Appraiser", "Buyer's Lender"],
    agentTips: "Prepare a comps packet for the appraiser proactively. Include the 5 best recent comps, highlight unique features that add value, and note improvements. Appraisers appreciate assistance and it can affect the outcome.",
    commonMistakes: "Doing nothing when an appraisal comes in low. There is often room to challenge with better comps or request a second appraisal if the first seems inaccurate."
  },
  {
    step: 8,
    title: "Pre-Closing Preparation",
    icon: "📦",
    duration: "Final week before closing",
    description: "Final preparations: moving, property preparation, document gathering, and confirming closing details.",
    actions: [
      "Complete any agreed-upon repairs — provide receipts and warranties to buyer",
      "Continue maintaining the property — it should be in same condition as under contract",
      "Begin moving process — schedule movers, forward mail, transfer utilities",
      "Contact title company to confirm closing time, location, and wire instructions",
      "Gather required documents: ID, keys, garage openers, gate codes, appliance manuals",
      "Review HUD-1/Closing Statement — verify credits, charges, and net proceeds"
    ],
    parties: ["Seller", "Listing Agent", "Title Company", "Movers"],
    agentTips: "Walk through the property 24 hours before closing to confirm condition. Remind seller to leave: all keys, openers, manuals, and items included in the sale. Leaving the home in 'broom clean' condition is the standard.",
    commonMistakes: "Sellers removing items that were supposed to convey with the house (fixtures, appliances). Buyers discover this at the final walk-through before closing — it can delay or kill the deal."
  },
  {
    step: 9,
    title: "Closing Day",
    icon: "✍️",
    duration: "1-2 hours",
    description: "Signing all transfer documents, receiving net proceeds, and officially transferring ownership.",
    actions: [
      "Bring valid government-issued ID",
      "Sign deed, closing statement, and all transfer documents",
      "Receive net proceeds — wire or check (wire is faster and safer)",
      "Hand over keys, garage openers, gate codes, appliance manuals",
      "Confirm all property-specific codes and locations with buyer's agent",
      "Possession transfers per contract terms"
    ],
    parties: ["Seller", "Listing Agent", "Title Company/Closing Officer", "Buyer (sometimes separate)"],
    agentTips: "Many Texas closings are split — buyer and seller sign separately on the same day. This is normal. The deed is recorded after both sides complete their signing and all funds are confirmed.",
    commonMistakes: "Not reviewing the closing statement before the closing appointment. Errors in proration, commission calculations, or credits are much harder to correct once everyone is sitting at the table."
  },
  {
    step: 10,
    title: "Post-Closing Obligations",
    icon: "✅",
    duration: "30 days after closing",
    description: "Final administrative tasks after the sale is complete.",
    actions: [
      "Cancel homeowner's insurance (after confirmed closing)",
      "Cancel utilities in seller's name after confirmed possession transfer",
      "Update address with all financial institutions, government agencies, employers",
      "Retain all closing documents for tax purposes (capital gains calculation)",
      "Consult CPA about tax implications (Section 121 exclusion: $250K/$500K for primary residence)",
      "Cancel any automatic property-related payments (taxes, HOA)"
    ],
    parties: ["Seller", "CPA/Tax Advisor"],
    agentTips: "After closing, send a thank-you note and ask for reviews/referrals while the positive experience is fresh. A seller who netted $30K more than expected with your guidance WILL refer their friends — but only if you ask.",
    commonMistakes: "Canceling insurance too early before the deed is actually recorded and confirmed. Keep coverage until you get confirmation from the title company that the deed is recorded."
  }
]

export const transactionParties = [
  {
    party: "Listing Agent (Seller's Agent)",
    role: "Represents the seller. Creates marketing strategy, prices the home, manages showings, negotiates for seller, coordinates transaction to closing.",
    compensation: "Commission from seller, typically 2.5-3% of sale price (part of total commission)",
    duties: "Fiduciary duties to seller: loyalty, confidentiality, disclosure, obedience, accounting, reasonable care",
    contactWhen: "Seller's primary point of contact throughout the entire process"
  },
  {
    party: "Buyer's Agent",
    role: "Represents the buyer. Finds properties, analyzes value, writes offers, negotiates for buyer, guides through closing process.",
    compensation: "Typically paid by the seller (via the listing broker's commission split) or negotiated directly with buyer",
    duties: "Fiduciary duties to buyer: loyalty, confidentiality, disclosure, obedience, accounting, reasonable care",
    contactWhen: "Buyer's primary point of contact — should be consulted before any decision"
  },
  {
    party: "Mortgage Loan Officer / Lender",
    role: "Processes the buyer's loan application, collects financial documents, and originates the mortgage. Works with underwriter to get loan approved.",
    compensation: "Origination fees, points, paid by borrower at closing (sometimes rolled into loan)",
    duties: "Required by law to provide Loan Estimate within 3 days and Closing Disclosure 3 days before closing",
    contactWhen: "Pre-approval stage, during contract, when submitting final documents, and lock-in timing"
  },
  {
    party: "Underwriter",
    role: "The behind-the-scenes decision maker at the lender who approves or denies the loan. Reviews all documents, appraisal, and risk factors.",
    compensation: "Employed by lender (no direct cost to buyer)",
    duties: "Issues conditional approval with 'conditions' — items buyer must provide before final approval",
    contactWhen: "No direct contact — communicate through loan officer"
  },
  {
    party: "Home Inspector",
    role: "Licensed professional who visually inspects the physical condition of the property — structure, systems, safety. Produces a written report. Does NOT determine value.",
    compensation: "$350-600 typically paid by buyer at time of inspection",
    duties: "Follows TREC standards of practice in Texas. Does not determine code compliance or guarantee future performance",
    contactWhen: "Scheduled during option period — buyer selects their own inspector"
  },
  {
    party: "Title Company / Escrow Officer",
    role: "Neutral third party that holds earnest money, performs title search, issues title insurance, prepares closing documents, disburses all funds, and records the deed.",
    compensation: "Closing/settlement fees and title insurance premiums (paid at closing)",
    duties: "No representation of either party — ensures a clean, legal transfer of ownership",
    contactWhen: "After executed contract (to open escrow), throughout (for documents), and at closing"
  },
  {
    party: "Appraiser",
    role: "Licensed professional hired by the lender (paid by buyer) who determines the market value of the property. Their opinion protects the lender from over-lending.",
    compensation: "$400-700 typically, paid by buyer at application or closing",
    duties: "Independent and objective — cannot be influenced by buyer or seller to achieve a certain value",
    contactWhen: "Arranged by lender — usually 1-2 weeks after contract. Buyer and seller agent can provide comps"
  },
  {
    party: "HOA (Homeowners Association)",
    role: "Governs communities with deed restrictions and shared amenities. Collects dues, enforces covenants, and maintains common areas.",
    compensation: "Monthly/annual dues paid by homeowner (separate from mortgage)",
    duties: "Provides governing documents, financials, and resale certificate (in Texas) before closing",
    contactWhen: "Option period (review documents), before making an offer (research dues/rules), after closing (register)"
  },
  {
    party: "Real Estate Attorney",
    role: "In Texas, closings don't typically require attorneys (unlike some states). But attorneys may be used for: complex title issues, commercial transactions, contract disputes, and estate matters.",
    compensation: "Hourly or flat fee — varies widely",
    duties: "Provides legal advice — agents cannot give legal advice",
    contactWhen: "Complex situations, title issues, disputes, or commercial transactions"
  },
  {
    party: "County Appraisal District (CAD)",
    role: "Texas government office that sets the assessed (taxable) value of property for tax purposes each year. Different from market value and the lender's appraisal.",
    compensation: "No cost — government function funded by taxes",
    duties: "Sends annual value notices, processes homestead exemptions, handles protest hearings",
    contactWhen: "After closing (file homestead exemption), April-May annually (protest value if overassessed)"
  }
]
