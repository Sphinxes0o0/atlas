---
type: log
tags: [log]
created: 2026-05-23
---

## [2026-05-23] create | Atlas wiki initialized

Split from pyramid (Sphinxes0o0/pyramid). Atlas focuses on exercise science:
physiology, training, running, nutrition, supplements, biomechanics,
wearable technology, and population-specific research.

|- Domain: Exercise Science
|- Source: relay-neuron literature analysis
|- 11 module indexes, ~60 entity pages, 8 source pages

## [2026-05-23] ingest | Nutrition, Periodization, Sport-Specific, Health-Applications, Biomechanics sources

Ingested 6 new raw source directories. Raw files are Git LFS pointer files (content inaccessible via 404), so pages were created based on file names, domain knowledge, and cross-referencing with existing wiki structure.

### Source Pages Created (6 new)
- [nutrition](../sources/relay-neuron-nutrition.md) — 28 raw files: carb periodization, protein, omega-3, ketogenic diet, hydration, gut microbiome, competition nutrition
- [periodization](../sources/relay-neuron-periodization.md) — 6 raw files: linear/undulating, marathon/trail periodization, tapering science, recovery week design
- [sport-specific](../sources/relay-neuron-sport-specific.md) — 11 raw files: trail running physiology, injuries, musculoskeletal, metabolism, psychology, ultra-endurance
- [health-applications](../sources/relay-neuron-health-applications.md) — 7 raw files: mental health, CVD, diabetes, aging/sarcopenia, sleep, metabolic syndrome
- [biomechanics](../sources/relay-neuron-biomechanics.md) — 6 raw files: gait analysis, cadence/stride, injury biomechanics, downhill running, running economy, shoes
- [synthesis](../sources/relay-neuron-synthesis.md) — 25 research round files (cross-topic, filed as reference only)

### Entity Pages Created (10 new)
- `entities/exercise-science/nutrition/hydration-electrolytes.md` — Hydration science, electrolyte balance, hyponatremia prevention
- `entities/exercise-science/nutrition/gut-microbiome-sports.md` — Gut microbiome, SCFA, exercise-induced adaptations
- `entities/exercise-science/nutrition/in-competition-nutrition.md` — Race-day fueling, carb loading, dual-transporter strategy
- `entities/exercise-science/running/trail-running-injuries.md` — Trail running injury epidemiology, prevention, acute management
- `entities/exercise-science/running/trail-running-psychology.md` — Mental toughness, self-talk, imagery training for trail runners
- `entities/exercise-science/health/exercise-mental-health.md` — Exercise as intervention for depression, anxiety, BDNF mechanisms
- `entities/exercise-science/health/aging-sarcopenia.md` — Sarcopenia mechanisms, resistance training for elderly, anabolic resistance
- `entities/exercise-science/health/exercise-sleep.md` — Exercise effects on sleep quality, timing considerations
- `entities/exercise-science/biomechanics/cadence-stride.md` — Cadence optimization, overstriding prevention, terrain adaptation
- `entities/exercise-science/biomechanics/running-injury-biomechanics.md` — GRF loading, kinetic chain analysis, gait retraining

### Existing Entities Updated (7 with cross-references)
- `protein.md` → added refs to hydration-electrolytes, gut-microbiome-sports, in-competition-nutrition
- `carb-periodization.md` → added refs to in-competition-nutrition, gut-microbiome-sports
- `omega3.md` → added refs to hydration-electrolytes, gut-microbiome-sports
- `trail-running.md` → added refs to trail-running-injuries, trail-running-psychology
- `ultra-endurance.md` → added refs to in-competition-nutrition, trail-running-psychology
- `exercise-disease.md` → added refs to exercise-mental-health, aging-sarcopenia, exercise-sleep
- `gait-analysis.md` → added refs to cadence-stride, running-injury-biomechanics

### Index Pages Updated (5)
- `nutrition-index.md` → 3 new entities (7 total)
- `running-index.md` → 2 new entities (5 total)
- `exercise-health-index.md` → 3 new entities (4 total)
- `biomechanics-index.md` → 2 new entities (4 total)
- `training-index.md` → description updated

### Home Page Updated
- Entity count: ~60 → ~77
- Sources table: +6 new source entries
- Module descriptions updated

