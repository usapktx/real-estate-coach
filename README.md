# RealEstate Pro Coach

A comprehensive training platform for aspiring real estate agents. Covers everything from passing the Texas TREC licensing exam to closing your first deal — with AI-powered coaching, real exam-style practice questions, industry glossary, and complete transaction flow guides.

---

## Features

### 1. Exam Prep
Practice with 125+ real-style questions modeled after the Texas TREC licensing exam format. All questions come with instant answer feedback and detailed explanations.

- **125+ questions** across 10 topic areas: Agency, Contracts, Finance, Ownership, Land Use, Valuation, Math, Disclosures, Texas Law, Ethics & Fair Housing, Title
- **Texas-priority** — includes TREC-specific rules, Texas Property Code, homestead law, intermediary relationships, promulgated forms, and more
- **No question repeats** — the app tracks which questions you've already seen (stored in your browser) and always serves fresh ones. Once you've seen most questions, it notifies you and lets you reset
- **Per-question submit** — answer each question and hit Submit to see immediately whether you got it right, plus a thorough explanation of why the correct answer is correct
- **75-minute timer** (optional) to simulate real exam pressure
- **Question navigator** — jump between questions; color-coded dots show correct (green), incorrect (red), answered (navy), and unanswered (gray)
- **Full results screen** — score percentage, pass/fail determination (70% threshold), and a topic-by-topic performance breakdown with progress bars
- **Answer review** — after finishing, review every question with your answer vs. the correct answer and the full explanation

**Topics covered:**
| Topic | Description |
|---|---|
| Agency | Fiduciary duties, OLDCAR, intermediary, listing agreements, IABS |
| Contracts | TREC forms, option period, earnest money, contingencies, default |
| Finance | LTV, DTI, loan types (FHA/VA/Conventional), amortization, RESPA, TRID |
| Texas Law | TREC, TRELA, homestead, VLB, DTPA, MUD districts, foreclosure |
| Ownership | Fee simple, joint tenancy, community property, easements, liens |
| Valuation | CMA, appraisal approaches, cap rate, depreciation types, highest & best use |
| Math | Commission calc, LTV, NOI/cap rate, area/acreage, property tax, proration |
| Disclosures | SDN, lead-based paint, material facts |
| Ethics | Fair Housing, NAR Code, steering, blockbusting, redlining, RESPA kickbacks |
| Title | Deeds, title insurance, chain of title, recording, closing disclosures |

---

### 2. Real Estate Glossary
Master 60+ essential terms and industry slang — the words professionals use every day that no textbook explains clearly.

- **Searchable** — find terms by name, definition, or usage context
- **Filterable by category** — Financing, Contracts, Agency, Valuation, Title & Closing, Investment, Professional Slang, Texas Specific, Legal, Distressed Property
- **Expandable cards** — each term shows:
  - Full definition
  - When and how to use the term in real conversations
  - A real-world example quote showing the term in context
  - Related terms (clickable to explore connected concepts)

**Sample terms covered:** ARM, Amortization, Points/Discount Points, Pre-Approval vs Pre-Qualification, DTI, PMI, Escrow, APR, Hard Money Loan, 1031 Exchange, Earnest Money, Option Period, Contingency, Addendum, Fiduciary Duty, Intermediary, MLS, Comp, CMA, Appraisal Gap, DOM, Seller's/Buyer's Market, Absorption Rate, Concession, Title Insurance, Closing Disclosure, Proration, Fix and Flip, ARV, NOI, Cap Rate, Cash-on-Cash Return, Pocket Listing, Off-Market Deal, FSBO, Leaseback, Bridge Loan, Homestead Exemption, Survey, MUD District, Deed of Trust, Short Sale, REO, Wraparound Mortgage, Due-on-Sale Clause, Equity, Zoning, and more.

---

### 3. Transaction Flow
Understand the complete buyer and seller journey — every step, every party, every deadline. Know exactly who does what and when, and why it matters.

