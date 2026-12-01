// MKSI pitch diagnosis + monitoring plan.
// Source: team pitch deck "MKSI_Master_3.pdf" (47 slides, dated Dec 3, 2026). Pattern base rates: 59-stock audit of 2026 Alpha Challenge judge funds.
// Diagnosis text was produced by Claude from the deck; it is pre-computed here so the demo runs without an API key.
// Thesis order follows the deck: T1 tool spending past 2028, T2 NAND transitions, T3 chemistry.
window.MKSI = {
  file: "MKSI_Master_3.pdf",
  slides: 47,
  ticker: "MKSI", name: "MKS Inc.",
  call: { side: "LONG", price: 215.65, priceDate: "2026-11-13", target: 297.5, upside: 38, pw: 292, bull: 368, bear: 205 },
  steps: [
    "Read 47 slides",
    "Split claims into Fundamentals, Multiple, Catalyst",
    "Match against 59 past cases (6 judge funds)",
    "Apply latest monitoring (27 news items)",
    "Compare with the previous version's diagnosis",
    "Draft fixes and kill criteria",
    "Build the watchlist"
  ],
  theses: [
    { id: "T1", title: "Tool spending keeps growing past 2028", pts: "+28pt",
      claims: [
        { layer: "Fund.", text: "2028 WFE +15.5% (SEMI +14.1%), 2028 EBITDA +7% vs consensus. 21 fab projects take tools in 2028 and 14 already in 2029; HBM needs ~3x the wafers" },
        { layer: "Multiple", text: "Today's 8.9x held on 2028 (+22.7pt), no multiple expansion. MKS trades at 9.3x forward EBITDA, 28% below its 3-year median of 13.5x" },
        { layer: "Catalyst", text: "TSMC 2027 capex in Jan, AI spenders' capex plans in Jan-Feb, MKS Q4 results and 2027 outlook in Feb" }
      ] },
    { id: "T2", title: "Successive NAND transitions sustain RF demand", pts: "+2.5pt",
      claims: [
        { layer: "Fund.", text: "Higher-layer NAND needs more RF power and pulse control, forcing upgrades before tools wear out. Share 1.90% in 2028 (consensus 1.82% on our WFE)" },
        { layer: "Catalyst", text: "Kioxia BiCS10 volume production (~2027), SK hynix 321-layer above 50% of domestic NAND capacity, new NAND fabs in 2027" }
      ] },
    { id: "T3", title: "The market underestimates MKS's chemistry", pts: "+7.5pt",
      claims: [
        { layer: "Fund.", text: "Chemistry is 17% of sales but 24% of EBITDA ($316M). MSD margin dips only because low-margin equipment ships first; record equipment sales become chemistry sales ~2 years later" },
        { layer: "Multiple", text: "With Vacuum and Photonics at US peers, the market pays ~8.5x for chemistry vs peers' 16.5x. Re-rating lifts the target multiple from 8.9x to 9.4x (+6.3pt)" },
        { layer: "Catalyst", text: "Dec 14 Investor Day: chemistry revenue, margin and new medium-term targets" }
      ] }
  ],
  checklist: [
    { ok: true,  label: "States the multiple assumption", note: "8.9x held; only the SOTP lifts it to 9.4x. Backed by MKS's own 3-year median (13.5x)" },
    { ok: true,  label: "Shows what the price already implies", note: "New: at 9.3x the price implies ~2% EBITDA growth for 2027-30 (p.47)" },
    { ok: true,  label: "Catalysts have dates", note: "Dec 14 Investor Day, Jan TSMC, Feb Q4 results, 2027 NAND fabs" },
    { ok: true,  label: "Lists key risks", note: "Now 4 risks, including NAND recovery fading. Theses that listed risks won 9 of 18" },
    { ok: false, label: "A deadline: \"if it hasn't happened by X, revisit\"", note: "Catalysts are dated, but none says what result would make you revisit" },
    { ok: false, label: "Kill criteria (what proves it wrong)", note: "Risk table still shows mitigants, not exit conditions" },
    { ok: "warn", label: "Is the bear case realistic?", note: "Bear still assumes +5% growth in 2028 (−5%); no decline case" },
    { ok: "warn", label: "Do the numbers and page references agree?", note: "Two broken page references and two small number mismatches (see below)" }
  ],
  flags: [
    { sev: "red", title: "The bear case assumes slower growth, not a decline",
      pattern: "Bought at the top of the cycle", base: "0 wins of 9 in energy",
      why: "The bear case ($205, −5%) still has 2028 EBITDA at $2.1bn, above 2027 ($1.99bn). Your own p.47 shows that an 11x exit multiple already implies EBITDA shrinking ~3% a year, so a decline is a scenario the deck itself recognises. A chip inventory correction could cut revenue as at NXPI, hitting earnings and the multiple at once.",
      cases: ["NXPI · T. Rowe · −21pt", "QRVO · Brandes · −75pt", "TXN · T. Rowe · −2pt"],
      stress: { label: "Stress test suggested by the diagnosis (approx.)", text: "2028 EBITDA −20% vs 2027 (~$1.6bn), 7.0x multiple (UCT level), $1.8bn net debt, 68M shares → ~$137/share (−36%)" },
      fix: "Add a decline case to the scenario table (p.11), show the drawdown in the −30%s, then the reasons to own it anyway: fabs already funded, take-or-pay contracts, debt paydown." },
    { sev: "yellow", title: "Most of the upside still rests on the multiple holding",
      pattern: "Fundamentals were right, the multiple didn't move", base: "2 wins of 14 · improved since v2",
      why: "+22.7pt of the +38% comes from applying today's 8.9x to consensus 2028. The new deck defends this much better: it states no multiple expansion, shows MKS at 9.3x against its own 13.5x median, and shows the price implies only ~2% growth. The risk remains if the market keeps treating 2028 as the peak.",
      cases: ["PINS · Oakmark · −88pt", "WMG · Cooke & Bieler · −105pt", "CBRE · Cooke & Bieler · −14pt"],
      fix: "Name the evidence that the market has started to believe 2028: by Q4 results in Feb 2027, the multiple on 2028 EBITDA recovers from 7.3x to 8.0x or higher. If not, show the target without the +22.7pt.",
      update: { date: "2026-11-05", verdict: "contradict", text: "Q3 beat on revenue and guidance, yet the stock fell ~9%. Right on fundamentals, no re-rating yet. Prepare a Q&A answer for \"why did it fall on a beat?\"", source: "https://finviz.com/news/417344/mks-blows-past-guidance-as-semiconductor-growth-hits-54-but-the-stock-is-still-trading-like-the-cycle-is-ending" } },
    { sev: "yellow", title: "Page references and numbers that don't match",
      pattern: "Metric or reference mismatch", base: "Risk of a Q&A challenge",
      why: "p.9 says \"the full split implies about $37 (p.48)\", but the deck has 47 slides. p.5 says \"Full tracker chart: p.46\", but p.46 is equipment valuations. p.9 puts chemistry at ~8.5x while the p.44 headline says \"about 9x\". p.9 says re-rating adds \"+7 pts\" while p.10 shows +6.3.",
      cases: ["p.5", "p.9", "p.10", "p.44"],
      fix: "Point p.9 to p.44 and p.5 to the slide that holds the fab tracker (or add it back to the appendix). Use one chemistry multiple (8.5x or ~9x) and one re-rating figure (+6.3pt) throughout." },
    { sev: "yellow", title: "Appendix risks are still missing from the risk table",
      pattern: "Lost on a risk that wasn't written down", base: "1 win of 11 · median −76pt",
      why: "China is ~24% of revenue (p.36) and customer concentration is on p.18, but neither is in the p.11 risk table. The convertible is now convertible (p.14 says so), yet p.10 and p.11 still say \"dilutes only above $237\".",
      cases: ["QRVO · Brandes · Apple dependence", "KMX · Cooke & Bieler · new competitors", "ABEV · Brandes · FX"],
      fix: "Add \"China export controls\" and \"toolmaker order cuts\" to the p.11 table, and align the convertible wording with p.14 (convertible now; principal paid in cash, shares only above the cap).",
      update: { date: "2026-11-05", verdict: "neutral", text: "Commerce delayed the China \"affiliates rule\" to Jan 10, 2027. A delay, not a withdrawal; the date is on the monitoring calendar.", source: "https://www.thompsonhinesmartrade.com/2026/11/bis-extends-affiliates-rule-until-january-2027/" } },
    { sev: "yellow", title: "The chemistry re-rating still leans on Investor Day",
      pattern: "Catalysts tied to one event fell apart", base: "0 wins of 6 · improved since v2",
      why: "The new SOTP (p.9, p.44) shows the gap without any disclosure: ~8.5x implied vs 16.5x for Qnity and Element Solutions. The risk table adds that the target is still +32% without re-rating. What remains: if Dec 14 gives no chemistry numbers, the trigger moves to quarterly results.",
      cases: ["CRM · Oakmark · −64pt", "OTEX · Brandes · −134pt"],
      fix: "Keep the alternate paths ready for Q&A: (1) Investor Day disclosure, (2) chemistry growth in quarterly results, (3) brokers adding a chemistry line.",
      update: { date: "2026-11-05", verdict: "support", text: "On the Q3 call: chemistry +26% (ex-FX and palladium), chemistry equipment sold out through 2027, margins and a long-term outlook promised for Investor Day.", source: "https://www.tradingkey.com/news/transcripts/262288981-" } },
    { sev: "yellow", title: "The cycle thesis has no review deadline",
      pattern: "A \"temporary headwind\" lasted 3+ years", base: "7 wins of 23 · median −53pt",
      why: "Your evidence is stronger than NXPI's \"temporary\" story (satellite imagery, fab tracker, take-or-pay contracts). The catalysts are dated, but the deck never says what result would make you change your mind.",
      cases: ["NXPI · T. Rowe · 3y 7m", "EFX · Oakmark · −68pt", "CTSH · Brandes · −87pt"],
      fix: "Turn the catalyst list into tests. Deadline Feb 2027: TSMC and the big memory makers guide 2027 capex above 2026, and MKS semi revenue keeps growing QoQ.",
      update: { date: "2026-11-12", verdict: "support", text: "Lam, KLA and TEL all see 2027 WFE above $200bn; Samsung and SK hynix plan sharply higher 2027 capex; Applied is doubling capacity by 2028. TSMC is planning 2027 \"prudently\", so January is the first test.", source: "https://www.tradingkey.com/news/transcripts/262288981-" } },
    { sev: "green", title: "Fixed since the previous version",
      pattern: "Diagnosis of MKSI_Master_2 (44 slides)", base: "4 issues addressed",
      why: "(1) Gross margin labels: the chart now shows Materials 50.2% next to Total MKS 48.0%. (2) NAND risk: added to the risk table, with \"MKS earns from tool spending, not memory prices\" (p.7, p.40). (3) Multiple: now framed as no expansion, with MKS's own median and the price-implied growth. (4) WFE: +19% replaced by a +15.5% segment build-up close to SEMI.",
      cases: ["p.7", "p.9", "p.11", "p.47"],
      fix: "Keep these in the Q&A pack: each one answers a question judges asked of earlier versions." },
    { sev: "green", title: "Some elements resemble past winners",
      pattern: "Temporary cycle fear around a long-term winner", base: "All 7 won, incl. TSM, MU",
      why: "MU and TSM won by buying structural AI demand while the market sold on cycle fear. The difference: MU was bought at trough earnings; MKSI is valued on record earnings estimates.",
      cases: ["MU · Brandes · +1360pt", "TSM · Brandes · +338pt", "FTI · William Blair · +572pt"],
      fix: "Prepare one Q&A answer on how this differs from the winners (trough vs peak earnings), using p.47's ~2% implied growth." }
  ],
  killCriteria: [
    "TSMC, or 2 of the 3 major memory makers, cut 2027 capex below 2026 → revisit T1",
    "MKS semi revenue down QoQ two quarters in a row → consider exiting",
    "Consensus 2028 WFE growth falls below +5% (BMO's bear level) → treat as bear case",
    "Two of the big four NAND makers cut capex or delay their next layer node → drop T2's +2.5pt",
    "No chemistry disclosure at Investor Day and MSD gross margin below 50% for two quarters → drop T3's +6.3pt re-rating"
  ],
  timers: [
    { label: "Chemistry disclosure (T3)", deadline: "2026-12-14", metric: "Chemistry revenue and margin disclosed at Investor Day" },
    { label: "Market prices in 2028 (T1)", deadline: "2027-02-15", metric: "Multiple on 2028 EBITDA at 8.0x+ by Q4 results" },
    { label: "NAND share recovery (T2)", deadline: "2027-07-31", metric: "1H27 WFE share at 1.81%+" }
  ],
  watch: [
    { thesis: "T1", item: "TSMC 2027 capex guidance", when: "mid-Jan 2027", rule: "Up vs 2026 → Supports / flat or lower → Contradicts", source: "TSMC earnings call", status: "pending" },
    { thesis: "T1", item: "Hyperscaler 2027 capex plans", when: "Jan-Feb 2027", rule: "Up → Supports / down or flat → Contradicts", source: "Company earnings", status: "pending" },
    { thesis: "T1", item: "Toolmakers' (Lam, KLA, TEL, AMAT) 2027-28 WFE outlook", when: "Quarterly", rule: "\"2028 still grows\" → Supports / \"2028 slows\" → Contradicts", source: "Earnings calls", status: "ok", now: "TEL sees no 2028 slowdown; Lam: \"demand would be higher without constraints\"" },
    { thesis: "T1", item: "SEMI WFE forecast revision", when: "Dec (SEMICON Japan)", rule: "2028 holds +14%+ → Neutral / above +15.5% → Supports", source: "SEMI", status: "pending" },
    { thesis: "T1", item: "Fab tracker: 2028 projects (TSMC Japan fab 2, Micron Idaho fab 2, SK hynix M17)", when: "Monthly", rule: "Delays or scaled-back plans → Contradicts", source: "News, satellite imagery", status: "ok", now: "21 projects in 2028, 14 in 2029; 2028 sites at steel frame or foundations (Oct-Nov imagery)" },
    { thesis: "T1", item: "MKS semi revenue (QoQ) and orders", when: "Quarterly earnings", rule: "Down two quarters in a row → consider exiting", source: "MKS 10-Q", status: "ok", now: "Q3 semi revenue +54% YoY" },
    { thesis: "T3", item: "Chemistry disclosure at Investor Day", when: "2026-12-14", rule: "Revenue and margin disclosed → Supports / none → revisit T3", source: "MKS IR", status: "pending" },
    { thesis: "T3", item: "Taiwan PCB makers' monthly sales", when: "Around the 10th, monthly", rule: "+20%+ YoY → Supports / negative → Contradicts", source: "Taiwan listed-company monthly filings", status: "ok", now: "Q3 top board makers +46.5% (record)" },
    { thesis: "T3", item: "MSD gross margin", when: "Quarterly earnings", rule: "Below 50% two quarters in a row → Contradicts", source: "MKS 10-Q", status: "watch", now: "Q3 at 50.2%, near the floor (equipment ships first)" },
    { thesis: "T2", item: "NAND capex and layer roadmaps (Kioxia, SK hynix, Samsung, Micron)", when: "As it happens", rule: "Capex raised / node on time → Supports / cut or delay → Contradicts", source: "Company announcements", status: "ok", now: "Kioxia BiCS10 ~2027; SK hynix 321-layer above 50% of domestic capacity by Q4" },
    { thesis: "T2", item: "NAND contract prices", when: "Monthly", rule: "Down two months in a row → At risk", source: "TrendForce", status: "pending" },
    { thesis: "Risk", item: "China export controls", when: "As it happens", rule: "New rules announced → Contradicts", source: "Commerce Dept., news", status: "pending" },
    { thesis: "Risk", item: "Net debt and convertible (convertible now; shares only above the cap)", when: "Quarterly earnings", rule: "Paydown slows → At risk", source: "MKS 10-Q", status: "ok", now: "Net leverage 2.4x; net debt $3.2bn → $1.8bn expected by end-2027" },
    { thesis: "Market", item: "Multiple on 2028 EBITDA (does the market believe 2028?)", when: "Daily", rule: "Back to 8.0x+ → Supports / below 7.0x → Contradicts", source: "Stock price, consensus", status: "watch", now: "7.3x (at pitch); MKS 9.3x NTM vs 13.5x 3-yr median" }
  ],
  calendar: [
    { date: "2026-12-14", label: "MKS Investor Day", thesis: "T3" },
    { date: "2027-01-10", label: "China export rule (affiliates rule) delay ends", thesis: "Risk" },
    { date: "2027-01-15", label: "TSMC Q4 earnings, 2027 capex", thesis: "T1" },
    { date: "2027-02-01", label: "Hyperscaler earnings (2027 capex plans)", thesis: "T1" },
    { date: "2027-02-15", label: "MKS Q4 earnings, 2027 outlook", thesis: "All" }
  ]
};