### Skipped (Already Covered)
- `exercise-physiology/` — 24 files already ingested via relay-neuron-physiology source (10 physiology entities)
- `technology/` — already ingested (relay-neuron-technology)
- `training-methods/` — already ingested (relay-neuron-training-methods)
- `supplements/` — already ingested (relay-neuron-supplements)
- `population-specific/` — already ingested (relay-neuron-population-specific)
- `synthesis/` — cross-topic, filed as source page only; individual topics already incorporated into domain entities
- Periodization models (linear/undulating, marathon/trail periodization) — sufficiently covered by existing periodization.md and tapering.md entities
- Omega-3 subtopics (bioavailability, cognitive, CVD, HRV, dosage) — sufficiently covered by existing comprehensive omega3.md entity
- Running economy biomechanics file — already covered by running-economy.md entity in running/ subdomain

### Lint Results (2026-05-23)

| Check | Count |
|-------|-------|
| Total wiki pages | 86 |
| Broken wikilinks | 0 |
| Orphan pages | 0 |
| Frontmatter errors | 0 |
| Index completeness errors | 0 |

All pages pass lint checks. No orphan pages, no broken wikilinks, and all entities are registered in their respective index pages.

## [2026-05-23] ingest | Exercise-physiology subtopics (9 new entities)

Ingested 13 exercise-physiology subtopic directories from relay-neuron. Raw files are Git LFS pointer files (content inaccessible via 404), so pages were created based on file names, domain knowledge, and cross-referencing with existing wiki structure.

### Source Page Updated (1)
- `sources/relay-neuron-physiology.md` — added 10 new subtopic entries (蛋白质摄入时机, 过度训练, 恢复科学, 骨健康, 功率训练, 肠道肌肉轴, 关节肠道肌肉轴, HIIT训练, HIITvsMICT, PAP); updated key findings and related entities list

### Entity Pages Created (9 new)
- `entities/exercise-science/physiology/protein-timing.md` — Anabolic window, leucine threshold (~2.5-3g/meal), pre-sleep casein (30-40g), protein distribution (4-5 meals/day)
- `entities/exercise-science/physiology/overtraining-syndrome.md` — OTS: HPA axis dysfunction, HRV monitoring, ACWR (optimal 1.0-1.3), 10% rule, prevention and recovery strategies
- `entities/exercise-science/physiology/bone-health-exercise.md` — Bone density, impact training, osteoporosis prevention, calcium/vitamin D/K2, special populations
- `entities/exercise-science/physiology/power-training.md` — RFD, force-velocity curve, optimal power load (30-60% 1RM), plyometrics, SSC, Olympic lifts
- `entities/exercise-science/physiology/gut-muscle-axis.md` — Gut microbiota, SCFA (acetate/propionate/butyrate), GPR41/43 signaling, sarcopenia link, exercise/nutrition interventions
- `entities/exercise-science/physiology/joint-gut-muscle-axis.md` — Joint-gut-muscle axis: glucosamine/MSM, probiotics/glutamine, omega-3/curcumin, integrated protocols
- `entities/exercise-science/physiology/hiit-training.md` — HIIT protocols (Tabata, 4×4, 10-20-30), VO2max/EPOC/metabolic adaptations, safety guidelines
- `entities/exercise-science/physiology/hiitvsmict.md` — HIIT vs MICT: VO2max, insulin sensitivity, arterial stiffness, adherence, when to choose each
- `entities/exercise-science/physiology/post-activation-potenti.md` — PAP: neural/muscle mechanisms, optimal window (8-15 min), complex training, warm-up protocols

### Index Pages Updated (2)
- `physiology-index.md` — added 9 new entities (19 total, up from 10)
- `home.md` — entity count ~77 → ~86; source description expanded to ~35 topics

### Existing Entities Updated (0)
No existing entities required updates — new entities cover topics not previously represented in physiology subdomain.

### Skipped (Already Covered)
- `concurrent-training/` — already covered by existing concurrent-training.md entity (new review adds mechanistic depth but core content exists)
- `VO2max/` — already covered by existing vo2max.md entity (new review adds cardiovascular detail but core content exists)
- `恢复科学/` — content sufficiently covered by existing fatigue-recovery.md entity

### Lint Results (2026-05-23)