**Buyer's Journey (12 steps):**
1. Financial Pre-Planning
2. Mortgage Pre-Approval
3. Hiring a Buyer's Agent
4. Property Search
5. Making an Offer
6. Negotiation & Contract Execution
7. Option Period & Inspections
8. Mortgage Processing & Underwriting
9. Title Search & Title Insurance
10. Final Walk-Through
11. Closing
12. Post-Closing

**Seller's Journey (10 steps):**
1. Pre-Listing Preparation
2. Pricing Strategy
3. Listing Agreement & Marketing Prep
4. Active Listing & Showings
5. Receiving & Negotiating Offers
6. Contract to Close Management
7. Appraisal Management
8. Pre-Closing Preparation
9. Closing Day
10. Post-Closing Obligations

**Each step includes:**
- Detailed description and timeline
- Numbered action items
- Parties involved
- Agent Pro Tips (practical field advice)
- Common mistakes to avoid

**Transaction Parties (10 profiles):** Listing Agent, Buyer's Agent, Mortgage Loan Officer, Underwriter, Home Inspector, Title Company/Escrow Officer, Appraiser, HOA, Real Estate Attorney, County Appraisal District (CAD)

---

### 4. AI Coach
Practice real client conversations with an AI that plays the other side — then get coached on what you did well and what to improve.

**Six coaching scenarios:**

| Scenario | What You Practice |
|---|---|
| **Buyer Client Roleplay** | AI plays a first-time buyer with concerns. Handle objections, qualify needs, explain the process |
| **Seller Listing Presentation** | AI plays a skeptical seller who's talked to other agents. Win the listing |
| **Objection Handling** | Systematic practice on the toughest objections: commissions, timing, FSBOs, competing agents |
| **Mortgage & Loan Process** | Deep coaching on loan types, pre-qualifying buyers, what kills deals in underwriting |
| **Prospecting & Lead Generation** | Building a client base from scratch — sphere of influence, expired listings, FSBOs, farming |
| **Negotiation Mastery** | Multiple offers, inspection battles, low appraisals, leaseback structuring |

**How it works:**
- Each scenario has a custom AI persona and coaching mode
- After each exchange, the AI adds a `[COACH NOTE]` with specific, scored feedback
- Streaming responses for a natural conversation feel
- Full conversation history maintained during the session
- Powered by Anthropic's Claude AI (requires API key)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| AI | Anthropic Claude API (`claude-sonnet-4-6`) |
| State | React hooks, localStorage |
| Build | Vite (production build) |
| Dev | Concurrently (runs frontend + backend together) |

---

## Prerequisites

