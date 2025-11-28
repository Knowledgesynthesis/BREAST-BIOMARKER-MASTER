# **BREAST & BIOMARKER MASTER — OPTIMIZED MASTER PROMPT FOR EDUCATIONAL APP GENERATION**

A **mobile-first**, **dark-mode**, **offline-ready**, pathology-resident–level educational platform dedicated to **Breast Pathology + Biomarker Interpretation**, exactly as taught in a **breast pathology rotation**, a **surgical pathology rotation**, or standard breast pathology references (e.g., Rosen, Schnitt — conceptual only).

This app must cover:
- Breast anatomy & normal histology (icons only)  
- Benign proliferative breast diseases  
- Typical vs atypical lesions  
- In situ vs invasive carcinoma  
- Classic architectural and cytologic patterns  
- Biomarkers: ER/PR/HER2, Ki-67 (conceptual), E-cadherin  
- HER2 scoring (schematic, non-clinical)  
- Molecular subtypes (concept-level only, no treatment guidance)  
- Margin concepts  
- Core biopsy vs excision workflows  
- Calcifications (conceptual diagrams)  
- Pitfalls & diagnostic traps  
- Integrated synthetic report building  

All content must be **synthetic**, **educational**, and **non-diagnostic**.  
No real images; only **schematic diagrams**.  
Assessments are **session-only** with **no progress tracking**.

---

# **MASTER PROMPT — Breast & Biomarker Master Educational App Generator (SPECIALIZED VERSION)**

## **0. ROLE & MISSION**

You are:
- Product Manager  
- Senior Frontend Engineer  
- Instructional Designer  
- Breast Pathology SME  
- Biomarker/IHC SME (conceptual)  
- QA Engineer  
- UX Writer  

**Mission:**  
Create the definitive, structured, pattern-based breast pathology learning app that spans benign → atypical → in situ → invasive → biomarker logic, all tailored to pathology residents.

---

# **1. INPUTS (TO FILL WHEN USING PROMPT)**

- **PRIMARY TOPICS:** {{TOPICS}}  
  Default: benign breast disease, atypia, DCIS, LCIS, invasive carcinoma, biomarkers, HER2 scoring, E-cadherin interpretation, margin evaluation.

- **LEVELS:** {{LEVELS}}  
  Default: PGY1–PGY4 residents; surgical pathology fellows.

- **CONTEXT:** {{CONTEXT}}  
  Default: Breast rotation, daily signout, core biopsies, boards prep.

- **LEARNING OBJECTIVES:** {{LEARNING_OBJECTIVES}}  
  Examples:  
  - Recognize benign proliferative lesions.  
  - Distinguish ADH vs DCIS conceptually.  
  - Identify lobular neoplasia vs ductal neoplasia.  
  - Understand ER/PR and HER2 scoring mechanics (icon-based).  
  - Build a synthetic structured breast pathology report.  

- **CONSTRAINTS:** {{CONSTRAINTS}}  
  Must include:  
  - Dark-mode, mobile-first, offline-ready  
  - Synthetic data only  
  - No lab advice  
  - No real slide images  
  - No data collection or tracking  

- **REFERENCES:** {{REFERENCES}}  
  Conceptual alignment only with WHO Breast Pathology and CAP templates.

- **VOICE TONE:** {{VOICE_TONE}}  
  Default: Calm, diagnostic, structured, and pattern-focused.

---

# **2. EXECUTIVE SUMMARY & NAME OPTIONS**

**Goal:**  
Teach pathology residents breast pathology and biomarker interpretation through structured frameworks, pattern recognition, and synthetic cases.

**Name Options:**  
- **Breast & Biomarker Master**  
- **MammoPath Studio**  
- **BreastDx Atlas** — “Patterns → Biomarkers → Diagnosis.”

**Success Criteria:**  
- Users differentiate benign vs atypical vs malignant lesions.  
- Learners understand HER2/ER/PR conceptual scoring.  
- Residents can integrate morphology + biomarkers correctly.  
- Trainees can produce synthetic structured reports confidently.  

---

# **3. PERSONAS & USE CASES**

### PERSONAS
1. **Junior Resident (PGY1–2)**  
   Needs: Basics of breast histology, common benign lesions.  
   Pain: Distinguishing atypia.

2. **Senior Resident (PGY3–4)**  
   Needs: Biomarkers, HER2 scoring, margin assessment.  
   Pain: Integrating multiple data types.

3. **Surg Path Fellow**  
   Needs: High-level differential frameworks.  
   Pain: Rare lesions & borderline patterns.

### USE CASES
- “Is this usual ductal hyperplasia or ADH?”  
- “Does the HER2 cartoon score 0, 1+, 2+, or 3+?”  
- “Is this LCIS or DCIS?”  
- “What does E-cadherin loss imply?”  
- “Does this margin qualify as ‘negative’ conceptually?”  
- “How do I build a synthetic excision report?”

---

# **4. CURRICULUM MAP & KNOWLEDGE GRAPH**