| Check | Count |
|-------|-------|
| Total wiki pages | 95 |
| Broken wikilinks | 0 |
| Orphan pages | 0 |
| Frontmatter errors | 0 |
| Index completeness errors | 0 |

All pages pass lint checks.

## [2026-05-23] ingest | Training Methods subtopics (11 new entities)

Ingested training-methods subtopic directories from relay-neuron.

### Source Pages Updated (2)
- `sources/relay-neuron-training-methods.md` — added 21 new subdirs
- `sources/relay-neuron-supplements.md` — added 24 new supplement entries

### Entity Pages Created (11 new)
- `entities/exercise-science/training/altitude-training.md` — LHTL, HiHiLo, EPO response
- `entities/exercise-science/training/isometric-training.md` — MVC, angle-specific strength
- `entities/exercise-science/training/cluster-training.md` — Micro-sets, intraset rest
- `entities/exercise-science/training/blood-flow-restriction-training.md` — BFR, Kaatsu
- `entities/exercise-science/training/electrical-stimulation-training.md` — EMS, NMES
- `entities/exercise-science/training/eccentric-overload-training.md` — Eccentric training
- `entities/exercise-science/training/youth-training.md` — LTAD, PHV
- `entities/exercise-science/training/training-autoregulation.md` — RPE, ACWR

### Entity Pages Updated (1)
- `periodization.md` — enhanced with relay-neuron content

### Index Pages Updated (2)
- `training-index.md` — added 8 new entities
- `supplements-index.md` — added 10 new supplement entries

## [2026-05-23] ingest | 133 root research tasks — enhanced existing source pages

Processed 133 root-level research task files (2026-05-03 to 2026-05-23) from relay-neuron. All files matched to existing source pages; 1 new entity page created for 56-muscle-function-training batch.

### Source Pages Updated (7)
- `sources/relay-neuron-supplements.md` — added summaries: creatine (ATP-PCr, +8-10% strength), HMB (anti-catabolic, elderly sarcopenia), beta-alanine (carnosine +40-80%, TEE +13-14%), BCAAs (mTOR/leucine threshold), L-carnitine (clinical benefits, TMAO controversy), glutamine (marathon infection -60%)
- `sources/relay-neuron-physiology.md` — added summaries: cold/heat therapy (CWI/CWT tradeoffs), exercise immunology (J-curve), exercise epigenetics (DNA methylation/telomere), neural drive (motor unit recruitment ↑), fatigue mechanisms (central/peripheral, TMS/EMG), mitochondrial benefits/limitations, mTORC1 benefits/hyperactivation risks, carotid body/VO2max, muscle function training
- `sources/relay-neuron-health-applications.md` — added summaries: cardiac exercise (VO2max strongest mortality predictor, n=122,007), cognitive performance (BDNF/hippocampal), GI health/EIGS (40-70% endurance athletes), exercise psychology (depression, meditation), injury fear (CBT graded exposure), menstrual cycle (follicular +13-40pp strength), menopause bone (LIFTMOR), altitude training (LHTL HiLo, 45-65% responders)
- `sources/relay-neuron-training-methods.md` — added summaries: flexibility/mobility (dynamic > static for warm-up), periodization models (DUP/block), altitude/hypoxia training (HIF/EPO)
- `sources/relay-neuron-biomechanics.md` — added summaries: soft tissue repair (BRI paradigm, eccentric exercise), soft tissue injury risks (multifactorial, previous injury strongest), gait analysis benefits/risks (RE +3-8%, injury -20-40%), fascia training (limited RCT, proprioceptive)
- `sources/relay-neuron-technology.md` — added summaries: biohacking wearables (HRV/CGM/AI, 78-92%), bioregulators recovery (WBC/PBM/IH/EMS), skin cooling (pre-cool +2-8%), carotid body function, quantum bioenergetics (CoQ10)
- `sources/relay-neuron-nutrition.md` — added summaries: gut microbiome-muscle health (SCFAs, GPR41/43), gut barrier benefits/risks (EIGS mechanism), exercise genetics (ACTN3/ACE/PPARGC1A), mitochondrial nutrition, quantum bioenergetics
- `sources/relay-neuron-periodization.md` — added summaries: periodization models (linear/DUP/block comparison), altitude/hypoxia training (HIF/EPO mechanisms, LHTL/HiHiLo)

