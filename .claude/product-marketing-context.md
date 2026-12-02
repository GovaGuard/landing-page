# GovaGuard — Product Marketing Context

> Last updated: 2026-09-17. Drafted from the live site, the site blueprint, and session decisions.
> Confidence tags: 🟢 verified (from site/founder decisions) · 🟡 medium (inferred from strategy work) · 🔴 assumed (needs founder confirmation).

## 0. Positioning v2 — 2026-12-02 (supersedes conflicting points below)

> Founder decision (Manuel, 2026-12-02). Sections 1–14 describe the earlier certification-only positioning; where they conflict with this section, this section wins. Framework pages and insights stay as they are and now sit under practice 01.

- **Category** 🟢: founder-led **cybersecurity firm** (boutique), not a "certification consultancy". Led by expertise and experience, not by stiff delivery methodology. Both founders are dedicated to GovaGuard.
- **Audience** 🟢: startups and Mittelstand, in tech and beyond. Proof is strongest where security meets regulation: health/MedTech, cloud/SaaS, NIS2-regulated industry, ICT providers to finance.
- **Language** 🟢: English first; German homepage to follow once the English version is final.
- **Hero** 🟢: "Security that holds up. Built by practitioners." Product bridge line: "Know your exposure. Then fix what matters."
- **Three practices** 🟢 (outcome tags: *Audit-ready. Resilient. Waterproof.*):
  1. **Certification & audit readiness** (Audit-ready): navigate frameworks, gap assessment, roadmap, implementation support, internal audits, audit support. Close alignment and enablement.
  2. **Security engineering & specialist topics** (Resilient): governance & resilience (ISMS/risk, BCM/DR, incident readiness, supplier risk, AI governance) + technical defense (identity/authentication/access, cloud & infra hardening, logging & detection, vulnerability & patch management, secure development & SBOM). Design and implement, or review.
  3. **Offensive security** (Waterproof, "to test it all"): pentests, red team, phishing simulation, retests. Delivered with vetted specialists from the network, scoped and led by GovaGuard.
- **Product: Grube by GovaGuard** 🟢 — always written "Grube by GovaGuard" (name collides with a German forestry retailer). Status: **alpha**, design partners and early adopters welcome. Claims approved as existing: vulnerability inventory from all major vulnerability databases; prioritisation by severity, then by the customer's environment; drill-down to the source line of code; live exposure view; suggested remediation paths the customer only approves; one control board for all vulnerabilities and patch efforts; integrations to customer systems; patching performance over time as evidence for team, auditor and board. **Coming soon only**: automated attack paths; automated architecture diagrams with real trust boundaries.
- **Product narrative** 🟢: AI finds vulnerabilities faster than ever (both sides) → defense has to scale up → "Gain clarity. Take the lead." Audits and pentests are snapshots; Grube keeps watch between engagements. Never state that the product will replace the consulting.
- **Stats in use** 🟡 (from secondary coverage; verify against primary reports before launch): Verizon DBIR 2026 — exploitation of vulnerabilities is the #1 initial access vector; median 43 days (up from 32) to fully remediate known-exploited vulnerabilities. Google GTIG 2026 — AI is changing the pace and profile of vulnerability discovery.
- **Founder proof** 🟢 (from LinkedIn, employer not named on site): Manuel — security leader in MedTech; built ISMS through ISO 27001 certification and BSI C5 Type 2 attestation; app-sec requirements for an FDA-cleared, EU MDR Class IIa platform; GDPR/HIPAA/NIS2/CRA/AI Act; IAM, MDM, supplier assessments; ISO 27001 Lead Implementer; M.Sc. Business Informatics; previously Deutsche Post DHL automation. Nils — Head of Technology in MedTech; cloud infrastructure, software development, platform engineering; Kubernetes, AWS, Azure; video pipelines; NVIDIA Jetson embedded; DevOps/platform since 2020; leads Grube engineering ("the engineering crack").
- **Open items**: founder photos, Grube screenshot (placeholders on site), German homepage, nav update on framework/insight pages.

## 1. Product Overview