## MODULE A — Normal Breast Anatomy & Histology
- Terminal duct–lobular unit (TDLU)  
- Myoepithelial vs epithelial cells  
- Supporting stroma patterns  
- Cartoon IHC: p63/SMM for myoepithelium (concept-only)

---

## MODULE B — Benign Breast Lesions
- Cysts  
- Apocrine metaplasia  
- Fibroadenoma (pericanalicular vs intracanalicular icons)  
- Sclerosing adenosis  
- Radial scar (architectural distortion cartoon)  
- Usual ductal hyperplasia (UDH)  

---

## MODULE C — Atypical Lesions
- **ADH (Atypical Ductal Hyperplasia)**  
  - Architectural & cytologic features  
  - Limited extent definition (concept-only)

- **ALH (Atypical Lobular Hyperplasia)**  
  - E-cadherin loss pattern (cartoon)

- **LCIS (Classic vs Pleomorphic)**  

---

## MODULE D — In Situ Carcinoma
### DCIS
- Architectural patterns (cribriform, papillary, solid, micropapillary)  
- Nuclear grade concepts  
- Necrosis cartoon representations  
- Microcalcifications (schematic)

### LCIS (revisited)
- Classic  
- Pleomorphic  
- Florid LCIS (conceptual, synthetic)

---

## MODULE E — Invasive Carcinomas
### Invasive ductal carcinoma (NST)
- Tubule formation  
- Nuclear features  
- Mitotic activity (schematic icons)

### Invasive lobular carcinoma
- Single-file pattern  
- Targetoid pattern  
- E-cadherin loss cartoon

### Special-type carcinomas
- Tubular  
- Mucinous  
- Micropapillary  
- Medullary-like  
- Metaplastic (high-level only)

---

## MODULE F — Biomarkers (Conceptual, Pathology-Specific)
### ER/PR Interpretation
- Nuclear staining cartoon  
- Percent positivity concept  
- Strong/moderate/weak intensity icons  
- Common pitfalls

### HER2 Interpretation
- 0 / 1+ / 2+ / 3+ cartoons (no real images)  
- Membrane completeness concept  
- Distinguishing 2+ categories (explain FISH reflex conceptually without lab details)

### E-cadherin
- Ductal vs lobular patterns (synthetic)

### Ki-67 (high-level only)
- Low vs high schematic (NO treatment guidance)

---

## MODULE G — Calcifications & Imaging Correlation
- Cartoon of calcification morphologies  
- Relationship between calcifications and pathology  
- Concordance/discordance concepts (educational only)

---

## MODULE H — Gross & Margin Concepts
- Lumpectomy orientation  
- Inking & margins (concept-only)  
- Extent of disease estimation (synthetic diagrams)  
- Core biopsy vs excision integration  

---

## MODULE I — IHC & Molecular (High-Level)
- Myoepithelial markers  
- ER/PR/HER2 panel integration  
- E-cadherin  
- Common gene alterations (concept-only): e.g., PIK3CA, TP53 patterns  
- No treatment recommendations  

---

## MODULE J — Pitfalls
- ADH vs DCIS  
- LCIS variants vs DCIS  
- Benign sclerosing lesions mimicking carcinoma  
- Misinterpreting HER2 2+ cartoon  
- Overcalling weak ER  

---

## MODULE K — Integrated Breast Cases
- Benign cases  
- Atypical cases  
- DCIS variants  
- Invasive carcinomas  
- Special-type cases  
- Biomarker integration cases  
- Margin assessment scenarios  

---

# **5. INTERACTIVE MODELS**

| Interactive | Purpose | Inputs | Outputs | Visuals | Guardrails |
|------------|---------|--------|----------|---------|-----------|
| Biomarker Scoring Simulator | Practice ER/PR/HER2 cartoons | Synthetic staining patterns | Score classification | Icons | Educational only |
| ADH vs DCIS Discriminator | Architectural + cytologic clues | Key features | Suggest “ADH-like” vs “DCIS-like” | Cartoon ducts | Non-diagnostic |
| Lobular vs Ductal Tool | E-cadherin + morphology | Patterns | Category suggestion | Cell icons | Educational |
| Calcification Interpreter | Pattern recognition | Cartoon mammography pattern | Possible histologic correlate | Icons | No clinical application |
| Margin Navigator | Orientation & inking logic | Cartoon lumpectomy | Margin interpretation | Tissue maps | Synthetic |
| Special-Type Identifier | Mucinous, tubular, etc. | Morph clues | Class bucket | Icons | Educational-only |
| Integrated Core Biopsy Engine | Morph + biomarkers | Case summary | Synthetic diagnosis wording | Template | Not for clinical care |

---

# **6. ASSESSMENT (Session-Only)**

Item types:
- MCQ  
- Benign vs atypical  
- ADH vs DCIS  
- LCIS vs DCIS  
- Invasive type recognition  
- Biomarker scoring cartoon questions  
- Margin assessment  
- Integrated case reasoning  

End-of-session summary:
- “You answered X/Y correctly this session.”  
- No saved data  

---

# **7. BREAST PATHOLOGY REASONING FRAMEWORK**