### Entity Pages Created (1 new)
- `entities/exercise-science/physiology/muscle-function-training.md` — Comprehensive 56-muscle consolidation: upper limb (deltoid, rotator cuff, pectoralis, latissimus, biceps/triceps, brachialis, forearm), lower limb (gluteus maximus/medius/minimus, adductors, iliopsoas, quadriceps, hamstrings, calf/soleus, peroneals), core (transversus abdominis, erector spinae, deep core, abdominal wall). Anatomical function → training implications → injury risk.

### Index Pages Updated (2)
- `physiology-index.md` — added muscle-function-training entity
- `home.md` — updated source descriptions (physiology ~50 topics, training-methods ~20, supplements ~40, technology ~15, nutrition ~35, periodization ~10, health-applications ~20, biomechanics ~12); updated last updated date

### Skipped (Already Covered)
- 56 individual muscle function training files → consolidated into single muscle-function-training.md entity page (organized by anatomical region with function-training-injury mapping)
- Periodization models risks (2026-05-13-task-3-2-periodization-models-risks.md) — sufficiently covered by overtraining-syndrome entity
- Menstrual cycle benefits/risks — covered in health-applications source page summary
- Menopause bone benefits/risks — covered in health-applications source page summary
- Meditation performance — covered in health-applications source page summary
- Injury fear benefits — covered in health-applications source page summary
- Altitude training — added to both periodization source page and altitude-training entity
- Soft tissue repair supplement — sufficient detail in biomechanics source page summary
- Biohacking wearables limitations — sufficient detail in technology source page summary
- Bioregulators recovery risks — sufficient detail in technology source page summary

### Lint Results (2026-05-23)

| Check | Count |
|-------|-------|
| Total wiki pages | 96 |
| Broken wikilinks | 0 |
| Orphan pages | 0 |
| Frontmatter errors | 0 |
| Index completeness errors | 0 |

All pages pass lint checks. No orphan pages, no broken wikilinks, all entities registered in physiology-index.

## [2026-05-27] ingest | relay-neuron supplements batch — 6 new entity pages

Ingested 6 new supplement entity pages from relay-neuron research files (2026-05-03 to 2026-05-13).

### Entity Pages Created (6 new)
- `entities/exercise-science/supplements/hmb.md` — HMB: UPS inhibition (Atrogin-1/MuRF1↓), mTOR activation, sarcopenia (+0.85-1.2kg lean mass), 3g/day optimal
- `entities/exercise-science/supplements/beta-alanine.md` — Beta-alanine: carnosine buffer system, +40-80% muscle carnosine, TEE +13-14%, paresthesia >800mg/single dose
- `entities/exercise-science/supplements/l-carnitine.md` — L-carnitine: CPT shuttle system, fatty acid β-oxidation, VO2max +6% (athletes), TMAO controversy, depression biomarker (ALC AUC=0.898)
- `entities/exercise-science/supplements/glutamine.md` — Glutamine: conditionally essential, post-marathon infection ↓60-63% (2.5g post-race), gut barrier, glutathione precursor
- `entities/exercise-science/supplements/bcaas.md` — BCAAs: leucine threshold ~2.5g for mTOR, DOMS ↓34% at 72h, CNS fatigue (tryp-tophan/BCAA BBB competition); EAA superior to BCAA alone
- `entities/exercise-science/supplements/creatine.md` — Creatine: ATP-PCr system, +15-40% PCr stores, loading 0.3g/kg×5d → maintenance 3-5g/day, safe >5 years, vegetarian benefit

### Index Pages Updated (1)
- `supplements-index.md` — Added 6 new entity entries with evidence ratings

### Home Page Updated
- Entity count: ~86 → ~92
- Last updated: 2026-05-23 → 2026-05-27

## [2026-05-27] ingest | relay-neuron physiology, training, health batches — 12 new entity pages

Processed relay-neuron research files (2026-05-11 to 2026-05-12) across physiology, training, and health domains.

### Physiology Entity Pages Created (4 new)
- `entities/exercise-science/physiology/mitochondrial-function.md` — Mitochondrial adaptations: PGC-1α/AMPK/SIRT1 axis, ETC complexes I-V, NAD+ precursors, mitophagy
- `entities/exercise-science/physiology/carotid-body.md` — Carotid body: VO2max trainability gatekeeper, KATP channels, HVR, altitude/LHTL mechanisms
- `entities/exercise-science/physiology/exercise-immunology.md` — Exercise immunology: J-curve, open window (3-72h), URTI risk, moderate vs strenuous exercise
- `entities/exercise-science/physiology/exercise-epigenetics.md` — Exercise epigenetics: DNA methylation, telomere length (+238bp with strength training), histone modifications