- **One-liner** 🟢: Executive-led CTO & CISO consulting that gets companies the security certifications that open markets.
- **What it does** 🟢: GovaGuard takes startups, scale-ups, and mid-market companies from zero to passed audit across security and compliance frameworks — ISO 27001, BSI C5, SOC 2, NIS2, DORA, HIPAA/HITRUST, ISO 42001, and EU Cyber Resilience Act readiness. Engagements are led personally by the two founders on a fixed scope; the positioning is explicitly anti-"paper ISMS" and anti-compliance-theater.
- **Category (the shelf)** 🟢: Cybersecurity / compliance consulting for security certifications.
- **Additional confirmed offerings** 🟢 (founder-confirmed 2026-09-17): penetration testing and red team exercises (home "Threat Intelligence" service card is accurate).
- **Type** 🟢: Professional services (consulting), GbR based in Cologne, Germany. Founders: Nils Carstensen, Manuel Eckarth.
- **Business model** 🟡: Fixed-scope consulting engagements, quoted after a gap analysis. No productized pricing published. (Fractional executive services were removed from the offering on 2026-09-17.)

## 2. Target Audience

- **Company type** 🟢: EU (especially DACH) technology companies, ~20–200 employees. Priority verticals: SaaS selling upmarket, digital health / medical devices (SaMD, DiGA), cloud providers serving German public sector or healthcare, ICT vendors serving financial entities.
- **Decision-makers** 🟡: Founders/CEOs (deal-blocked by missing certification), CTOs (own implementation, fear overhead), Heads of Engineering/Ops at companies without a security executive.
- **Primary use case** 🟢: An enterprise or regulated deal is blocked on a certification/attestation the company doesn't have.
- **Jobs to be done** 🟢:
  1. "Get us the certificate/report/Testat that unblocks the deal — without derailing the roadmap."
  2. "Tell us what the new regulation (NIS2/DORA/CRA/§ 393 SGB V) actually requires of us and do the pragmatic minimum well."

## 3. Personas 🟢 (primary persona validated by founders, 2026-09-17)

**Primary buyer & first contact: the Founder/CEO.** Write all copy for them first; the CTO reads second.

| Role | Cares about | Challenge | Promise |
|---|---|---|---|
| Founder/CEO (Champion + Financial Buyer) | Deal velocity, cost control | Enterprise deal stuck in security review | Certification as sales enablement, fixed scope |
| CTO (Decision Maker + User) | Engineering time, not building bureaucracy | No compliance experience in-house, fears template dumps | Practitioner-built ISMS the team can actually operate |
| Compliance/Ops lead (Technical Influencer) | Audit survival, evidence burden | Questionnaire fatigue, scattered evidence | One control set serving multiple frameworks |

## 4. Problems & Pain Points 🟢

- **Core problem**: enterprise/regulated buyers make certifications a procurement gate; missing them stalls or kills deals.
- **Why current solutions fall short**: vendor security questionnaires arrive faster than teams can answer them; template consultancies produce paper no auditor accepts; GRC tools automate evidence but not judgment.
- Regulation is expanding scope: NIS2 catches the mid-market by surprise (often via customer contracts), § 393 SGB V forces C5 on healthcare cloud, DORA arrives as 40-page contract addenda, CRA brings CE marking to software (Dec 2027).
- Cost of inaction: lost deals, remediation deadlines, management liability (NIS2), market exclusion (CRA).
- Emotional tension: founders discover compliance as a deal-blocker under time pressure; fear of buying "a folder of unread policies."

## 5. Competitive Landscape 🟡

- **Big 4 / large audit-adjacent consultancies**: enterprise pricing and pace; overkill for 20–200-person companies. Banks hire them; their vendors don't.
- **GRC platforms (Vanta, Drata, Secureframe)**: secondary competitors. Our stance (used in copy): genuinely useful for evidence automation, not a substitute for risk assessment, SoA, management review — "tooling helps, doesn't replace the work."
- **Local ISO-only Beratungen / TÜV-adjacent shops**: single-framework, often template-driven; rarely cover C5 (WP-Prüfung world) or the US side.
- **US compliance mills ("SOC 2 in 4 weeks")**: fast-paper competitors; our copy attacks this directly ("paper ISMS", "anyone promising ISO 27001 in 4 weeks").
- **Doing nothing / DIY**: the default for sub-50-employee companies until a deal forces the issue.