- **Node.js** v18 or higher — download at [nodejs.org](https://nodejs.org)
- **npm** v9 or higher (comes with Node.js)
- **Anthropic API key** — required only for the AI Coach section. Get yours at [console.anthropic.com](https://console.anthropic.com)

---

## Installation

```bash
# 1. Navigate to the project directory
cd /Users/Sandy/RealEstateCoach

# 2. Install dependencies
npm install
```

---

## Running the App

### Development Mode (recommended for local use)

```bash
npm run dev
```

This starts two processes simultaneously:
- **Express API server** on `http://localhost:3001` — handles AI chat requests
- **Vite dev server** on `http://localhost:5173` — serves the React app with hot reload

Open your browser to: **http://localhost:5173**

### Production Mode

```bash
# Build the React app
npm run build

# Start the Express server (serves both the app and API)
npm start
```

Open your browser to: **http://localhost:3001**

---

## API Key Setup (AI Coach)

The AI Coach requires an Anthropic API key. There are two ways to set it up:

### Option A — In the App UI (easiest)
1. Open the app and go to the **AI Coach** section
2. Click the **"Setup API Key"** button in the top-right
3. Paste your API key (starts with `sk-ant-...`)
4. Click **Save Key**

Your key is stored in your browser's localStorage and sent directly to Anthropic's API — it never touches any external server.

### Option B — Environment Variable
Create a `.env` file in the project root:

```bash
# Copy the example file
cp .env.example .env

# Edit it and add your key
ANTHROPIC_API_KEY=sk-ant-your-key-here
```

The server reads this key as a fallback when no key is provided via the UI.

---

## Project Structure

```
RealEstateCoach/
├── package.json              # Dependencies and scripts
├── vite.config.js            # Vite config (dev proxy: /api → port 3001)
├── tailwind.config.js        # Tailwind CSS config (navy/gold color palette)
├── postcss.config.js         # PostCSS config
├── index.html                # HTML entry point
├── server.js                 # Express server (API proxy + production static files)
├── .env.example              # Example environment variables
│
└── src/
    ├── main.jsx              # React entry point
    ├── App.jsx               # Root component with section-based navigation
    ├── index.css             # Global styles + Tailwind directives
    │
    ├── data/
    │   ├── examQuestions.js  # 125+ exam questions with answers and explanations
    │   ├── glossaryTerms.js  # 60+ glossary terms with definitions and examples
    │   └── transactionSteps.js # Buyer/seller journey steps + party profiles
    │
    └── components/
        ├── Navigation.jsx    # Top nav bar (desktop + mobile responsive)
        ├── Home.jsx          # Landing page with feature overview
        ├── ExamPrep.jsx      # Exam practice (config → test → results → review)
        ├── Glossary.jsx      # Searchable/filterable term glossary
        ├── TransactionFlow.jsx # Buyer/seller journey + parties timeline
        └── AICoach.jsx       # AI scenario coaching with streaming chat
```

---

## Exam Question Topics & Counts

The question bank is organized to mirror the Texas TREC exam structure:

| Category | Questions | Notes |
|---|---|---|
| Agency | 25 | OLDCAR, intermediary, IABS, listing agreements |
| Contracts | 25 | TREC forms, option period, contingencies, default |
| Finance | 20 | LTV, DTI, loan types, RESPA, TRID, amortization |
| Ownership & Rights | 15 | Fee simple, joint tenancy, community property, easements |
| Texas Law | 20 | TREC, homestead, VLB, DTPA, MUD, deed of trust |
| Valuation | 15 | CMA, cap rate, appraisal approaches, HBU |
| Ethics & Fair Housing | 15 | Fair Housing, NAR Code, steering, blockbusting |
| Title & Closing | 10 | Deeds, title insurance, recording, TRID |
| Math | 15 | Commission, LTV, NOI, area, tax, proration |
| Land Use | 10 | Zoning, eminent domain, variance, FAR |
| **Total** | **125+** | |

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development servers (Vite + Express) |
| `npm run build` | Build React app for production |
| `npm start` | Start production Express server |
| `npm run preview` | Preview the production build locally |

---

## Customization

### Adding Exam Questions
Edit `src/data/examQuestions.js` and add objects following this structure:

```js
{
  id: 126,                        // Unique ID (increment from last)
  question: "Question text here?",
  options: ["Answer A", "Answer B", "Answer C", "Answer D"],
  correct: 1,                     // Index of correct answer (0-3)
  explanation: "Why this answer is correct...",
  topic: "Agency",                // Must match existing topic for analysis
  state: "Texas"                  // "Texas" or "General"
}
```

### Adding Glossary Terms
Edit `src/data/glossaryTerms.js`:

```js
{
  id: 61,
  term: "Term Name",
  category: "Financing",          // Matches filter categories
  definition: "What it means...",
  usage: "When and how to use it in practice...",
  example: "Real conversation example...",
  relatedTerms: ["Related Term 1", "Related Term 2"]
}
```

### Changing the AI Model
In `server.js`, update the model name:

```js
model: 'claude-sonnet-4-6',  // Change to 'claude-opus-4-6' for more depth
```

---

## Notes

- **Question history** is stored in `localStorage` under the key `recoach_used_question_ids`. Clear it in browser DevTools or use the in-app reset button to start fresh
- **API key** is stored in `localStorage` under `recoach_api_key`. It is never logged or sent to any server other than `api.anthropic.com`
- The app works fully offline except for the AI Coach section (which requires internet + API key)
- All exam content is educational and based on publicly available TREC exam topic guidelines — not official TREC materials

---

## License

Private use only. Not for redistribution.