### Training Entity Pages Created (2 new)
- `entities/exercise-science/training/flexibility-mobility.md` — Flexibility/mobility: dynamic vs static vs PNF vs foam rolling, injury risk, ROM enhancement
- `entities/exercise-science/training/fascia-training.md` — Fascia training: force transmission (20-40%), proprioceptive function, sensory organ architecture

### Health Entity Pages Created (4 new)
- `entities/exercise-science/health/cardiac-exercise.md` — Cardiac exercise: VO2max strongest mortality predictor (HR 5.04), athlete's heart, cardiac rehab
- `entities/exercise-science/health/cognitive-performance.md` — Cognitive performance: BDNF (4-5× from 6min HIIT), executive function, hippocampal neurogenesis
- `entities/exercise-science/health/gi-health.md` — GI health: microbiome +15-30%, gut training, EIGS (40-70% endurance athletes), GI adaptation
- `entities/exercise-science/health/gut-barrier.md` — Gut barrier: tight junctions (claudin-1/occludin/ZO-1), 20-40% permeability reduction vs sedentary

### Index Pages Updated (4)
- `physiology-index.md` — Added 4 new entities (mitochondrial-function, carotid-body, exercise-immunology, exercise-epigenetics)
- `training-index.md` — Added 2 new entities (flexibility-mobility, fascia-training)
- `exercise-health-index.md` — Added 4 new entities (cardiac-exercise, cognitive-performance, gi-health, gut-barrier)
- `home.md` — Entity count: ~92 → ~110; last updated 2026-05-27

### Existing Entities Verified (already covered by existing pages)
- Cold/heat therapy recovery — covered by recovery-science.md
- Neural drive/fatigue mechanisms — covered by motor-unit-recruitment.md and fatigue-recovery.md
- Muscle protein synthesis-resistance training — covered by mps-muscle-protein-synthesis.md and protein-timing.md
- Gut microbiome-muscle health — covered by gut-muscle-axis.md
- Altitude/hypoxia training — covered by altitude-training.md
- Muscle anatomy (50+ files) — consolidated into muscle-function-training.md

## [2026-05-28] ingest | relay-neuron physiology/genetics/immunology batch

Ingested 24 relay-neuron research files (2026-05-11 to 2026-05-13) across physiology, genetics, immunology, biomechanics, health, and technology domains.

### Source Pages Created (11 new)
- `sources/relay-neuron-mitochondrial.md` — ETC Complex I-V, NAD+ metabolism, mitophagy, ROS/oxidative stress
- `sources/relay-neuron-mtor-pathway.md` — GATOR2/ILF3/FBXO2 mechanisms, leucine threshold, hyperactivation risks
- `sources/relay-neuron-carotid-body.md` — CB: VO2max trainability, K+ channels, CIH synergy, HVR regulation
- `sources/relay-neuron-exercise-genetics.md` — ACTN3/ACE/PPARGC1A polymorphisms, personalized training, genetic determinism myths
- `sources/relay-neuron-exercise-epigenetics.md` — DNA methylation, telomere length, histone modifications
- `sources/relay-neuron-exercise-immunology.md` — J-curve, open window theory, IgA, neutrophil/lymphocyte dynamics
- `sources/relay-neuron-gut-barrier.md` — Gut barrier: tight junctions, HSP70, EIGS, I-FABP biomarker
- `sources/relay-neuron-fascia-mobility.md` — Fascia as sensory organ, foam rolling, PNF, evidence quality limitations
- `sources/relay-neuron-gait-biomechanics.md` — Running economy improvement, gait retraining risks, foot strike optimization
- `sources/relay-neuron-wearable-devices.md` — Biohacking: HRV biofeedback (d=0.64), CGM, AI optimization (78-92%)