## 6. Differentiation 🟢

**Key differentiators** — how we solve it differently and why customers choose us:

1. **The EU+US pairing**: ISO 27001 + BSI C5 depth from Germany combined with SOC 2 + HIPAA readiness for the US — most DACH consultancies stop at ISO/C5; most US shops can't spell Testat. Hero thesis: "European rigor, US market access."
2. **One control set, many outputs**: build the ISMS once, attest ISO + SOC 2 + C5 on top — against parallel-program waste.
3. **Practitioner-led, no juniors** 🟢: founders hold active CTO and CISO roles today and sit in the audits they prepare (confirmed 2026-09-17).
4. **The C5 × healthcare intersection** (§ 393 SGB V + SaMD/FDA experience): a narrow, defensible niche few competitors occupy.
5. **Honest-broker comparison content**: "we run both programs, no horse in this race."

## 7. Objections & Anti-Personas 🟡 (top objection validated by founders)

- **#1 objection (validated): price / budget timing** ("too expensive right now", "maybe next quarter") → Response: anchor against the value of the blocked deal; the gap analysis is the small first commitment that produces a fixed quote.
- Objection: "Can't we just buy Vanta/Drata?" → Response: Tooling automates evidence, not judgment; auditors interview humans about a risk assessment the tool didn't write.
- "Competitor X promises it in 4 weeks." → That's a paper ISMS; Stage 2 auditors take it apart; re-work costs more than doing it once.
- **Anti-personas**: companies needing FedRAMP/CMMC (US-gov presence required), pure PCI DSS engagements, large enterprises wanting Big-4 coverage and audit-firm liability, anyone shopping for a certificate without doing the work.

## 8. Switching Dynamics (JTBD Four Forces) 🔴 (assumed)

- **Push**: blocked deal, new regulation, failed vendor assessment, questionnaire overload.
- **Pull**: fixed scope, founder-led delivery, one control set for both markets, realistic timelines stated publicly.
- **Habit**: "our devs handle security", an existing GRC tool subscription, an incumbent ISO consultant.
- **Anxiety**: consultant lock-in, engineering time drain, "will the auditor accept it?", paying twice for overlapping frameworks.

## 9. Customer Language 🟡

- **Words to use**: Testat (never "C5 certificate" — C5 is a Prüfbericht/Testat, issued by Wirtschaftsprüfer), "SOC 2 report" (not certificate), "certification readiness", "Betroffenheit" (NIS2), framework names as: ISO 27001, BSI C5, SOC 2 (Type I/II), NIS2, DORA, HIPAA, HITRUST (e1/i1/r2), ISO 42001, Cyber Resilience Act / CRA.
- **Words to avoid**: "HIPAA certified" (does not exist — say compliance posture / HITRUST as the certifiable proxy), "guaranteed certification", "100% secure", "audit-proof" as a promise, marketing superlatives.
- **Our attack vocabulary** (established in copy): "paper ISMS", "compliance theater", "the 12-month slog", "questionnaire fatigue", "template dump".
- 🔴 Missing: verbatim customer quotes. Collect 3–5 from real conversations.

## 10. Brand Voice 🟢