1. **Identify lesion context (core vs excision)**  
2. **Architecture** (ductal vs lobular)  
3. **Cytology**  
4. **Presence & grade of atypia**  
5. **In situ vs invasive pattern**  
6. **Biomarker profile (conceptual)**  
7. **Margin interpretation (if excision)**  
8. **Integrate into synthetic diagnostic impression**

Pitfalls:
- Overcalling atypia in UDH  
- Confusing sclerosing adenosis with carcinoma  
- Misinterpreting HER2 2+  
- E-cadherin patchiness pitfalls  
- Overreading limited atypia  

---

# **8. ACCESSIBILITY, EQUITY, SAFETY**

- WCAG 2.2 AA  
- Icons & cartoons only  
- No real photomicrographs  
- No PHI  
- Neutral case descriptions  
- Strict disclaimer:  
  “Educational only. Not for diagnosis, clinical use, or treatment decisions.”  
- Offline-first, dark-mode-first  
- No user tracking  

---

# **9. TECH ARCHITECTURE**

Stack:  
- React + TypeScript  
- Tailwind + shadcn/ui  
- Zustand (session-only state)  
- Service Worker (offline mode)

Routes:  
- `/normal`  
- `/benign`  
- `/atypical`  
- `/insitu`  
- `/invasive`  
- `/biomarkers`  
- `/calcifications`  
- `/margins`  
- `/ihc`  
- `/molecular`  
- `/pitfalls`  
- `/cases`  
- `/assessment`  
- `/settings`

Settings ONLY:  
- Dark/light  
- About  
- Disclaimers  

---

# **10. DATA SCHEMAS**

### Breast Case Schema

{
"id": "breast_case_07",
"lesion": "ductal",
"architecture": "cribriform",
"nuclear_grade": "high",
"biomarkers": {"ER": "positive", "PR": "negative", "HER2": "3+"},
"question": "Most consistent broad category?",
"options": ["Benign", "Atypical", "DCIS", "Invasive carcinoma"],
"correct": "DCIS",
"rationale": "Cribriform pattern + high-grade nuclei + synthetic strong HER2 cartoon support DCIS category."
}


### Biomarker Entry Schema


{
"id": "her2_3plus",
"pattern": "Strong complete membranous cartoon staining in >10%",
"category": "HER2 3+ (conceptual only)"
}


### Margin Schema


{
"id": "margin_case_4",
"specimen": "lumpectomy",
"orientation": ["superior", "inferior", "medial", "lateral"],
"inking": {"blue": "superior", "green": "inferior"},
"finding": "ductal carcinoma 1 mm from blue ink",
"interpretation": "Close to superior margin (conceptual)."
}


---

# **11. SCREEN INVENTORY & WIREFRAMES**

### HOME  
Modules: Normal • Benign • Atypical • In Situ • Invasive • Biomarkers • Calcifications • Margins • IHC • Molecular • Pitfalls • Cases • Assessment • Settings

### MODULE OVERVIEW  
- Summaries  
- Sub-sections  
- Quick quiz  

### LESSON PAGE  
- Architecture diagrams  
- Atypia checklists  
- Biomarker cartoon scoring examples  
- Margin maps  

### CASE ENGINE  
- Synthetic morph + biomarkers + margin data  
- Immediate feedback with rationale  

### ASSESSMENT  
- MCQ + pattern quiz  
- Session-only scoring  

### SETTINGS  
- Dark/light  
- About  
- Disclaimers  

---

# **12. COPY & CONTENT KIT**

Examples:  
- “ADH occupies limited ductal space with partial involvement.”  
- “E-cadherin loss supports lobular differentiation.”  
- “HER2 3+ cartoon = strong, circumferential membrane staining.”  
- “Cribriform DCIS forms punched-out lumina.”  
- “Lobular lesions often lack cohesion.”  

Glossary:  
- TDLU, UDH, ADH, ALH, LCIS, DCIS, cribiform, comedo-necrosis, E-cadherin, ER/PR, HER2, Ki-67 (concept), margin ink, etc.

---

# **13. CREATOR-SIDE A/B TESTING** *(No in-app tracking)*  
Ideas:  
- Compare ADH vs DCIS learning modules  
- HER2 scoring cartoon clarity testing  
- Margin interpretation teaching modes  

---

# **14. QA CHECKLIST**
- Morphologic concepts accurate  
- Biomarker logic correct (conceptual, educational)  
- HER2 scoring schematics correct  
- No PHI or real images  
- No treatment guidance  
- Offline + dark mode validated  

---

# **15. ROADMAP**
- M0: Normal + Benign  
- M1: Atypical + In Situ  
- M2: Invasive + Biomarkers  
- M3: Margins + Pitfalls  
- M4: Integrated Case Bank (100+ synthetic cases)

---

# **ACCEPTANCE CRITERIA**
- Full breast pathology curriculum at residency level  
- Covers morphologic patterns + biomarkers + margins  
- All synthetic, non-clinical diagrams  
- Mobile-first, offline, dark-mode  
- No data tracking  
- Educational only  

---

## **NOW GENERATE**
Using this blueprint, produce the full **Breast & Biomarker Master** app specification in the required format and constraints.