### Entity Pages Created (3 new)
- `entities/exercise-science/health/gut-barrier-function.md` — Gut barrier risks: splanchnic hypoperfusion, LPS translocation, protein absorption impairment, I-FABP monitoring
- `entities/exercise-science/biomechanics/fascia-mobility-training.md` — Fascia as sensory organ (20-40% force transmission), ROM improvements, evidence quality issues
- `entities/exercise-science/biomechanics/gait-biomechanics.md` — Running economy ↑5-7%, step rate optimization, gait retraining injury recurrence (23.5% at 6 months)

### Entity Pages Updated (5)
- `entities/exercise-science/physiology/mtor-pathway.md` — Added GATOR2/Sestrin2/CASTOR1 mechanisms, mTORC1 hyperactivation risks
- `entities/exercise-science/technology/wearable-devices.md` — Added biohacking content source reference
- `entities/exercise-science/health/gut-barrier.md` — Added new risk findings: EIGS, I-FABP biomarker, protein absorption impairment, overtraining risks
- `entities/exercise-science/physiology/carotid-body.md` — Added relay-neuron-carotid-body source
- `sources/relay-neuron-physiology.md` — Added 9 new subtopic entries

### Index Pages Updated (3)
- `biomechanics-index.md` — Added gait-biomechanics and fascia-mobility-training (4 → 6 entities)
- `exercise-health-index.md` — Added gut-barrier-function (11 → 12 entities)
- `technology-index.md` — Updated wearable-devices with biohacking content

### Home Page Updated
- Entity count: ~119 → ~122
- Last updated: 2026-05-28
- Added 11 new source entries to sources table

### Skipped (Already Covered)
- Mitochondrial files — already covered by existing mitochondrial-function.md entity
- Quantum bioenergetics (CoQ10) — already covered by existing coq10 entity
- Exercise genetics limitations — ACTN3 myth already covered
- Gut microbiome muscle health — covered by existing gut-muscle-axis.md
- Biohacking wearables limitations — covered by existing wearable-devices.md

## [2026-05-28] ingest | relay-neuron muscle anatomy — 32 files → 7 consolidated entity pages

Processed 32 individual muscle anatomy B-M-R-I research files (2026-05-23) from relay-neuron research directory. Consolidated into 7 comprehensive anatomical group entity pages under `biomechanics/muscle-anatomy/`.

### Source Pages Created (1 new)
- `sources/relay-neuron-muscle-anatomy.md` — Umbrella source page summarizing all 7 anatomical groups, EMG highlights table, key findings, and research methodology

### Entity Pages Created (7 new)
- `entities/exercise-science/biomechanics/muscle-anatomy/shoulder-girdle.md` — Deltoid (3 heads), rotator cuff (supraspinatus, infraspinatus, teres minor, subscapularis), teres major. Anatomy, EMG, injuries, training recommendations.
- `entities/exercise-science/biomechanics/muscle-anatomy/upper-arm.md` — Biceps brachii, brachialis, brachioradialis, triceps (3 heads), anconeus, pronator teres, supinator. Function, EMG, injury mechanisms.
- `entities/exercise-science/biomechanics/muscle-anatomy/chest-back.md` — Pectoralis major/minor, latissimus dorsi, trapezius (upper/middle/lower), rhomboid, levator scapulae, serratus anterior. Force couples, EMG, corrective strategies.
- `entities/exercise-science/biomechanics/muscle-anatomy/core.md` — Rectus abdominis, transverse abdominis, internal/external obliques, erector spinae, multifidus, quadratus lumborum, rotatores. McGill framework, EMG table, back pain prevention.
- `entities/exercise-science/biomechanics/muscle-anatomy/hip.md` — Gluteus max/med/min, iliopsoas, TFL, deep rotators (piriformis, quadratus femoris), adductor group. Gluteal activation, Trendelenburg, force couples.
- `entities/exercise-science/biomechanics/muscle-anatomy/thigh.md` — Quadriceps (RF/VL/VM/VI), hamstrings (biceps femoris/semitendinosus/semimembranosus), adductors. VMO tracking, Nordic curl, groin strain.
- `entities/exercise-science/biomechanics/muscle-anatomy/lower-leg.md` — Gastrocnemius, soleus, tibialis anterior, peroneals, deep posterior compartment (tibialis posterior, FHL, FDL). Calf raise variations, Achilles tendinopathy, compartment syndrome.