- **Tone**: terse, confident, technical, dry. Expert talking to experts. Anti-fluff, anti-hype.
- **Personality**: precise, honest (states costs and timelines competitors hide), pragmatic, slightly contrarian toward the compliance industry.
- **Style**: no emoji anywhere. German pages in Sie-Form, written natively (never translated). Comparison content stays genuinely neutral — the honesty is the conversion strategy.
- **Visual identity**: "refined brutalism + terminal security" — deep navy (#0a1628), teal accent (#00d4aa), JetBrains Mono + IBM Plex Sans, `[ GOVAGUARD ]` bracket logo, `// SECTION TAGS`.
- **DO**: name real numbers (costs, timelines, thresholds, dates); short declarative sentences; concrete regulatory citations (§ 393 SGB V, Art. 21, Art. 30).
- **DON'T**: superlatives, vague benefit language, invented statistics, credentials we don't hold.

## 11. Style Guide 🟢

Grammar, capitalization, and formatting conventions:

- Titles: 50–60 chars, pattern "{Keyword phrase} | GovaGuard". Meta descriptions 140–160 chars, written as ad copy.
- One H1 per page; content sections carry `// EYEBROW` tags; FAQ as `<details>` with FAQPage JSON-LD.
- Paragraphs ≤ 80 words; prose measure 62ch.
- German pages: `lang="de"`, own keyword-bearing slugs under `/de/`.
- Legal floor: AI-transparency notice in every footer + imprint section (EU AI Act Art. 50 posture); privacy policy must reflect the actual stack (Umami EU, Notion US/DPF).

## 12. Proof Points 🔴 (biggest gap)

- No public testimonials, logos, or case metrics yet. Until they exist: proof = specificity (real costs, real timelines, real regulatory dates) and founder-led delivery.
- Facts we cite (verified in research this week): DORA applies since 17 Jan 2025; CRA reporting live 11 Sep 2026, CE marking 11 Dec 2027; NIS2 thresholds (50 employees/€10M, 250/€50M); NIS2UmsuCG in force since 6 Dec 2025 (BGBl. 2025 I Nr. 301), BSI registration deadline (§ 33 BSIG) passed 6 Mar 2026; § 393 SGB V C5 obligation since 1 July 2024 (Digital-Gesetz); Typ 2 required for existing systems since 1 July 2025, new systems 18 months from launch (§ 393 Abs. 4); EUCS still not adopted (mid-2026).
- Founder credentials: none to publish yet (confirmed 2026-09-17) — lead with active-role experience, not certificates.
- TODO: first anonymized case study per anchor framework.

## 13. Content & SEO Context 🟢

- **Keyword clusters** (page ↔ primary keywords):
  - /iso-27001 + /de/iso-27001-beratung — iso 27001 consulting, ISO 27001 Beratung, Zertifizierung Kosten
  - /de/c5-testat — C5 Testat, BSI C5 Anforderungen, C5 § 393 SGB V (DE is primary market)
  - /soc-2 — soc 2 readiness, soc 2 for european companies
  - /de/nis2 — NIS2 betroffen, NIS2 Anforderungen, NIS2UmsuCG (lead magnet: Betroffenheits-Check)
  - /dora — dora ict third party requirements (vendor side, not banks)
  - /hipaa — hipaa compliance startup, hitrust certification cost
  - /iso-42001 — iso 42001 consulting (low competition, early bet)
  - /cra — cyber resilience act readiness, CRA CE marking
  - /compare/soc-2-vs-iso-27001 and /de/c5-vs-iso-27001 — highest-intent decision keywords
- **Internal linking rule**: every framework page links its comparison page + ≥2 siblings in body copy; 11-way footer.
- **Site blueprint**: claude.ai artifact "GovaGuard Site Blueprint" (session 2026-09-16/17).
- **AEO citation ruleset** (all insights pieces, set 2026-09-17): fact-first lede with number+date in first two sentences; one 40-60-word extractable definition block under the H1; 3-5 primary sources linked inline (laws, BSI/ENISA/AICPA — never competitor blogs); every stat attributed with source+year in-sentence; one comparison table where one exists; FAQ block with schema, answers self-contained ≤80 words; byline + reviewed-date on every piece; living pages (NIS2UmsuCG, CRA countdown) get their date bumped on every touch.
- **Measurement**: Umami Cloud (EU region, cookieless) + Google Search Console (pending TLS/launch). Judge pages at ~8 weeks on impressions; leads tracked in Notion "Contact Form Submissions" DB (Status: New → Contacted → Qualified → Closed).

## 14. Goals

- **Primary business goal** 🟡: qualified inbound consulting leads from framework-intent search, EU+US.
- **Key conversion action** 🟢: contact form ("Secure Consultation") → Notion database; secondary: NIS2 Betroffenheits-Check completion.
- **Current metrics** 🟢: pre-launch baseline = zero; site not yet serving production TLS.
