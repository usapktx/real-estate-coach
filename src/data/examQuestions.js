// Real Estate Exam Question Bank
// Questions modeled after Texas TREC and national PSI/Pearson VUE exam formats
// Categories: Agency, Contracts, Finance, Ownership, Land Use, Valuation, Math, Disclosures, Texas Law, Ethics

export const examQuestions = [
  // ===== AGENCY (25 questions) =====
  {
    id: 1,
    question: "A real estate licensee who represents the seller in a transaction has a fiduciary duty primarily to:",
    options: ["The buyer", "The seller", "Both parties equally", "The real estate commission"],
    correct: 1,
    explanation: "A fiduciary duty means the agent must put the client's interests first. When a licensee represents the seller, all fiduciary duties (loyalty, confidentiality, disclosure, obedience, reasonable care, accounting) run to the seller—not the buyer.",
    topic: "Agency",
    state: "General"
  },
  {
    id: 2,
    question: "In Texas, which acronym describes the six fiduciary duties an agent owes to a client?",
    options: ["CAROLD", "OLDCAR", "CODAR", "DAROL"],
    correct: 1,
    explanation: "OLDCAR stands for Obedience, Loyalty, Disclosure, Confidentiality, Accounting, and Reasonable Care — the six fiduciary duties owed by an agent to their principal in Texas.",
    topic: "Agency",
    state: "Texas"
  },
  {
    id: 3,
    question: "The Information About Brokerage Services (IABS) form in Texas must be provided to prospective buyers or sellers:",
    options: ["Only at closing", "At the first substantive communication about real estate", "Only after a contract is signed", "Only when requested"],
    correct: 1,
    explanation: "Texas law (TREC Rule 531.20) requires licensees to provide the IABS notice at the first substantive communication — meaning the first meaningful conversation about real estate services, before entering any agency relationship.",
    topic: "Agency",
    state: "Texas"
  },
  {
    id: 4,
    question: "An agent who represents both the buyer and seller in the same transaction, with written consent from both, is called a:",
    options: ["Single agent", "Transaction broker", "Intermediary", "Subagent"],
    correct: 2,
    explanation: "In Texas, when a broker represents both parties in the same transaction with written consent, this is called an 'intermediary' relationship. This is defined in TRELA and differs from dual agency terminology used in other states.",
    topic: "Agency",
    state: "Texas"
  },
  {
    id: 5,
    question: "What is the primary purpose of a Buyer Representation Agreement?",
    options: ["To set the commission amount only", "To establish the exclusive agency relationship between buyer and broker", "To give the buyer the right to purchase a property", "To waive the buyer's right to inspect"],
    correct: 1,
    explanation: "A Buyer Representation Agreement creates a formal contractual agency relationship between the buyer and the broker. It establishes duties, compensation, exclusivity period, and geographic area. It protects both parties by clarifying the relationship.",
    topic: "Agency",
    state: "Texas"
  },
  {
    id: 6,
    question: "A listing agent learns that the seller's property has foundation problems not visible during inspection. The agent's duty is to:",
    options: ["Keep it confidential per fiduciary duty", "Disclose it to prospective buyers", "Only disclose if directly asked", "Include it in the MLS only"],
    correct: 1,
    explanation: "While agents owe confidentiality to clients, this duty does not extend to concealing material facts about the property. Texas law (TRELA) requires disclosure of material facts that affect the value or desirability of the property, even if the seller instructs otherwise.",
    topic: "Agency",
    state: "Texas"
  },
  {
    id: 7,
    question: "Which type of listing agreement gives the broker the exclusive right to sell AND earn a commission regardless of who finds the buyer?",
    options: ["Open listing", "Exclusive agency listing", "Net listing", "Exclusive right-to-sell listing"],
    correct: 3,
    explanation: "An exclusive right-to-sell listing guarantees the broker a commission if the property sells during the listing period, regardless of who procures the buyer — even if the seller finds the buyer themselves. This provides the strongest protection for the broker.",
    topic: "Agency",
    state: "General"
  },
  {
    id: 8,
    question: "In a subagency relationship, the cooperating broker and their agents legally represent:",
    options: ["The buyer", "The seller", "Both parties", "Neither party"],
    correct: 1,
    explanation: "In a subagency relationship, the cooperating (selling) broker is actually an agent of the seller, not the buyer. Even though the cooperating broker is showing the buyer property, their legal duty is to the seller. This is why buyers often need their own representation.",
    topic: "Agency",
    state: "General"
  },
  {
    id: 9,
    question: "When does an agency relationship created by a listing agreement typically terminate?",
    options: ["When the agent finds a buyer", "When the property closes", "At the expiration date stated in the agreement", "All of the above can terminate an agency"],
    correct: 3,
    explanation: "Agency relationships terminate in multiple ways: expiration of the agreement term, completion of the transaction (closing), mutual agreement, death or incapacity of either party, destruction of the property, or breach by either party. All listed options can terminate the listing.",
    topic: "Agency",
    state: "General"
  },
  {
    id: 10,
    question: "A Texas real estate salesperson wants to change sponsoring brokers. What must happen first?",
    options: ["The salesperson must retake the licensing exam", "The current broker must release the license through TREC", "The salesperson must wait 90 days", "Nothing — the salesperson can simply begin working for the new broker"],
    correct: 1,
    explanation: "Under TRELA, a sales agent's license is held by their sponsoring broker. To change brokers, the current broker must release the license through TREC's online system. A sales agent CANNOT practice under a new broker until the transfer is complete.",
    topic: "Agency",
    state: "Texas"
  },

  // ===== CONTRACTS (25 questions) =====
  {
    id: 11,
    question: "In Texas, the option period in a residential contract gives the buyer:",
    options: ["The right to demand repairs", "An unrestricted right to terminate the contract for any reason", "The right to extend the closing date", "The right to renegotiate the purchase price"],
    correct: 1,
    explanation: "The Texas option period (also called the termination option) gives the buyer an unrestricted right to terminate the contract for ANY reason by delivering written notice before the option period expires. The buyer pays an option fee for this right. It is not limited to inspection issues.",
    topic: "Contracts",
    state: "Texas"
  },
  {
    id: 12,
    question: "What are the four essential elements required to form a valid contract?",
    options: ["Offer, acceptance, consideration, and writing", "Offer, acceptance, consideration, and competent parties", "Competent parties, legal purpose, mutual consent, and consideration", "Writing, notarization, witnesses, and consideration"],
    correct: 2,
    explanation: "The four essential elements of a valid contract are: (1) Competent parties — legal age and mental capacity; (2) Legal purpose — lawful objective; (3) Mutual consent (offer and acceptance) — meeting of the minds; (4) Consideration — something of value exchanged. Real estate contracts also must be in writing to be enforceable under the Statute of Frauds.",
    topic: "Contracts",
    state: "General"
  },
  {
    id: 13,
    question: "Under the TREC One to Four Family Residential Contract, earnest money is typically held by:",
    options: ["The listing broker", "The buyer's agent", "An escrow agent (usually the title company)", "The seller directly"],
    correct: 2,
    explanation: "In Texas residential transactions, earnest money is almost always held by an escrow agent — typically the title company — rather than by the broker or seller. The title company is a neutral third party that holds funds safely until closing or until the contract terminates.",
    topic: "Contracts",
    state: "Texas"
  },
  {
    id: 14,
    question: "If a buyer's offer is rejected and a counteroffer is made by the seller, the original offer is:",
    options: ["Still binding on the buyer", "Terminated and replaced by the counteroffer", "Held in backup position", "Automatically accepted if the buyer doesn't respond"],
    correct: 1,
    explanation: "A counteroffer is legally a rejection of the original offer and a new offer by the seller. Once a counteroffer is made, the original offer is terminated. The buyer is no longer bound by their original offer and can accept, reject, or counter the seller's counteroffer.",
    topic: "Contracts",
    state: "General"
  },
  {
    id: 15,
    question: "Which of the following is NOT a contingency commonly found in a real estate purchase contract?",
    options: ["Financing contingency", "Inspection contingency", "Agent satisfaction contingency", "Appraisal contingency"],
    correct: 2,
    explanation: "Common contingencies include financing (the buyer must get a loan), inspection (satisfactory property condition), and appraisal (property must appraise at or above purchase price). An 'agent satisfaction contingency' is not a real or recognized contingency type in real estate contracts.",
    topic: "Contracts",
    state: "General"
  },
  {
    id: 16,
    question: "In Texas, TREC promulgated contract forms are:",
    options: ["Optional — agents may use any contract form they prefer", "Required to be used for most residential transactions by licensed agents", "Only required for new construction", "Only required for transactions over $500,000"],
    correct: 1,
    explanation: "Under TREC rules, Texas real estate license holders are required to use TREC-promulgated contract forms when applicable (such as the One to Four Family Residential Contract). Agents are NOT allowed to add conditions, but may add TREC-approved addenda. Using unauthorized forms can violate TRELA.",
    topic: "Contracts",
    state: "Texas"
  },
  {
    id: 17,
    question: "The Statute of Frauds requires that real estate contracts be:",
    options: ["Notarized", "In writing and signed by the parties to be charged", "Filed with the county clerk", "Reviewed by an attorney"],
    correct: 1,
    explanation: "The Statute of Frauds (applicable in all states) requires that contracts for the sale of real estate must be in writing and signed by the party to be held to the contract. Oral contracts for real estate are not legally enforceable.",
    topic: "Contracts",
    state: "General"
  },
  {
    id: 18,
    question: "What does 'time is of the essence' mean when included in a real estate contract?",
    options: ["The transaction must close within 30 days", "All deadlines in the contract are strict and must be met exactly as written", "The seller must respond to offers quickly", "The agent must work full time on the transaction"],
    correct: 1,
    explanation: "When 'time is of the essence' is included in a contract, it means all dates and deadlines are strict requirements, not mere guidelines. Missing a deadline — even by one day — can be grounds for the other party to declare the contract in default.",
    topic: "Contracts",
    state: "General"
  },
  {
    id: 19,
    question: "A buyer defaults on a real estate contract. Under the TREC One to Four Family Residential Contract, the seller's remedies include:",
    options: ["Only keeping the earnest money", "Keeping the earnest money OR suing for specific performance, but not both simultaneously", "Suing for three times the purchase price", "Automatically voiding all future offers from that buyer"],
    correct: 1,
    explanation: "Under the standard TREC contract, if a buyer defaults, the seller may: (1) terminate and keep the earnest money as liquidated damages, OR (2) enforce specific performance (sue to force the buyer to complete the purchase). The seller typically cannot pursue both remedies simultaneously.",
    topic: "Contracts",
    state: "Texas"
  },
  {
    id: 20,
    question: "An addendum to a contract is used to:",
    options: ["Replace the entire contract", "Add to or modify specific terms of an existing contract", "Cancel a contract", "Transfer a contract to another party"],
    correct: 1,
    explanation: "An addendum is a document that is added to a contract to add, modify, or clarify specific terms, while the rest of the original contract remains in effect. Both parties must sign the addendum for it to be valid. In Texas, TREC has approved standard addenda for common situations.",
    topic: "Contracts",
    state: "General"
  },

  // ===== FINANCE (20 questions) =====
  {
    id: 21,
    question: "What does LTV stand for, and what does it measure?",
    options: ["Loan to Value — the ratio of the mortgage amount to the property's appraised value", "Land Transfer Value — the tax basis for a property", "Long Term Value — the projected appreciation of a property", "Lender Transaction Value — the lender's total cost to originate a loan"],
    correct: 0,
    explanation: "LTV (Loan-to-Value) ratio measures how much of the property is financed by the loan versus the buyer's equity. It's calculated as: Loan Amount ÷ Appraised Value × 100. A lower LTV means more equity and less risk for the lender. Most conventional loans require at least 20% down (80% LTV) to avoid PMI.",
    topic: "Finance",
    state: "General"
  },
  {
    id: 22,
    question: "Private Mortgage Insurance (PMI) is typically required when:",
    options: ["The buyer has excellent credit", "The LTV ratio exceeds 80% on a conventional loan", "The loan amount exceeds $500,000", "The property is in a flood zone"],
    correct: 1,
    explanation: "PMI protects the lender (not the borrower) if the buyer defaults. It is required on conventional loans when the down payment is less than 20% (LTV over 80%). Once the loan balance drops to 80% LTV, borrowers can request PMI removal. FHA loans have a different insurance called MIP.",
    topic: "Finance",
    state: "General"
  },
  {
    id: 23,
    question: "An FHA loan is insured by:",
    options: ["Fannie Mae", "The Federal Housing Administration", "The Veterans Administration", "Private mortgage insurance companies"],
    correct: 1,
    explanation: "FHA loans are insured by the Federal Housing Administration, a division of HUD (Department of Housing and Urban Development). FHA insurance protects lenders against borrower default, allowing lenders to offer more favorable terms to buyers with smaller down payments (as low as 3.5%) or lower credit scores.",
    topic: "Finance",
    state: "General"
  },
  {
    id: 24,
    question: "In a fixed-rate mortgage, which component changes over the life of the loan?",
    options: ["The interest rate", "The monthly payment amount", "The proportion of principal vs. interest in each payment", "The loan balance relative to the property value"],
    correct: 2,
    explanation: "In a fixed-rate mortgage, the interest rate and monthly payment remain constant. However, the allocation between principal and interest changes each month through a process called amortization. Early payments are mostly interest; later payments are mostly principal as the balance decreases.",
    topic: "Finance",
    state: "General"
  },
  {
    id: 25,
    question: "A conventional loan backed by Fannie Mae or Freddie Mac is called a:",
    options: ["Portfolio loan", "Conforming loan", "Jumbo loan", "Bridge loan"],
    correct: 1,
    explanation: "A conforming loan meets the guidelines established by Fannie Mae (FNMA) and Freddie Mac (FHLMC), including loan limits set by the FHFA. These loans can be sold on the secondary market. Loans exceeding the conforming limit are called 'jumbo loans' and carry different underwriting standards.",
    topic: "Finance",
    state: "General"
  },
  {
    id: 26,
    question: "What does 'buying down the rate' mean in mortgage lending?",
    options: ["Negotiating a lower property price", "Paying discount points upfront to reduce the interest rate", "Getting a lower rate by making a larger down payment only", "Refinancing immediately after purchase"],
    correct: 1,
    explanation: "Buying down the rate means paying discount points (prepaid interest) at closing to permanently lower the interest rate on the loan. One point = 1% of the loan amount. This can make sense if the buyer plans to stay long enough for the monthly savings to offset the upfront cost (break-even analysis).",
    topic: "Finance",
    state: "General"
  },
  {
    id: 27,
    question: "Regulation Z (Truth in Lending Act) requires lenders to disclose:",
    options: ["The property's appraised value", "The APR (Annual Percentage Rate) and all finance charges", "The seller's net proceeds", "The real estate agent's commission"],
    correct: 1,
    explanation: "Regulation Z implements the Truth in Lending Act (TILA) and requires lenders to provide borrowers with a Loan Estimate within 3 business days of application, disclosing the APR (Annual Percentage Rate, which includes all fees), total finance charges, and payment schedule. This helps consumers compare loan offers.",
    topic: "Finance",
    state: "General"
  },
  {
    id: 28,
    question: "A VA loan benefit is available to:",
    options: ["Any first-time homebuyer", "Eligible veterans, active-duty service members, and surviving spouses", "Government employees only", "Buyers in rural areas only"],
    correct: 1,
    explanation: "VA loans are guaranteed by the Department of Veterans Affairs and are available to eligible veterans, active-duty service members, National Guard members, reservists, and surviving spouses of veterans who died in service. Key benefits: no down payment required, no PMI, competitive rates, and no loan limits for full entitlement.",
    topic: "Finance",
    state: "General"
  },
  {
    id: 29,
    question: "What is the debt-to-income (DTI) ratio used for in mortgage underwriting?",
    options: ["To calculate property taxes", "To measure the borrower's ability to repay by comparing monthly debt payments to gross income", "To determine the down payment amount", "To set the interest rate"],
    correct: 1,
    explanation: "DTI ratio compares a borrower's total monthly debt payments (including the proposed mortgage payment) to their gross monthly income. Most conventional loans require a back-end DTI of 43% or less. FHA may allow up to 50% with compensating factors. A lower DTI means better ability to afford the loan.",
    topic: "Finance",
    state: "General"
  },
  {
    id: 30,
    question: "What is an adjustable-rate mortgage (ARM), and what does '5/1 ARM' mean?",
    options: ["A mortgage with 5 lenders; adjusts annually", "A fixed rate for 5 years, then adjusts every 1 year after", "A mortgage requiring 5% down, adjusting every year", "A 5-year balloon payment loan"],
    correct: 1,
    explanation: "An ARM has an interest rate that changes after an initial fixed period. A '5/1 ARM' has a fixed rate for the first 5 years, then adjusts every 1 year based on a market index (like SOFR) plus a margin. ARMs carry interest rate risk but often offer lower initial rates than fixed-rate mortgages.",
    topic: "Finance",
    state: "General"
  },

  // ===== PROPERTY OWNERSHIP & RIGHTS (15 questions) =====
  {
    id: 31,
    question: "What does 'fee simple absolute' ownership mean?",
    options: ["Ownership of a condo unit only", "The highest form of freehold ownership with no restrictions", "Ownership subject to life estate conditions", "Ownership with mineral rights excluded"],
    correct: 1,
    explanation: "Fee simple absolute is the highest and most complete form of property ownership. The owner has the right to use, sell, lease, encumber, or transfer the property with no restrictions other than public regulations (zoning, etc.). It is inheritable and can last indefinitely — the 'ideal' form of ownership.",
    topic: "Ownership",
    state: "General"
  },
  {
    id: 32,
    question: "Two people own a property as joint tenants with right of survivorship. If one owner dies, the property:",
    options: ["Passes to the deceased's heirs via their will", "Goes through probate before transfer", "Automatically passes to the surviving joint tenant", "Is split 50/50 between the heirs and the survivor"],
    correct: 2,
    explanation: "Joint tenancy includes the right of survivorship — when one joint tenant dies, their share automatically passes to the surviving joint tenant(s) by operation of law, bypassing probate entirely. This is one of the key advantages of joint tenancy over tenancy in common, where shares pass through the owner's estate.",
    topic: "Ownership",
    state: "General"
  },
  {
    id: 33,
    question: "In Texas, property owned by a married couple that was acquired during the marriage is generally classified as:",
    options: ["Separate property", "Community property", "Tenants in common", "Joint tenancy"],
    correct: 1,
    explanation: "Texas is one of 9 community property states. Property acquired during marriage (with marital funds) belongs equally to both spouses. Separate property includes property owned before marriage, received as a gift, or inherited. This distinction is critical in divorce, death, and real estate transactions in Texas.",
    topic: "Ownership",
    state: "Texas"
  },
  {
    id: 34,
    question: "A mechanic's lien can be placed on a property by:",
    options: ["The county for unpaid property taxes", "A contractor who performed work on the property and was not paid", "A neighboring property owner who is owed money", "The mortgage lender for late payments"],
    correct: 1,
    explanation: "A mechanic's lien (or materialman's lien) is a hold on property placed by a contractor, subcontractor, or material supplier who performed work or provided materials and was not paid. In Texas, the process for filing mechanic's liens is strict and has specific deadlines under the Texas Property Code.",
    topic: "Ownership",
    state: "General"
  },
  {
    id: 35,
    question: "An easement gives its holder the right to:",
    options: ["Own a portion of another's land", "Use another person's land for a specific purpose", "Prevent development on neighboring property", "Receive rent from a neighboring property"],
    correct: 1,
    explanation: "An easement is a non-possessory right to use another's land for a specific, limited purpose (such as a driveway, utility lines, or drainage). The easement holder doesn't own the land — they just have a right to use it. Easements run with the land and typically transfer with the property when sold.",
    topic: "Ownership",
    state: "General"
  },
  {
    id: 36,
    question: "What is a deed restriction (also called a restrictive covenant)?",
    options: ["A government zoning regulation", "A private limitation on how property can be used, recorded in the deed", "A mortgage lender's requirement", "A real estate agent's commission limitation"],
    correct: 1,
    explanation: "Deed restrictions are private agreements recorded in the deed (or in a Declaration of Covenants) that limit how property can be used. They may prohibit certain building types, set minimum square footage, require HOA approval for modifications, etc. They are enforceable by other property owners in the subdivision, not by the government.",
    topic: "Ownership",
    state: "General"
  },
  {
    id: 37,
    question: "The principle of 'bundle of rights' in real estate refers to:",
    options: ["Federal consumer protection laws", "The collection of legal rights that come with property ownership", "The rights of tenants under a lease", "The rights of lenders under a mortgage"],
    correct: 1,
    explanation: "The 'bundle of rights' is a legal concept that describes property ownership as a collection of individual rights including: the right to use, possess, encumber (mortgage), exclude others, and dispose of (sell or gift) the property. These rights can be separated — for example, you can grant an easement or lease while retaining ownership.",
    topic: "Ownership",
    state: "General"
  },

  // ===== LAND USE & REGULATIONS (10 questions) =====
  {
    id: 38,
    question: "Zoning laws are an example of which government power?",
    options: ["Eminent domain", "Escheat", "Police power", "Taxation"],
    correct: 2,
    explanation: "Zoning is an exercise of police power — the government's authority to regulate private activity for the public health, safety, and welfare. Zoning restricts how land can be used (residential, commercial, industrial) without compensating owners. Eminent domain is the power to take property with compensation. Escheat returns property to the state when someone dies without heirs.",
    topic: "Land Use",
    state: "General"
  },
  {
    id: 39,
    question: "What is a variance in zoning law?",
    options: ["A rezoning of a property to a different use category", "An exception from a specific zoning requirement granted to a property owner", "A temporary zoning change for construction projects", "A legal challenge to an existing zoning ordinance"],
    correct: 1,
    explanation: "A variance is an official permission to deviate from a specific zoning requirement (such as setback lines or height limits) due to unique hardship created by the property's characteristics. It does NOT change the zoning classification. Property owners apply to the zoning board of adjustment (ZBA) for variances.",
    topic: "Land Use",
    state: "General"
  },
  {
    id: 40,
    question: "Eminent domain is the government's power to:",
    options: ["Tax real property", "Regulate land use through zoning", "Take private property for public use with just compensation", "Inherit property when owners die without heirs"],
    correct: 2,
    explanation: "Eminent domain (also called condemnation) is the constitutional power of government entities to take private property for public use, provided they pay the owner 'just compensation' (fair market value). The 5th Amendment requires this. Examples include roads, schools, and utility easements. Inverse condemnation occurs when government action reduces value without formal taking.",
    topic: "Land Use",
    state: "General"
  },

  // ===== VALUATION & APPRAISAL (15 questions) =====
  {
    id: 41,
    question: "The sales comparison approach to appraisal is BEST used for:",
    options: ["Unique commercial properties with few comparables", "Single-family homes in active markets with many similar recent sales", "New construction where no sales exist yet", "Income-producing properties like apartment buildings"],
    correct: 1,
    explanation: "The sales comparison approach (market data approach) compares the subject property to recently sold similar properties (comparables or 'comps'). It works best when there are many recent, similar sales — making it ideal for residential properties in active markets. For unique or income-producing properties, other approaches (cost or income) may be more appropriate.",
    topic: "Valuation",
    state: "General"
  },
  {
    id: 42,
    question: "What is capitalization rate (cap rate) used for in real estate appraisal?",
    options: ["Calculating property taxes", "Converting net operating income (NOI) into a value estimate for income-producing property", "Determining maximum loan amounts", "Calculating depreciation for tax purposes"],
    correct: 1,
    explanation: "Cap rate = Net Operating Income ÷ Property Value (or NOI ÷ Cap Rate = Value). It's used in the income approach to value income-producing properties (commercial, apartments). A 6% cap rate on a property with $60,000 NOI yields a $1,000,000 value. Higher cap rates generally indicate more risk or less desirable markets.",
    topic: "Valuation",
    state: "General"
  },
  {
    id: 43,
    question: "The principle of substitution states that:",
    options: ["One property can be substituted for another in a transaction", "A buyer will pay no more for a property than the cost of acquiring an equally desirable substitute", "Properties in the same area have similar values", "Improvements to a property increase value by the same amount as their cost"],
    correct: 1,
    explanation: "The principle of substitution is the foundation of all three appraisal approaches. It states that an informed buyer will pay no more for a property than the cost of acquiring an equally desirable substitute. This means properties compete with alternatives, setting an upper limit on value.",
    topic: "Valuation",
    state: "General"
  },
  {
    id: 44,
    question: "What is 'functional obsolescence' in an appraisal context?",
    options: ["Physical deterioration from normal use", "A loss in value due to outdated design, features, or layout that no longer meet market demand", "Economic decline in the surrounding neighborhood", "Damage from natural disasters"],
    correct: 1,
    explanation: "Functional obsolescence is a loss in value caused by outmoded design or features within the property itself — not physical wear. Examples: a four-bedroom house with only one bathroom, outdated floor plans, inadequate electrical systems for modern needs, or low ceiling heights. It can be curable (fixable at reasonable cost) or incurable.",
    topic: "Valuation",
    state: "General"
  },
  {
    id: 45,
    question: "In a competitive market analysis (CMA), a real estate agent uses comparable sales to:",
    options: ["Replace a licensed appraisal for mortgage purposes", "Help a seller set an appropriate listing price or a buyer determine a fair offer price", "Calculate property taxes", "Determine the exact legal value for insurance purposes"],
    correct: 1,
    explanation: "A CMA (Comparative Market Analysis) is a tool used by real estate agents to help clients understand market value based on recent sales of comparable properties. It is NOT a substitute for a licensed appraisal (required by lenders). Agents use CMAs for pricing strategies — listing price recommendations and buyer offer guidance.",
    topic: "Valuation",
    state: "General"
  },

  // ===== DISCLOSURES (10 questions) =====
  {
    id: 46,
    question: "The Seller's Disclosure Notice (SDN) in Texas is required to be provided by the seller:",
    options: ["Only for properties built before 1978", "For most residential property sales, disclosing known material defects", "Only when the buyer's inspector finds problems", "Only for properties in HOAs"],
    correct: 1,
    explanation: "Texas Property Code §5.008 requires sellers of most single-family residential properties to provide a Seller's Disclosure Notice (SDN) to buyers. The SDN discloses the seller's known material defects — structural, mechanical, environmental issues, and more. Failure to disclose can result in rescission of the contract or lawsuits for damages.",
    topic: "Disclosures",
    state: "Texas"
  },
  {
    id: 47,
    question: "Federal law requires disclosure of known lead-based paint hazards for residential properties built before:",
    options: ["1960", "1968", "1978", "1986"],
    correct: 2,
    explanation: "The Residential Lead-Based Paint Hazard Reduction Act (1992) requires sellers and landlords of housing built before 1978 to disclose known lead-based paint hazards. Buyers must receive the EPA pamphlet 'Protect Your Family from Lead in Your Home' and have a 10-day inspection period. Lead was banned in residential paint in 1978.",
    topic: "Disclosures",
    state: "General"
  },
  {
    id: 48,
    question: "What is a material fact in real estate that MUST be disclosed?",
    options: ["Any positive feature that increases value", "Any fact that would likely affect a reasonable person's decision to buy or the price they'd pay", "Only structural defects discovered during inspection", "Only facts required by the listing agreement"],
    correct: 1,
    explanation: "A material fact is any information that would significantly affect a reasonable person's decision to purchase the property or the price they'd pay. This includes known defects, deaths on the property in some states, flooding history, neighbor disputes, HOA issues, and more. Agents have an affirmative duty to disclose material facts even without being asked.",
    topic: "Disclosures",
    state: "General"
  },

  // ===== REAL ESTATE MATH (15 questions) =====
  {
    id: 49,
    question: "A property sells for $350,000. The listing broker and buyer's broker each receive 3% of the sale price. How much total commission is paid?",
    options: ["$10,500", "$21,000", "$17,500", "$14,000"],
    correct: 1,
    explanation: "Total commission = $350,000 × 6% (3% + 3%) = $21,000. Each broker receives $10,500. Note: Commissions are always negotiable and are not set by law. This is just an example calculation. The listing broker typically shares a portion with cooperating (buyer's) brokers.",
    topic: "Math",
    state: "General"
  },
  {
    id: 50,
    question: "A buyer purchases a home for $425,000 and puts 20% down. What is the loan amount?",
    options: ["$85,000", "$340,000", "$350,000", "$380,000"],
    correct: 1,
    explanation: "Down payment = $425,000 × 20% = $85,000. Loan amount = $425,000 - $85,000 = $340,000. The LTV ratio would be $340,000 ÷ $425,000 = 80%. At 80% LTV on a conventional loan, no PMI is required.",
    topic: "Math",
    state: "General"
  },
  {
    id: 51,
    question: "A property has annual gross rents of $48,000, expenses of $18,000, and a cap rate of 7%. What is the property's estimated value?",
    options: ["$428,571", "$685,714", "$257,142", "$360,000"],
    correct: 0,
    explanation: "NOI = Gross Rents - Expenses = $48,000 - $18,000 = $30,000. Value = NOI ÷ Cap Rate = $30,000 ÷ 0.07 = $428,571. The income capitalization formula is: Value = NOI ÷ Cap Rate. This is the core formula for valuing income-producing properties.",
    topic: "Math",
    state: "General"
  },
  {
    id: 52,
    question: "If a home was bought for $280,000 and sold 5 years later for $350,000, what is the percentage appreciation?",
    options: ["20%", "25%", "70%", "15%"],
    correct: 1,
    explanation: "Appreciation % = (Sold Price - Purchase Price) ÷ Purchase Price × 100 = ($350,000 - $280,000) ÷ $280,000 × 100 = $70,000 ÷ $280,000 × 100 = 25%.",
    topic: "Math",
    state: "General"
  },
  {
    id: 53,
    question: "A rectangular lot is 150 feet wide and 200 feet deep. How many acres is this? (1 acre = 43,560 sq ft)",
    options: ["0.69 acres", "0.86 acres", "1.15 acres", "0.55 acres"],
    correct: 0,
    explanation: "Area = 150 ft × 200 ft = 30,000 sq ft. Acres = 30,000 ÷ 43,560 = 0.689 acres, which rounds to approximately 0.69 acres. Always memorize: 1 acre = 43,560 square feet, a common conversion on the real estate exam.",
    topic: "Math",
    state: "General"
  },
  {
    id: 54,
    question: "A seller nets $285,000 after paying a 6% commission and $3,000 in closing costs. What was the original selling price?",
    options: ["$306,383", "$303,191", "$300,000", "$312,766"],
    correct: 1,
    explanation: "Let P = selling price. Net = P - 0.06P - $3,000 = 0.94P - $3,000 = $285,000. Therefore: 0.94P = $288,000, P = $288,000 ÷ 0.94 = $306,383. Working backwards from net proceeds: add back closing costs to get $288,000, then divide by (1 - commission rate).",
    topic: "Math",
    state: "General"
  },

  // ===== TEXAS-SPECIFIC LAWS & REGULATIONS (20 questions) =====
  {
    id: 55,
    question: "TREC stands for:",
    options: ["Texas Real Estate Commission", "Texas Real Estate Council", "Texas Residential Exchange Corporation", "Texas Real Estate Cooperative"],
    correct: 0,
    explanation: "TREC stands for the Texas Real Estate Commission, which is the state agency that regulates real estate brokers, sales agents, inspectors, and appraisers in Texas. TREC enforces TRELA (Texas Real Estate License Act) and issues, renews, and can revoke real estate licenses.",
    topic: "Texas Law",
    state: "Texas"
  },
  {
    id: 56,
    question: "How many hours of qualifying education does a Texas real estate sales agent applicant need before applying for a license?",
    options: ["150 hours", "180 hours", "210 hours", "240 hours"],
    correct: 1,
    explanation: "Texas requires 180 hours of qualifying education (6 courses × 30 hours each): Principles of Real Estate I, Principles of Real Estate II, Law of Agency, Law of Contracts, Promulgated Contract Forms, and Real Estate Finance. These must be completed at a TREC-approved education provider.",
    topic: "Texas Law",
    state: "Texas"
  },
  {
    id: 57,
    question: "After passing the Texas real estate exam, how long does an applicant have to apply for their license before the exam results expire?",
    options: ["90 days", "1 year", "6 months", "2 years"],
    correct: 2,
    explanation: "In Texas, exam results are valid for 1 year from the date of passing. However, TREC applications must be submitted within the exam validity period. Applicants should apply promptly after passing to avoid needing to retake the exam.",
    topic: "Texas Law",
    state: "Texas"
  },
  {
    id: 58,
    question: "How long must a Texas real estate broker keep transaction records?",
    options: ["2 years", "3 years", "5 years", "7 years"],
    correct: 2,
    explanation: "Under TREC rules, Texas real estate brokers must keep copies of all documents related to transactions for at least 4 years from the date of closing or the date the transaction was terminated. This includes contracts, correspondence, disclosures, and financial records.",
    topic: "Texas Law",
    state: "Texas"
  },
  {
    id: 59,
    question: "In Texas, the homestead exemption protects a homeowner's primary residence from:",
    options: ["Property taxes entirely", "Forced sale by most creditors (with exceptions for mortgage, tax liens, and home equity loans)", "All liens including mechanic's liens", "Federal IRS tax liens"],
    correct: 1,
    explanation: "Texas has one of the strongest homestead protections in the nation. The homestead cannot be forced to be sold to satisfy most debt judgments (e.g., credit cards, personal loans). However, it CAN be sold to pay: property taxes, purchase-money mortgages, home equity loans/HELOCs, and mechanics' liens.",
    topic: "Texas Law",
    state: "Texas"
  },
  {
    id: 60,
    question: "The Texas Property Code requires that a Seller's Disclosure Notice be provided to the buyer:",
    options: ["At closing", "Before or at the time the contract is executed", "Within 30 days of contract execution", "Only if the buyer requests it in writing"],
    correct: 1,
    explanation: "Under Texas Property Code §5.008, the seller must deliver the Seller's Disclosure Notice (SDN) to the buyer before the purchase contract is executed. If delivered after execution, the buyer may terminate the contract within a specified period after receipt. This protects buyers from undisclosed material defects.",
    topic: "Texas Law",
    state: "Texas"
  },
  {
    id: 61,
    question: "Under Texas law, a real estate licensee who practices without a current, valid license is subject to:",
    options: ["A warning letter only", "A civil lawsuit from the client", "Criminal penalties and TREC disciplinary action", "Automatic license renewal after payment of a fine"],
    correct: 2,
    explanation: "Practicing real estate without a current, valid Texas license is a Class A misdemeanor (or higher offense for subsequent violations) under TRELA. It can also result in TREC disciplinary action and civil liability. There is no such thing as 'practicing on an expired license temporarily.'",
    topic: "Texas Law",
    state: "Texas"
  },
  {
    id: 62,
    question: "What is the 'pocket listing' rule in Texas regarding MLS?",
    options: ["All listings must be submitted to MLS within 24 hours of signing", "Brokers can keep listings off MLS indefinitely without penalty", "Sellers can opt out of MLS submission with written consent", "MLS submission is optional for all brokers"],
    correct: 2,
    explanation: "While NAR's Clear Cooperation Policy (adopted by most Texas MLSs) requires MLS submission within one business day of marketing, sellers can opt out with a written Seller Exemption form. Without a signed exemption, agents cannot market a listing publicly without submitting it to MLS. The goal is to ensure fair market access.",
    topic: "Texas Law",
    state: "Texas"
  },

  // ===== PROFESSIONAL PRACTICES & ETHICS (15 questions) =====
  {
    id: 63,
    question: "The Code of Ethics of the National Association of REALTORS® applies to:",
    options: ["All real estate licensees nationwide", "Only members of NAR (REALTORS®)", "Only brokers, not sales agents", "Only commercial real estate agents"],
    correct: 1,
    explanation: "NAR's Code of Ethics applies only to members of NAR who use the REALTOR® trademark. Not all real estate licensees are REALTORS® — that designation requires membership in NAR. The Code has 17 Articles covering duties to clients, the public, and other REALTORS®.",
    topic: "Ethics",
    state: "General"
  },
  {
    id: 64,
    question: "Steering is the illegal practice of:",
    options: ["Directing investors to certain properties based on return on investment", "Guiding buyers toward or away from certain areas based on protected class characteristics", "Advising sellers to set higher prices in certain neighborhoods", "Showing only properties that earn the agent the highest commission"],
    correct: 1,
    explanation: "Steering is a violation of the Fair Housing Act. It involves directing or discouraging buyers from viewing homes in certain areas because of their race, color, religion, sex, national origin, disability, or familial status. Even subtle 'suggestions' about neighborhood demographics can constitute illegal steering.",
    topic: "Ethics",
    state: "General"
  },
  {
    id: 65,
    question: "The Fair Housing Act of 1968 prohibits discrimination based on which protected classes?",
    options: ["Race, color, religion, sex, national origin, disability, and familial status", "Race, age, religion, sex, national origin, disability, and sexual orientation", "Race, color, religion, sex, national origin, disability, familial status, and marital status", "Race, color, national origin, sex, and disability only"],
    correct: 0,
    explanation: "The federal Fair Housing Act protects 7 classes: Race, Color, Religion, Sex, National Origin, Disability (added 1988), and Familial Status (added 1988). Many states and localities add additional protections (age, sexual orientation, marital status, source of income, etc.). Texas adds no additional protected classes at the state level.",
    topic: "Ethics",
    state: "General"
  },
  {
    id: 66,
    question: "Blockbusting (panic peddling) is the illegal practice of:",
    options: ["Bidding on bank-owned properties at auction", "Inducing property owners to sell by suggesting that a protected class is moving into the area, which will lower values", "Buying properties in bulk to control market prices", "Advertising properties with inflated square footage"],
    correct: 1,
    explanation: "Blockbusting violates the Fair Housing Act. It involves encouraging homeowners to sell quickly (often at lower prices) by suggesting that members of a protected class are moving into the neighborhood and that property values will decline. Real estate licensees who engage in blockbusting can face federal prosecution.",
    topic: "Ethics",
    state: "General"
  },
  {
    id: 67,
    question: "Redlining is illegal because it involves:",
    options: ["Marking up properties before listing them on MLS", "Denying loans or insurance based on the racial or ethnic composition of a neighborhood rather than individual creditworthiness", "Increasing commission rates in certain zip codes", "Using red ink on contracts to highlight important clauses"],
    correct: 1,
    explanation: "Redlining refers to the discriminatory practice of refusing to provide loans, insurance, or other financial services to residents of certain neighborhoods based on their racial composition — not on the creditworthiness of individual applicants. It is illegal under the Fair Housing Act and the Equal Credit Opportunity Act.",
    topic: "Ethics",
    state: "General"
  },
  {
    id: 68,
    question: "An agent who receives undisclosed compensation from a third party (like a mortgage broker or contractor) during a transaction is guilty of:",
    options: ["Price fixing", "Undisclosed dual compensation / kickbacks, which violates RESPA", "Commingling", "Conversion"],
    correct: 1,
    explanation: "RESPA (Real Estate Settlement Procedures Act) prohibits kickbacks and unearned fees in federally related mortgage transactions. Agents must disclose any referral fees or compensation from settlement service providers. Violations can result in fines, license suspension, and criminal charges.",
    topic: "Ethics",
    state: "General"
  },

  // ===== TITLE & CLOSING (10 questions) =====
  {
    id: 69,
    question: "Title insurance in a real estate transaction protects against:",
    options: ["Future damage to the property", "Defects in the title that existed before the purchase date", "Interest rate changes", "Property tax increases"],
    correct: 1,
    explanation: "Title insurance is a one-time premium paid at closing that protects against title defects that EXISTED before purchase — such as unknown liens, forged deeds, undisclosed heirs, errors in public records, and survey problems. Owner's title insurance protects the buyer; lender's title insurance (required by most lenders) protects the mortgage lender.",
    topic: "Title",
    state: "General"
  },
  {
    id: 70,
    question: "What is a deed?",
    options: ["A mortgage document pledging property as collateral", "The legal document that transfers ownership of real property from one party to another", "A lease agreement for real property", "The title insurance policy"],
    correct: 1,
    explanation: "A deed is the legal instrument that transfers title (ownership) of real property. For a deed to be valid, it must: identify the grantor and grantee, contain words of conveyance, describe the property (legal description), be signed by the grantor, and be delivered and accepted. Recording the deed protects the grantee's ownership.",
    topic: "Title",
    state: "General"
  },
  {
    id: 71,
    question: "A general warranty deed provides the MOST protection to a buyer because the grantor warrants:",
    options: ["Title only against their own acts", "Title against all defects throughout the property's entire history", "That the property is free of physical defects", "Only that they have the right to convey the property"],
    correct: 1,
    explanation: "A general warranty deed (the most protective deed type) provides the grantor's warranty against ALL title defects, regardless of when they arose — including defects from before the grantor owned the property. This is the standard deed in most residential transactions. A special warranty deed only covers the grantor's ownership period.",
    topic: "Title",
    state: "General"
  },
  {
    id: 72,
    question: "RESPA requires the delivery of the Closing Disclosure to the borrower at least how many business days before closing?",
    options: ["1 business day", "3 business days", "5 business days", "7 business days"],
    correct: 1,
    explanation: "Under the TILA-RESPA Integrated Disclosure (TRID) rules, the lender must deliver the Closing Disclosure (CD) to the borrower at least 3 business days before the consummation of the loan. This allows borrowers to review all final loan terms and closing costs and ask questions before the closing date.",
    topic: "Title",
    state: "General"
  },
  {
    id: 73,
    question: "What is proration at closing used for?",
    options: ["Calculating real estate commissions", "Fairly dividing ongoing property expenses (like taxes and HOA dues) between buyer and seller based on ownership dates", "Determining the appraisal value", "Calculating title insurance premiums"],
    correct: 1,
    explanation: "Proration at closing divides ongoing expenses between buyer and seller based on the closing date. For example, if property taxes are $3,600/year and closing is on July 1st, the seller owes 6 months of taxes ($1,800) as a credit to the buyer. Proration applies to taxes, HOA dues, prepaid insurance, and rents from investment properties.",
    topic: "Title",
    state: "General"
  },

  // ===== LEASING & PROPERTY MANAGEMENT (10 questions) =====
  {
    id: 74,
    question: "A lease is a contract that grants a tenant the right of:",
    options: ["Ownership of the property", "Exclusive possession and use of the property for a defined period in exchange for rent", "First refusal to purchase the property", "Unlimited use of the property without restrictions"],
    correct: 1,
    explanation: "A lease is a contract granting the tenant the right to exclusive possession and use of the property for a specified time period in exchange for rent payments. The landlord retains ownership (title) but cannot interfere with the tenant's quiet enjoyment of the property during the lease term.",
    topic: "Leasing",
    state: "General"
  },
  {
    id: 75,
    question: "A gross lease (as used in residential rentals) means that:",
    options: ["The tenant pays all property expenses", "The landlord pays all property expenses (taxes, insurance, maintenance) and the tenant pays a fixed rent", "The rent is based on a percentage of the tenant's income", "The tenant pays rent plus a pro-rated share of operating expenses"],
    correct: 1,
    explanation: "In a gross lease (most common in residential rentals), the tenant pays a fixed monthly rent and the landlord covers operating expenses (property taxes, insurance, maintenance, sometimes utilities). This provides cost predictability for tenants. Commercial leases are often net leases where tenants pay some or all operating expenses.",
    topic: "Leasing",
    state: "General"
  },

  // ===== INVESTMENT & TAX (10 questions) =====
  {
    id: 76,
    question: "Under Section 1031 of the tax code, a real estate investor can defer capital gains tax by:",
    options: ["Holding a property for more than one year before selling", "Exchanging investment property for like-kind investment property within specific time limits", "Donating the property to charity", "Refinancing rather than selling the property"],
    correct: 1,
    explanation: "A 1031 exchange (like-kind exchange) allows investors to defer capital gains tax when selling investment/business property if they reinvest the proceeds into a 'like-kind' property. Rules: identify replacement property within 45 days of sale, close on replacement within 180 days, use a qualified intermediary to hold funds.",
    topic: "Investment",
    state: "General"
  },
  {
    id: 77,
    question: "Depreciation in real estate taxation refers to:",
    options: ["A physical decrease in property value", "An annual tax deduction for the theoretical wear and obsolescence of income property improvements", "The decline in market value due to neighborhood changes", "Interest deductions on a mortgage"],
    correct: 1,
    explanation: "For tax purposes, the IRS allows investors to deduct depreciation on income-producing property as a non-cash expense. Residential rental property depreciates over 27.5 years; commercial over 39 years. Land cannot be depreciated. This deduction reduces taxable income even if the property is appreciating in market value.",
    topic: "Investment",
    state: "General"
  },
  {
    id: 78,
    question: "Positive cash flow from a rental property occurs when:",
    options: ["The property appreciates in value", "Rental income exceeds all operating expenses and mortgage payments", "The owner refinances at a lower rate", "The property's equity exceeds 50%"],
    correct: 1,
    explanation: "Cash flow = Rental Income - Operating Expenses - Mortgage Payments (debt service). Positive cash flow means the property generates more rent than it costs to operate and service the debt. This is different from equity buildup (from principal paydown) and appreciation — both of which create wealth but not immediate cash flow.",
    topic: "Investment",
    state: "General"
  },

  // ===== ADDITIONAL GENERAL QUESTIONS =====
  {
    id: 79,
    question: "The Multiple Listing Service (MLS) is primarily used for:",
    options: ["Processing real estate license applications", "Sharing property listing information among real estate brokers to cooperate in finding buyers", "Conducting property auctions", "Filing property tax assessments"],
    correct: 1,
    explanation: "The MLS is a cooperative database maintained by real estate brokers where they share listing information with other brokers. By agreeing to cooperate and split commissions, MLS members collectively expose listings to the broadest pool of buyers. Access is typically limited to licensed real estate agents.",
    topic: "Professional Practices",
    state: "General"
  },
  {
    id: 80,
    question: "Commingling of funds means a real estate broker has:",
    options: ["Combined their own personal funds with client trust/escrow funds", "Shared a listing with another broker", "Mixed residential and commercial listings in one portfolio", "Combined buyer and seller contact information in one database"],
    correct: 0,
    explanation: "Commingling is the illegal practice of mixing a client's trust funds or escrow deposits with the broker's personal or operating funds. Brokers must maintain separate trust/escrow accounts for client funds. Commingling (and the related crime of conversion — actually using those funds) is grounds for license revocation.",
    topic: "Professional Practices",
    state: "General"
  },
  {
    id: 81,
    question: "A net listing is one where the broker's commission is:",
    options: ["Split equally between all agents involved", "The difference between the sale price and a minimum amount the seller wants to net", "3% of the sale price, standard across all transactions", "Negotiated after the property sells"],
    correct: 1,
    explanation: "In a net listing, the seller sets a minimum net amount they want, and the broker keeps anything above that as commission. Example: Seller wants $300,000 net; broker sells for $350,000 and keeps $50,000. Net listings are illegal in many states and heavily discouraged (TREC can discipline for overreaching). Texas licensees should avoid them.",
    topic: "Professional Practices",
    state: "General"
  },
  {
    id: 82,
    question: "The word 'REALTOR®' is:",
    options: ["A generic term for any licensed real estate agent", "A federally registered trademark that can only be used by members of the National Association of REALTORS®", "A Texas state license designation", "Any agent who has passed the real estate exam"],
    correct: 1,
    explanation: "REALTOR® is a federally registered trademark belonging to the National Association of REALTORS® (NAR). Only paid NAR members are entitled to use the term. Not all real estate licensees are REALTORS®. The designation implies adherence to NAR's Code of Ethics and additional professional standards.",
    topic: "Professional Practices",
    state: "General"
  },
  {
    id: 83,
    question: "What is a 'procuring cause' in real estate?",
    options: ["The reason a property was listed for sale", "The broker whose uninterrupted effort resulted in the sale — used to determine who earns the commission", "The cause of a contract dispute", "The legal description on a deed"],
    correct: 1,
    explanation: "Procuring cause is the standard used to determine which broker is entitled to a commission when there is a dispute. The 'procuring cause' is the agent whose unbroken series of events led directly to the closing of the transaction. If a buyer switches agents during a transaction, disputes over procuring cause go to NAR arbitration.",
    topic: "Professional Practices",
    state: "General"
  },
  {
    id: 84,
    question: "What does 'as-is' mean in a real estate contract?",
    options: ["The seller will make all necessary repairs before closing", "The buyer accepts the property in its current condition without requiring the seller to make repairs", "The property is being sold with all furniture included", "The price is non-negotiable"],
    correct: 1,
    explanation: "An 'as-is' sale means the buyer accepts the property in its current condition — the seller agrees to make no repairs. However, the buyer still has the right to inspect the property and may terminate if they are not satisfied. Sellers in Texas are still required to disclose known defects in the Seller's Disclosure Notice.",
    topic: "Contracts",
    state: "General"
  },
  {
    id: 85,
    question: "In Texas, what is the role of a title company in a residential closing?",
    options: ["To represent the buyer's interests exclusively", "To serve as a neutral third party handling escrow, performing title search, issuing title insurance, and conducting the closing", "To appraise the property", "To inspect the property for defects"],
    correct: 1,
    explanation: "In Texas, title companies play a central role in residential closings. They conduct title searches to verify clear ownership, hold earnest money in escrow, prepare closing documents, issue title insurance to both buyer and lender, and disburse all funds at closing. Texas does not typically require attorneys at closings (unlike some states).",
    topic: "Title",
    state: "Texas"
  },
  {
    id: 86,
    question: "Which of the following BEST describes an 'arm's length transaction'?",
    options: ["A transaction between family members with special pricing", "A transaction between unrelated, independent parties acting in their own best interests", "A transaction conducted entirely online without meeting in person", "A transaction where both parties use the same agent"],
    correct: 1,
    explanation: "An arm's length transaction occurs between two parties who are independent, unrelated, and acting in their own self-interest — each trying to get the best deal. This produces market value. Non-arm's length transactions (family sales, foreclosures, distressed sales) may not reflect true market value and must be adjusted in appraisals.",
    topic: "Valuation",
    state: "General"
  },
  {
    id: 87,
    question: "If a property's assessed value for tax purposes is $320,000 and the tax rate is $2.50 per $100 of assessed value, what is the annual property tax?",
    options: ["$7,200", "$8,000", "$6,400", "$9,600"],
    correct: 1,
    explanation: "Property tax = (Assessed Value ÷ 100) × Tax Rate = ($320,000 ÷ 100) × $2.50 = 3,200 × $2.50 = $8,000 per year. In Texas, property tax rates are expressed per $100 of assessed value and vary by taxing entity (school district, city, county, etc.).",
    topic: "Math",
    state: "General"
  },
  {
    id: 88,
    question: "Which of the following describes a 'short sale' in real estate?",
    options: ["A quick sale that closes in under 30 days", "A sale in which the lender agrees to accept less than the full mortgage balance owed", "A sale of properties smaller than 1,000 square feet", "A tax sale where the property is sold quickly at auction"],
    correct: 1,
    explanation: "A short sale occurs when the lender agrees to accept less than the full loan balance as full payoff — allowing the homeowner to sell the property for less than what is owed. It requires lender approval and is often used as an alternative to foreclosure. The seller typically receives no proceeds. The deficiency may or may not be forgiven depending on the agreement.",
    topic: "Finance",
    state: "General"
  },
  {
    id: 89,
    question: "What is the purpose of a survey in a real estate transaction?",
    options: ["To determine the property's market value", "To establish the exact boundaries, dimensions, and legal description of the property", "To check the structural integrity of the building", "To verify the property's zoning classification"],
    correct: 1,
    explanation: "A survey is conducted by a licensed surveyor and establishes the exact legal boundaries of the property, its dimensions, acreage, and identifies any encroachments, easements, or improvements. Lenders require surveys to confirm the property described in the deed matches what the borrower is actually purchasing.",
    topic: "Title",
    state: "General"
  },
  {
    id: 90,
    question: "Which type of deed offers the LEAST protection to a buyer?",
    options: ["General warranty deed", "Special warranty deed", "Bargain and sale deed", "Quitclaim deed"],
    correct: 3,
    explanation: "A quitclaim deed conveys whatever interest (if any) the grantor has in the property, with NO warranties whatsoever. The grantor makes no promises about title quality. It's used in situations where there is no money changing hands — such as transferring property between family members, clearing title defects, or divorce settlements.",
    topic: "Title",
    state: "General"
  },
  {
    id: 91,
    question: "Under TRID (Know Before You Owe rules), the Loan Estimate must be delivered to a loan applicant within:",
    options: ["1 business day of application", "3 business days of application", "5 business days of application", "7 business days of application"],
    correct: 1,
    explanation: "TRID (TILA-RESPA Integrated Disclosure) rules require lenders to deliver the Loan Estimate (LE) to the borrower within 3 business days of receiving a completed loan application. The LE provides an estimate of loan terms, monthly payment, and closing costs, allowing borrowers to shop and compare lenders.",
    topic: "Finance",
    state: "General"
  },
  {
    id: 92,
    question: "What is the Texas Veterans Land Board (VLB)?",
    options: ["A Texas government agency providing land and housing loans to eligible Texas veterans at competitive rates", "The federal agency managing VA loans in Texas only", "An organization that awards land grants to Texas veterans", "A private nonprofit helping veterans find affordable housing"],
    correct: 0,
    explanation: "The Texas Veterans Land Board (VLB) is a Texas state agency providing land loans, home loans, and home improvement loans to eligible Texas veterans and military service members at below-market interest rates. This is separate from the federal VA loan program and is unique to Texas.",
    topic: "Texas Law",
    state: "Texas"
  },
  {
    id: 93,
    question: "What is the 'Texas Deceptive Trade Practices Act' (DTPA) and how does it affect real estate agents?",
    options: ["It sets commission rates for real estate transactions", "It protects consumers from false, misleading, and deceptive business practices, and real estate agents can be liable under it", "It regulates advertising prices in MLS", "It applies only to consumer goods, not real estate"],
    correct: 1,
    explanation: "The DTPA protects Texas consumers from false, misleading, and deceptive business practices and gives consumers the right to sue for damages (including treble damages for knowingly deceptive acts). Real estate agents can face DTPA claims for misrepresentations, failure to disclose, and other deceptive practices in real estate transactions.",
    topic: "Texas Law",
    state: "Texas"
  },
  {
    id: 94,
    question: "Under Texas homestead law, what is the maximum size of an urban homestead?",
    options: ["1 acre", "5 acres", "10 acres", "25 acres"],
    correct: 0,
    explanation: "Texas law designates homestead protections by location: An urban homestead is limited to 10 acres (combined land and improvements used as residence), and a rural homestead can be up to 200 acres for a family (100 acres for a single adult). The urban homestead is protected from forced sale for most debts.",
    topic: "Texas Law",
    state: "Texas"
  },
  {
    id: 95,
    question: "A Texas real estate license expires every:",
    options: ["1 year", "2 years", "3 years", "5 years"],
    correct: 1,
    explanation: "Texas real estate licenses expire every 2 years. Sales agents must complete 18 hours of continuing education (CE) to renew, including specific required courses. New sales agents in their first renewal period must complete the Sales Agent Apprentice Education (SAE) program totaling 98 hours.",
    topic: "Texas Law",
    state: "Texas"
  },

  // ===== COMMERCIAL REAL ESTATE (10 questions) =====
  {
    id: 96,
    question: "In a triple net (NNN) lease, the tenant pays:",
    options: ["Only base rent", "Base rent plus property taxes, insurance, and maintenance costs", "Base rent plus a percentage of sales", "Base rent plus utilities only"],
    correct: 1,
    explanation: "In a Triple Net (NNN) lease, the tenant pays base rent PLUS three 'nets': property taxes, building insurance, and maintenance/repairs. This transfers most operating risk to the tenant. NNN leases are common in commercial real estate (retail, office, industrial) and provide more predictable returns for landlords.",
    topic: "Leasing",
    state: "General"
  },
  {
    id: 97,
    question: "Which commercial property term describes the ratio of a building's floor area to the land it occupies?",
    options: ["Gross lease ratio", "Floor Area Ratio (FAR)", "Building coverage ratio", "Density factor"],
    correct: 1,
    explanation: "Floor Area Ratio (FAR) is a zoning measurement that controls building density. FAR = Total Building Floor Area ÷ Land Area. A FAR of 2.0 means a 10,000 sq ft lot could have up to 20,000 sq ft of building (spread across multiple floors). Higher FARs allow more intensive development.",
    topic: "Land Use",
    state: "General"
  },

  // ===== PROPERTY DESCRIPTION (8 questions) =====
  {
    id: 98,
    question: "The metes and bounds method of legal description starts and ends at the same point called the:",
    options: ["Section corner", "Principal meridian", "Point of Beginning (POB)", "Baseline reference"],
    correct: 2,
    explanation: "Metes and bounds descriptions trace the perimeter of a parcel using distances (metes) and directions (bounds/bearings). They always start and return to the same Point of Beginning (POB), which is usually a monument, landmark, or other fixed point. This is the oldest form of land description, used in the original 13 colonies and Texas.",
    topic: "Ownership",
    state: "General"
  },
  {
    id: 99,
    question: "In the rectangular survey (government survey) system, a township is:",
    options: ["A 1-mile square block of land containing 640 acres", "A 6-mile by 6-mile block of land containing 36 sections", "A 36-square-mile block of land divided into ranges", "A single section of land containing one square mile"],
    correct: 1,
    explanation: "A township in the rectangular survey system is 6 miles × 6 miles = 36 square miles, containing 36 sections. Each section is 1 mile × 1 mile = 640 acres. Townships are located by reference to base lines (east-west) and principal meridians (north-south). Texas primarily uses metes and bounds but some areas use the rectangular survey.",
    topic: "Ownership",
    state: "General"
  },
  {
    id: 100,
    question: "A licensed real estate agent in Texas receives a referral fee from a pest control company for every client they refer. This is:",
    options: ["Acceptable if disclosed to the client", "Prohibited under RESPA if the transaction involves a federally related mortgage", "Standard practice in the industry", "Only legal if the pest company is on the approved vendor list"],
    correct: 1,
    explanation: "RESPA (Real Estate Settlement Procedures Act) Section 8 prohibits kickbacks and unearned fees between settlement service providers in federally related mortgage transactions. Receiving a referral fee from a pest company (a settlement service provider) without providing a genuine service violates RESPA. This can result in fines and criminal penalties.",
    topic: "Ethics",
    state: "General"
  },

  // More Texas-specific questions
  {
    id: 101,
    question: "Under Texas law, how long does a buyer have to exercise the option period right to terminate?",
    options: ["The option period is a fixed 10 days", "The time specified in the contract, ending before midnight on the last day of the option period", "30 days by default if not specified", "Until the closing date"],
    correct: 1,
    explanation: "The Texas option period is whatever the parties negotiate and write into the contract — there is no default duration. The buyer must deliver written notice of termination to the seller or listing agent BEFORE the option period expires (by midnight on the final day). If no notice is sent, the buyer loses their option fee and the termination right.",
    topic: "Contracts",
    state: "Texas"
  },
  {
    id: 102,
    question: "Which of the following is a characteristic of real property (as opposed to personal property)?",
    options: ["A dining room table", "A portable generator", "An in-ground swimming pool permanently installed", "A window air conditioning unit"],
    correct: 2,
    explanation: "Real property includes land and anything permanently affixed to it (fixtures). An in-ground pool attached to the ground is a fixture and becomes real property. The dining table and portable generator are personal property (chattel). A window AC unit, while attached, is typically personal property because it can be removed without damage.",
    topic: "Ownership",
    state: "General"
  },
  {
    id: 103,
    question: "What is a 'backup offer' in Texas real estate?",
    options: ["A second offer submitted by the same buyer at a lower price", "An offer accepted by the seller in a secondary position, contingent on the primary contract failing", "An offer that automatically activates if the seller reduces the price", "An offer from an investor to buy the note"],
    correct: 1,
    explanation: "A backup offer is an offer that a seller accepts in 'backup position' — it becomes binding only if the primary (first) contract terminates. The TREC Addendum for Back-Up Contract formalizes this. The backup buyer is committed to their offer and may have their earnest money held. If the first deal falls through, the backup contract automatically moves into first position.",
    topic: "Contracts",
    state: "Texas"
  },
  {
    id: 104,
    question: "In Texas, who pays for the owner's title insurance policy in most residential transactions?",
    options: ["The buyer always", "The seller typically (varies by county custom and negotiation)", "The lender always", "Split equally between buyer and seller"],
    correct: 1,
    explanation: "In Texas, the SELLER typically pays for the owner's title insurance policy as a custom in most counties (Austin, San Antonio, DFW area). In some South Texas counties (and by negotiation anywhere), the buyer may pay. The buyer pays for the lender's title insurance. These are negotiable between parties in the contract.",
    topic: "Title",
    state: "Texas"
  },
  {
    id: 105,
    question: "What is the primary function of the secondary mortgage market?",
    options: ["To provide second mortgages to homebuyers", "To allow lenders to sell mortgage loans, replenishing capital to make new loans", "To regulate interest rates on mortgages", "To provide refinancing for underwater properties"],
    correct: 1,
    explanation: "The secondary mortgage market (primarily through Fannie Mae and Freddie Mac) allows lenders to sell the mortgages they originate to investors. This replenishes the lender's capital so they can make more loans, keeps mortgage money flowing, and helps standardize mortgage products. Without the secondary market, mortgage availability would be severely limited.",
    topic: "Finance",
    state: "General"
  },
  {
    id: 106,
    question: "What is the difference between an appraisal and a home inspection?",
    options: ["They are the same thing performed by different people", "An appraisal determines market value for the lender; an inspection evaluates the physical condition of the property for the buyer", "An inspection is required by law; an appraisal is optional", "An appraisal checks for code violations; an inspection determines market value"],
    correct: 1,
    explanation: "A real estate appraisal determines market value and is primarily conducted for the benefit of the lender (to ensure they're not lending more than the property is worth). A home inspection evaluates the physical condition of the property (structure, systems, safety) for the buyer's benefit. They serve different purposes and are usually both conducted in a transaction.",
    topic: "Professional Practices",
    state: "General"
  },
  {
    id: 107,
    question: "What is adverse possession, and how long must a person occupy property adversely in Texas?",
    options: ["Buying abandoned property; 1 year", "Occupying another's land openly, continuously, and hostilely for the required period; 3 to 25 years depending on circumstances in Texas", "Squatting on government land; 5 years", "Taking over a foreclosed property; 1 year"],
    correct: 1,
    explanation: "Adverse possession allows a person to gain legal title to land they don't own by possessing it openly, continuously, exclusively, actually, and hostilely (without permission) for the statutory period. In Texas, the period ranges from 3 years (with color of title) to 25 years (without color of title). After the period, the adverse possessor can claim title through a lawsuit.",
    topic: "Ownership",
    state: "Texas"
  },
  {
    id: 108,
    question: "Which of the following is NOT a factor in the physical description of real property?",
    options: ["Immobility (fixed location)", "Indestructibility (permanence)", "Heterogeneity (uniqueness)", "Liquidity (ease of conversion to cash)"],
    correct: 3,
    explanation: "The physical characteristics of real property are: (1) Immobility — land cannot be moved; (2) Indestructibility — land (not improvements) is permanent; (3) Heterogeneity/Non-homogeneity — every parcel is unique. Liquidity is an economic characteristic and refers to how quickly an asset can be converted to cash — real estate is generally considered illiquid.",
    topic: "Ownership",
    state: "General"
  },
  {
    id: 109,
    question: "What does 'intestate succession' mean in real estate?",
    options: ["A living trust arrangement for property", "The legal process where state law determines how property is distributed when someone dies without a valid will", "A type of adverse possession claim", "A procedure for transferring commercial property"],
    correct: 1,
    explanation: "Intestate succession refers to the laws that determine how a deceased person's property is distributed when they die without a valid will (intestate). Each state has its own intestacy laws. In Texas, property passes to the spouse, children, and other relatives in a specific order determined by the Texas Estates Code.",
    topic: "Ownership",
    state: "General"
  },
  {
    id: 110,
    question: "In real estate, what is 'specific performance' as a legal remedy?",
    options: ["A requirement for the inspector to fix all defects", "A court order compelling a party to perform their contractual obligations when monetary damages are inadequate", "A requirement that an agent meet specific performance benchmarks", "A lender's requirement for mortgage insurance"],
    correct: 1,
    explanation: "Specific performance is an equitable remedy where a court orders a party to actually perform their contractual obligations rather than just paying damages. Because each piece of real estate is unique, courts may grant specific performance in real estate contract disputes — compelling a buyer to purchase or a seller to sell the specific property as contracted.",
    topic: "Contracts",
    state: "General"
  },
  {
    id: 111,
    question: "A licensed Texas sales agent wants to handle a commercial lease. They need:",
    options: ["A separate commercial real estate license", "A Property Management license from TREC", "No additional license — a Texas real estate license covers all types of transactions", "At least 5 years of residential experience first"],
    correct: 2,
    explanation: "A Texas real estate license (whether sales agent or broker) allows the licensee to handle all types of real estate transactions — residential, commercial, industrial, land, leasing, and property management. There is no separate license for commercial real estate in Texas. However, agents should have the competence and knowledge required for the specific transaction type.",
    topic: "Texas Law",
    state: "Texas"
  },
  {
    id: 112,
    question: "What is 'earnest money' and what happens to it if the transaction closes successfully?",
    options: ["It is returned to the buyer at closing", "It is applied toward the buyer's closing costs or down payment at closing", "It is kept by the real estate agent as partial commission", "It is held in escrow for one year after closing"],
    correct: 1,
    explanation: "Earnest money is a good-faith deposit that demonstrates the buyer's serious intent to purchase. It is held in escrow during the transaction. At closing, the earnest money is credited toward the buyer's closing costs or down payment — it is applied to the purchase. The buyer does NOT get it back separately; it becomes part of their total funds contributed.",
    topic: "Contracts",
    state: "General"
  },
  {
    id: 113,
    question: "When a lender forecloses on a property in Texas, which type of foreclosure process is most commonly used?",
    options: ["Judicial foreclosure requiring court action", "Non-judicial (deed of trust) foreclosure via power of sale", "Administrative foreclosure by TREC", "Federal court foreclosure only"],
    correct: 1,
    explanation: "Texas is primarily a non-judicial foreclosure state. When borrowers use a deed of trust (rather than a mortgage) — which is standard in Texas — the lender can foreclose through a non-judicial process using a 'power of sale' clause. The process requires a 21-day notice and a public auction on the first Tuesday of the month at the courthouse. This is faster than judicial foreclosure.",
    topic: "Finance",
    state: "Texas"
  },
  {
    id: 114,
    question: "What is the 'chain of title' in real estate?",
    options: ["The list of all liens on a property", "The chronological sequence of all ownership transfers of a property, showing how title passed from owner to owner", "The mortgage payment history", "The legal description of property boundaries"],
    correct: 1,
    explanation: "The chain of title is the historical record of all property ownership transfers — every deed recorded in the public records from the original grant to the current owner. A title search examines this chain to verify that the seller has clear, marketable title. Gaps or defects in the chain can prevent a sale or require title insurance to cover potential claims.",
    topic: "Title",
    state: "General"
  },
  {
    id: 115,
    question: "Under the Americans with Disabilities Act (ADA), which properties are required to be accessible?",
    options: ["All residential properties built after 1990", "Places of public accommodation and commercial facilities", "Only government-owned buildings", "All single-family homes sold after 1992"],
    correct: 1,
    explanation: "The ADA applies to places of public accommodation (hotels, restaurants, retail stores) and commercial facilities (offices, warehouses) — not to private residential dwellings. The Fair Housing Act (with its 1988 amendments) provides accessibility requirements for multi-family residential buildings (4+ units built after March 13, 1991).",
    topic: "Land Use",
    state: "General"
  },
  {
    id: 116,
    question: "What does 'highest and best use' mean in appraisal?",
    options: ["The use that will make the property worth the most in the future", "The most productive use of land that is legally permissible, physically possible, financially feasible, and maximally productive", "The current use of the property", "The use designated by current zoning only"],
    correct: 1,
    explanation: "Highest and Best Use (HBU) is the foundational concept underlying most appraisals. It is the use of land that is: (1) Legally permissible — allowed by zoning/restrictions, (2) Physically possible — the land can support the use, (3) Financially feasible — will generate adequate return, and (4) Maximally productive — produces the highest land value. Property value is based on its HBU, not necessarily its current use.",
    topic: "Valuation",
    state: "General"
  },
  {
    id: 117,
    question: "A property manager collects rent and security deposits on behalf of the owner. These funds must be:",
    options: ["Deposited directly into the property manager's operating account", "Held in a separate trust/escrow account and not commingled with the manager's own funds", "Paid directly to the property owner each day", "Reported to TREC monthly"],
    correct: 1,
    explanation: "Property managers who collect rents and deposits on behalf of owners must hold those funds in a separate trust account — not in their personal or operating account. Commingling these funds is illegal and can result in license revocation. The trust account must be maintained accurately with detailed records of each property owner's funds.",
    topic: "Professional Practices",
    state: "General"
  },
  {
    id: 118,
    question: "Which statement about open houses is correct regarding Fair Housing?",
    options: ["Agents can restrict open house attendance based on the neighborhood's demographics", "Open houses must be conducted without discriminatory practices — any qualified buyer may attend", "Open houses in certain zip codes can be restricted for security reasons", "Open house invitations can be targeted based on buyer income levels"],
    correct: 1,
    explanation: "Fair Housing laws apply to ALL aspects of real estate transactions, including open houses. Agents cannot restrict attendance at open houses, discourage buyers from certain protected classes, or make different representations to different groups. Every prospective buyer must be treated equally regardless of race, color, religion, sex, national origin, disability, or familial status.",
    topic: "Ethics",
    state: "General"
  },
  {
    id: 119,
    question: "What is the purpose of a 'due diligence period' in commercial real estate?",
    options: ["The time period after closing for the seller to vacate", "A negotiated period allowing the buyer to thoroughly investigate the property before being fully committed to purchase", "The required inspection time mandated by TREC", "The time allowed for the lender to process the loan application"],
    correct: 1,
    explanation: "In commercial real estate, the due diligence period is a negotiated window of time (often 30-90 days) during which the buyer investigates all aspects of the property: financials, environmental reports, title, physical inspections, zoning compliance, leases, and more. Unlike the residential option period, commercial due diligence is usually more comprehensive and longer.",
    topic: "Professional Practices",
    state: "General"
  },
  {
    id: 120,
    question: "What is a 'promissory note' in a real estate transaction?",
    options: ["The deed that transfers ownership", "The borrower's written promise to repay the mortgage loan under specified terms", "The title insurance commitment", "The listing agreement between seller and broker"],
    correct: 1,
    explanation: "A promissory note is the borrower's written promise to repay the loan, specifying the loan amount, interest rate, payment schedule, maturity date, and what happens upon default. It is the 'IOU' of the mortgage. The deed of trust (in Texas) is the security instrument that pledges the property as collateral — these are two separate documents.",
    topic: "Finance",
    state: "General"
  },
  // Additional questions for variety
  {
    id: 121,
    question: "Which is an example of economic obsolescence (also called external obsolescence) that would affect a property's value?",
    options: ["A leaking roof", "An outdated kitchen layout", "A new highway built adjacent to the property causing noise", "Outdated plumbing fixtures"],
    correct: 2,
    explanation: "Economic (external) obsolescence is a loss in value caused by factors OUTSIDE the property — things the owner cannot fix by spending money on the property. Examples: a new highway or commercial development next door causing noise/traffic, neighborhood decline, a major employer leaving the area. This type is always incurable.",
    topic: "Valuation",
    state: "General"
  },
  {
    id: 122,
    question: "When comparing properties in a CMA, adjustments are made to the comparable sales to account for differences from the subject property. If a comparable has a feature the subject does NOT have, the appraiser/agent will:",
    options: ["Add the value of that feature to the subject property", "Subtract the value of that feature from the comparable's sale price", "Add the value to the comparable's sale price", "Ignore the difference if it's minor"],
    correct: 1,
    explanation: "The adjustment rule: Adjustments are always made to the comparable, not the subject. If the comparable is BETTER (has a feature the subject doesn't), subtract from the comparable. If the comparable is WORSE, add to the comparable. Goal: Adjust the comparable's price to what it would have sold for if it were identical to the subject.",
    topic: "Valuation",
    state: "General"
  },
  {
    id: 123,
    question: "A seller signs a listing agreement with Broker A. Broker A lists it on MLS and Broker B finds a buyer. If the property closes, the commission is TYPICALLY:",
    options: ["Paid entirely to Broker B who found the buyer", "Paid entirely to Broker A who listed the property", "Split between Broker A and Broker B per the terms in the MLS", "Paid directly to the agents, bypassing the brokers"],
    correct: 2,
    explanation: "The seller's agreement is with the listing broker (Broker A), who agrees to share a portion of the commission with cooperating brokers per the MLS compensation offer. The typical structure: Broker A (listing broker) receives the full commission from the seller, then pays Broker B (buyer's broker) their agreed portion. Agents receive their share through their respective brokers.",
    topic: "Agency",
    state: "General"
  },
  {
    id: 124,
    question: "What is 'riparian rights' as it relates to real property?",
    options: ["The right to mine mineral resources under land", "Water rights of landowners whose property borders a stream, river, or lake", "The right to build on land that borders public roads", "Air rights above a parcel of land"],
    correct: 1,
    explanation: "Riparian rights are water rights belonging to landowners whose property is adjacent to a body of water (river, stream, lake). Under riparian doctrine (used in eastern US), landowners have the right to use the water flowing past their land, provided they don't unreasonably harm other riparian owners. Texas uses a different system called 'prior appropriation' for surface water rights.",
    topic: "Ownership",
    state: "General"
  },
  {
    id: 125,
    question: "In Texas, what is required for a property manager to collect rents and sign leases on behalf of an owner?",
    options: ["A property management certificate from an approved school", "A Texas real estate broker license or working under a licensed broker as a sales agent", "A separate property management license issued by TREC", "Written permission from the property owner only"],
    correct: 1,
    explanation: "In Texas, leasing activities (showing rentals, negotiating leases, collecting rents) constitute real estate activities that require a real estate license. A property manager must either hold a Texas real estate broker license or be a licensed sales agent working under a sponsoring broker. TREC does not issue a separate 'property management license.'",
    topic: "Texas Law",
    state: "Texas"
  }
]

export const getRandomQuestions = (count = 30, excludeIds = []) => {
  const available = examQuestions.filter(q => !excludeIds.includes(q.id))

  // If we've used most questions, reset (keep some overlap avoidance but allow reuse)
  const pool = available.length >= count ? available : examQuestions

  // Fisher-Yates shuffle
  const shuffled = [...pool]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }

  return shuffled.slice(0, count)
}

export const getTopics = () => {
  const topics = [...new Set(examQuestions.map(q => q.topic))]
  return topics.sort()
}