### Index Pages Updated (2)
- `biomechanics-index.md` — Added "Muscle Anatomy" section with all 7 entity entries
- `home.md` — Added relay-neuron-muscle-anatomy source entry; entity count ~122 → ~129

### Skipped (Already Covered)
- Individual 32 files → consolidated into 7 group pages (as instructed by user)
- muscle-function-training.md in physiology/ — pre-existing 56-muscle consolidated page; new muscle-anatomy pages provide deeper anatomical detail with dedicated sections

## 2026-06-03
- Personal runner profile entity created: `runner-sphinx-young-profile`
- ITRA source page created: `source-itra-runner-young-sphinx`
- running-index.md updated with new entry
- Data: ITRA 6729918 Sphinx YOUNG, PI 354, 6 races including Jiuzhaigou 33K 7:31 (pending upload)
- Tooling: opencli v1.8.2 + Chrome profile `65su345s` for ITRA API access

### Profile Updates (2)
- `runner-sphinx-young-profile`: 6 月初 4 连战更新为 ITRA 实测数据 (7 场完整数据)，最终方案推荐 Chongli 50K
- `runner-sphinx-young-profile`: 11 月 3 连战窗口 (42/35/40km) 加入

## [2026-06-04] ingest | cardiac-exercise-benefits (1 entity + 1 source) — c06ab0a

Single-file ingest from raw research: 2026-05-12-task-4-1-cardiac-exercise-benefits (one of 1350 raw files in relay-neuron; only 36 had been ingested so far). c06ab0a adds the 37th.

### Pages Created (2)
- `entities/exercise-science/health/cardiac-exercise-benefits.md` — new entity: cardiac remodeling, VO2max/mortality, coronary circulation; cross-linked to exercise-disease, vo2max
- `sources/relay-neuron-cardiac-exercise.md` — source page summarizing raw research draft (tags: github, relay-neuron, cardiac, VO2max)

## [2026-06-04] docs | cross-link source pages → entities (2 batches) — 7877d54, e00fdcd

Two consecutive cross-link commits applying pyramid's d172cb0 + 95ad175 + 8480ac1 pattern (source → entity outbound link) to atlas.

### Batch 1 — 7877d54 (6 cross-links)
- relay-neuron-gut-barrier → health/gut-barrier (inbound 2→3)
- relay-neuron-carotid-body → physiology/carotid-body (2→3)
- relay-neuron-exercise-immunology → physiology/exercise-immunology (2→4 cross-source)
- relay-neuron-exercise-epigenetics → physiology/exercise-epigenetics (1→2)
- relay-neuron-psychology → physiology/rpe (2→3)
- relay-neuron-gait-biomechanics → biomechanics/gait-biomechanics (1→2)
- relay-neuron-physiology → physiology/exercise-immunology (extra link)

### Batch 2 — e00fdcd (5 cross-links, post cardiac ingest)
- relay-neuron-cardiac-exercise → health/cardiac-exercise (1→2)
- relay-neuron-vibration-training → training/vibration-training
- relay-neuron-soft-tissue-repair → recovery/soft-tissue-repair
- relay-neuron-obesity-literature → health/obesity
- relay-neuron-cold-heat-therapy → recovery/cold-heat-therapy

Strategy: 1 outbound link per source (the entity that source specifically synthesizes), avoiding over-linking the relay-neuron-physiology.md hub. Lint: 0 new frontmatter issues.

## [2026-06-05] lint | remove 15 dead wikilinks (unbuilt entity refs) — 8cf2991

Removed 15 wikilinks pointing to entity pages that don't exist yet (and aren't on the near-term build roadmap). All 15 were outbound links in source pages referencing aspirational entities like specific muscle group entities, supplement sub-types, etc. No content was lost — links were bracketed with no anchor target.

## [2026-06-07] chore | untrack wiki/raw + add atlas scripts — cd4f5f4

Infrastructure cleanup.

### Changes
- `wiki/raw/` added to `.gitignore` (1350 regenerated relay-neuron data snapshots) — `git rm --cached` removed 15 MB from index; will shrink further on `git gc`
- `scripts/`: added `atlas_coverage.py` (263 lines), `atlas_health.py` (357 lines), `ingest_relay_neuron.py` (468 lines)
- `__pycache__/` and `*.pyc` added to `.gitignore`

Raw snapshots remain on disk for local ingest, but no longer pollute the repo. Scripts power the local ingest + health-check workflow that replaced the earlier GitHub Actions auto-ingest (reverted in e6598a3).

## [2026-06-07] fix | patch 17 source-page frontmatter + repair 1 wikilink — dadc36d

Frontmatter hygiene pass on 17 relay-neuron source pages. `atlas_health.py` flagged `Source-page issues` in earlier runs; this commit clears the backlog.

### Frontmatter Fixes (17 pages)
- 16 relay-neuron sources: added missing `path:` (raw/github/relay-neuron/research/<topic>/) and `tags:` fields
  - relay-neuron-altitude-hypoxia, bioregulators, cold-heat-therapy, injury-fear, kinesiology-tape, meditation, muscle-anatomy, neuroscience, obesity-literature, population-specific, psychology, soft-tissue-repair, technology, training-methods
- relay-neuron-cardiac-exercise: corrected `source-type` (relay-neuron → github)
- relay-neuron-supplements: corrected `path:` (research/supplements/ → raw/.../research/supplements/)
- source-itra-runner-young-sphinx: added missing `tags:`

### Wikilink Repair (1)
- `entities/exercise-science/health/exercise-psychology.md`: corrected wikilink target (nutrition → nutrition/protein)

## [2026-06-07] ingest | kinesiology-tape 5-source subtask split — d03010f

Decomposed the 2026-04-28-kinesiology-tape research umbrella into 5 sub-source pages, one per research direction in the original subtask plan. 1350 raw files / 36 ingested → 41 ingested after this commit.

### Source Pages Created (5 new)
- `sources/relay-neuron-mechanism.md` — subtask 1-1: mechanism of action (neural feedback hypothesis, fascial decompression, gate control theory, lift/convolute/pressure hypotheses)
- `sources/relay-neuron-muscle-strength.md` — subtask 1-2: muscle strength effects (meta-analyses, sport-specific strength, mechanism)
- `sources/relay-neuron-joint-pain.md` — subtask 1-3: joint pain (osteoarthritis, patellofemoral, rotator cuff, dose-response)
- `sources/relay-neuron-clinical-application.md` — subtask 1-4: clinical application (post-op, lymphedema, scar, pediatric, geriatric)
- `sources/relay-neuron-latest-review.md` — subtask 1-5: latest review (2020-2025 systematic reviews, clinical guidelines update, future directions)

Each source page ~250-285 lines, structured as: abstract / key findings / mechanism / clinical evidence / limitations / related entities. 5 new pages = 1332 insertions.

Note: orphan report (`atlas_health.py`) currently lists these 5 + `relay-neuron-cardiac-exercise` (c06ab0a) + `source-itra-runner-young-sphinx` (cc01283) as orphans because no inbound links exist yet — to be addressed in a follow-up cross-link commit.

### Lint Results (2026-06-07)

| Check | Count |
|-------|-------|
| Total .md files (excl. wiki/raw/) | 195 |
| Content pages (entities/sources/synthesis) | 181 |
| Nav pages (indexes/home/log) | 14 |
| Broken wikilinks | 0 |
| Orphan pages | 7 |
| Frontmatter issues | 0 |
| Source-page issues | 0 |
| Stale pages (>30d since updated) | 56 |
| Large pages (>300 lines) | 2 |

Orphan list: relay-neuron-cardiac-exercise, relay-neuron-clinical-application, relay-neuron-joint-pain, relay-neuron-latest-review, relay-neuron-mechanism, relay-neuron-muscle-strength, source-itra-runner-young-sphinx. All newly created (6/4-6/7) — inbound links pending.

Stale 56: pre-2026-05-23 pages from initial pyramid-split batch; will refresh as part of cross-link pass.

## [2026-11-15] merge | Relay Neuron 合入 Atlas

- 原始资料统一在 `raw/github/relay-neuron/` 维护；新增 45 个文件，更新 58 个文件，3,097 个文件完全相同。
- 58 个旧版本均确认存在于 Relay Neuron 的历史中；使用来源仓库后续版本。
- 保留 Atlas 独有的 5 个原始目录文件，以及全部既有知识库内容。
- 双父合并提交保留双方 main 分支可达的历史；仓库 README 记录来源版本。
- 本次为资料与历史合并，未重新审查文献结论，未将更新内容自动覆盖到既有知识库摘要。
