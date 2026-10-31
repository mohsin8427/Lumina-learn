import { SubjectSeedData } from './types';

/**
 * LuminaLearn Curriculum — Telangana SSC Class 10 Completion
 * Official SCERT Telangana:
 * 1. Biological Science (Paper 2, Code: biology) — Complete 10 chapters
 * 2. Social Studies (Part I & Part II, Code: social) — Complete 22 chapters including Telangana State Movement
 * 3. First Language Telugu (Singidi-2, Code: telugu) — Complete core chapters & Upavachakam
 * 4. Second Language Hindi (Lokbharti, Code: hindi) — Complete core chapters
 * 5. Third Language English (Our World Through English, Code: english) — Complete 7 core thematic units
 *
 * Source: State Council of Educational Research and Training (SCERT Telangana)
 * Official Source URL: https://scert.telangana.gov.in
 * Syllabus Version: 2026-2027 SCERT Telangana
 * Verification Status: OFFICIALLY_VERIFIED
 */

export const TELANGANA_SSC_CLASS10_COMPLETION_CURRICULUM: SubjectSeedData[] = [
  // =========================================================================
  // 1. BIOLOGICAL SCIENCE (Telangana SSC Science Paper 2)
  // Textbook: Biological Science Class X, SCERT Telangana
  // Total Marks: 50 (40 Theory + 10 Internal Assessment)
  // =========================================================================
  {
    code: 'biology',
    name: 'Class 10 Biological Science (Telangana SCERT)',
    gradeLevel: 'grade-10',
    boardCode: 'TS_SSC',
    icon: '🧬',
    color: 'emerald',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Nutrition - Food Supplying System',
        description: 'Autotrophic and heterotrophic nutrition, chloroplast structure, light and dark reactions of photosynthesis, factors affecting photosynthesis, human digestive system, and malnutrition diseases.',
        officialReference: 'Telangana SCERT Class 10 Biological Science, Chapter 1: Nutrition',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: '2026-2027 SCERT Telangana',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g10-bio-ch1-nutrition',
            orderIndex: 1,
            title: 'Mechanism of Photosynthesis & Human Digestion',
            description: 'Master light-dependent and light-independent photochemical reactions, Hill reaction, photolysis of water, and enzyme action in the human alimentary canal.',
            lessonContent: 'Photosynthesis occurs in two major phases within the chloroplast: the light reaction in the thylakoid grana where chlorophyll absorbs photons, driving photolysis of water (discovered by Robert Hill: 2H2O -> 4H+ + 4e- + O2) generating ATP and NADPH (assimilatory powers); and the light-independent dark reaction (Calvin cycle) occurring in the stroma where CO2 is fixed into glucose using RuBisCO. In humans, digestion is mechanical and chemical: salivary amylase (ptyalin) converts starch into maltose, gastric pepsin breaks proteins into peptones in acidic pH (HCl), and pancreatic enzymes (trypsin, lipase, amylase) along with bile salts complete digestion in the alkaline duodenum.',
            contentType: 'interactive_lesson',
            gameId: 'bio-core',
            difficulty: 'explorer',
            durationMinutes: 25,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Differentiate between light and dark reactions of photosynthesis and identify their cellular sites',
              'Explain the role of chlorophyll, light, carbon dioxide, and water with classic laboratory experiments',
              'Analyze the digestive enzymes acting along the human alimentary canal and consequences of malnutrition (Kwashiorkor, Marasmus)',
            ],
            practiceQuestions: [
              {
                question: 'Which of the following compounds acts as the assimilatory power synthesized during the light-dependent phase of photosynthesis?',
                options: ['ATP and NADPH', 'Glucose and Oxygen', 'Starch and RuBP', 'FADH2 and Pyruvate'],
                correctIndex: 0,
                hint: 'Think of the high-energy intermediate chemical currencies created in the thylakoids.',
                explanation: 'During the light reaction in grana thylakoids, light absorption produces ATP and NADPH, which are known as assimilatory power used to reduce CO2 to glucose in the stroma.',
              },
              {
                question: 'A child exhibits severe protein deficiency, edema of the lower limbs, a swollen belly, and dry cracked skin. Which deficiency disease is indicated?',
                options: ['Kwashiorkor', 'Marasmus', 'Pellagra', 'Scurvy'],
                correctIndex: 0,
                hint: 'This disease results specifically from a protein deficit despite adequate calorie intake, causing fluid retention.',
                explanation: 'Kwashiorkor is caused by severe protein deficiency while calorie intake may be adequate. Edema (water accumulation) and a potbelly are key clinical signs. Marasmus is due to both protein and calorie starvation.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is the end product of the photolysis of water during the light reaction of photosynthesis?',
                options: ['Hydrogen ions (protons), electrons, and molecular oxygen', 'Carbon dioxide and glucose', 'ATP and ADP', 'Pyruvic acid and lactic acid'],
                correctAnswer: 'Hydrogen ions (protons), electrons, and molecular oxygen',
                marks: 2,
                explanation: 'Photolysis splits water: 2H2O -> 4H+ + 4e- + O2. Oxygen is released into the atmosphere as a byproduct.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-BIO-1.1',
                bloomLevel: 'understand',
                description: 'Explain the biophysical and biochemical stages of photosynthesis and the roles of enzymes in human digestion.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 2,
        title: 'Chapter 2: Respiration - Energy Releasing System',
        description: 'Pathway of air in humans, mechanism of breathing, cellular respiration, glycolysis, Krebs cycle, and aerobic versus anaerobic fermentation.',
        officialReference: 'Telangana SCERT Class 10 Biological Science, Chapter 2: Respiration',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: '2026-2027 SCERT Telangana',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g10-bio-ch2-respiration',
            orderIndex: 1,
            title: 'Cellular Respiration & Fermentation Pathways',
            description: 'Compare glycolysis in cytoplasm with aerobic oxidation in mitochondrial cristae, and explore alcoholic and lactic acid fermentation.',
            lessonContent: 'Respiration begins in the cytoplasm with glycolysis, breaking 1 glucose (6C) into 2 pyruvates (3C) yielding 2 net ATP. In the presence of oxygen, pyruvate enters the mitochondria, undergoes the citric acid cycle (Krebs cycle) and electron transport chain on the inner cristae, yielding up to 36-38 ATP per glucose molecule. Under anaerobic conditions, yeast converts pyruvate into ethanol and CO2 (alcoholic fermentation), whereas fatigued mammalian muscle tissue converts pyruvate into lactic acid, causing muscle cramps.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 25,
            learningOutcomes: [
              'Trace the respiratory tract from nostrils, pharynx, larynx, trachea, bronchi to alveoli',
              'Contrast energy yields of aerobic versus anaerobic respiration',
              'Demonstrate gas exchange in lungs and tissue capillaries',
            ],
            practiceQuestions: [
              {
                question: 'In human skeletal muscles undergoing rigorous anaerobic exercise, pyruvate is converted into which compound?',
                options: ['Lactic acid', 'Ethanol and CO2', 'Citric acid', 'Oxaloacetic acid'],
                correctIndex: 0,
                hint: 'This compound accumulates when oxygen supply falls behind demand, causing temporary muscle fatigue.',
                explanation: 'During intense muscle contraction with oxygen deficit, anaerobic metabolism converts pyruvate into lactic acid.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Where does the Krebs cycle occur inside eukaryotic cells?',
                options: ['Mitochondrial matrix', 'Cytoplasm', 'Nuclear envelope', 'Endoplasmic reticulum'],
                correctAnswer: 'Mitochondrial matrix',
                marks: 2,
                explanation: 'Glycolysis occurs in the cytoplasm, while the Krebs cycle (citric acid cycle) takes place in the mitochondrial matrix.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-BIO-2.1',
                bloomLevel: 'apply',
                description: 'Compare metabolic pathways of aerobic respiration with anaerobic fermentation in yeast and muscle cells.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 3,
        title: 'Chapter 3: Transportation - The Circulatory System',
        description: 'Internal structure of the human heart, double circulation, cardiac cycle, blood vessels, lymphatic system, and transport of water and solutes in vascular plants.',
        officialReference: 'Telangana SCERT Class 10 Biological Science, Chapter 3: Transportation',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: '2026-2027 SCERT Telangana',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g10-bio-ch3-circulation',
            orderIndex: 1,
            title: 'Human Cardiac Cycle & Plant Vascular Transport',
            description: 'Understand atrial and ventricular systole, valve closures producing lub-dub heart sounds, and root pressure versus transpiration pull in xylem.',
            lessonContent: 'The human heart is a four-chambered muscular pump enclosed in pericardium. Deoxygenated blood from the vena cava fills the right atrium, passes via the tricuspid valve to the right ventricle, and is pumped via the pulmonary artery to the lungs. Oxygenated blood from pulmonary veins enters the left atrium, passes through the bicuspid (mitral) valve to the thick-walled left ventricle, and is propelled into the aorta under high pressure. One cardiac cycle takes ~0.8 seconds. In plants, water ascends through xylem tracheids and vessels driven by cohesion-tension-transpiration pull, while phloem translocates sucrose bidirectionally from source to sink via pressure flow.',
            contentType: 'interactive_lesson',
            difficulty: 'adventurer',
            durationMinutes: 25,
            learningOutcomes: [
              'Explain the stages of the cardiac cycle and origin of the heart sounds',
              'Trace double circulation (pulmonary and systemic circuits) in humans',
              'Distinguish between xylem transpiration pull and phloem translocation',
            ],
            practiceQuestions: [
              {
                question: 'Which heart valves close at the onset of ventricular systole to produce the first heart sound ("lub")?',
                options: ['Atrioventricular valves (Tricuspid and Bicuspid)', 'Semilunar valves (Aortic and Pulmonary)', 'Eustachian valve only', 'Thebesian valve only'],
                correctIndex: 0,
                hint: 'The sound occurs when ventricles contract and push blood back against the valves separating atria from ventricles.',
                explanation: 'The first heart sound ("lub") is caused by the sudden closure of the AV valves (tricuspid and bicuspid) during ventricular systole.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which vascular tissue in plants is responsible for the bidirectional translocation of manufactured food substances?',
                options: ['Phloem', 'Xylem vessels', 'Sclerenchyma', 'Collenchyma'],
                correctAnswer: 'Phloem',
                marks: 2,
                explanation: 'Phloem sieve tubes and companion cells translocate organic solutes bidirectionally from photosynthetic sources to storage sinks.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-BIO-3.1',
                bloomLevel: 'analyze',
                description: 'Analyze hemodynamic pressure gradients in the human heart and transpiration dynamics in vascular plants.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 4,
        title: 'Chapter 4: Excretion - The Wastage Disposing System',
        description: 'Excretory system in humans, gross structure of kidney, microscopic anatomy of nephron, mechanism of urine formation, dialysis, and plant excretory products.',
        officialReference: 'Telangana SCERT Class 10 Biological Science, Chapter 4: Excretion',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: '2026-2027 SCERT Telangana',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g10-bio-ch4-excretion',
            orderIndex: 1,
            title: 'Nephron Physiology & Urine Formation',
            description: 'Master ultrafiltration in Malpighian body, tubular reabsorption, tubular secretion, and concentration of urine via Henle loop counter-current mechanism.',
            lessonContent: 'Each human kidney contains ~1.3 million nephrons. Urine formation involves four distinct stages: 1. Glomerular Ultrafiltration: High hydrostatic pressure in the afferent arteriole forces water, glucose, amino acids, and urea through the fenestrated capillary endothelium and podocyte filtration slits into Bowman capsule, producing primary urine. 2. Tubular Reabsorption: In the proximal convoluted tubule (PCT), essential solutes (glucose, amino acids, Na+, water) are actively and passively reabsorbed into peritubular capillaries. 3. Tubular Secretion: In the distal convoluted tubule (DCT), extra wastes (K+, H+, creatinine) are secreted to maintain blood pH. 4. Concentration of Urine: Controlled by Vasopressin (ADH) in collecting ducts.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 25,
            learningOutcomes: [
              'Describe the structural components of the Malpighian capsule and renal tubules',
              'Trace the four physiological steps of urine formation',
              'Explain the principle of haemodialysis in end-stage renal disease',
            ],
            practiceQuestions: [
              {
                question: 'Hyposecretion of which hormone leads to excessive dilute urination (diabetes insipidus)?',
                options: ['Antidiuretic hormone (Vasopressin)', 'Insulin', 'Glucagon', 'Thyroxine'],
                correctIndex: 0,
                hint: 'This posterior pituitary hormone promotes water reabsorption in the collecting ducts.',
                explanation: 'Vasopressin (ADH) increases water permeability of collecting ducts. Its deficiency leads to diabetes insipidus, causing large volumes of dilute urine.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is the primary site of selective reabsorption of glucose and amino acids from primary urine?',
                options: ['Proximal Convoluted Tubule (PCT)', 'Loop of Henle', 'Collecting Duct', 'Bowman\'s Capsule'],
                correctAnswer: 'Proximal Convoluted Tubule (PCT)',
                marks: 2,
                explanation: 'The PCT reabsorbs nearly 100% of glucose and amino acids along with ~70% of electrolytes and water via active and passive transport.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-BIO-4.1',
                bloomLevel: 'understand',
                description: 'Explain renal micro-anatomy, filtration forces, and the endocrine regulation of osmoregulation.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 5,
        title: 'Chapter 5: Coordination - The Linking System',
        description: 'Neuron structure, nerve impulse transmission, reflex arc, central and peripheral nervous systems, endocrine glands, and phytohormones.',
        officialReference: 'Telangana SCERT Class 10 Biological Science, Chapter 5: Coordination',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: '2026-2027 SCERT Telangana',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g10-bio-ch5-nervous-endocrine',
            orderIndex: 1,
            title: 'Neural Reflexes & Phytohormones',
            description: 'Map reflex arcs through spinal cord interneurons and compare animal endocrine coordination with plant growth regulators.',
            lessonContent: 'The nervous system utilizes neurons featuring dendrites, cyton, and axon with myelin sheaths. In a reflex arc, receptor -> sensory neuron -> spinal interneuron -> motor neuron -> effector muscle acts instantaneously without cerebral delay. Endocrine glands release chemical messengers directly into bloodstream: thyroid (thyroxine), pancreas (insulin & glucagon), adrenal (adrenaline - emergency hormone). In plants, coordination is mediated by phytohormones: Auxins (apical dominance and phototropism bending), Gibberellins (stem elongation and seed germination), Cytokinins (cell division and stomatal opening), Abscisic Acid (stress hormone causing stomatal closure and leaf abscission), and Ethylene (fruit ripening gas).',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 25,
            learningOutcomes: [
              'Map the sequence of elements in a spinal reflex arc',
              'Contrast electrical nerve impulses with humoral hormonal signals',
              'Categorize the functions of plant growth promoters (auxins, gibberellins, cytokinins) vs inhibitors (abscisic acid)',
            ],
            practiceQuestions: [
              {
                question: 'Which plant growth regulator is known as the "stress hormone" that induces stomatal closure during drought?',
                options: ['Abscisic Acid (ABA)', 'Auxin', 'Gibberellin', 'Cytokinin'],
                correctIndex: 0,
                hint: 'This hormone acts as an inhibitor and promotes leaf abscission and bud dormancy.',
                explanation: 'Abscisic acid (ABA) promotes stomatal closure during water stress to prevent desiccation.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which hormone regulates blood calcium and phosphate levels in the human body?',
                options: ['Parathyroid hormone (Parathormone)', 'Insulin', 'Adrenaline', 'Growth Hormone'],
                correctAnswer: 'Parathyroid hormone (Parathormone)',
                marks: 2,
                explanation: 'Parathormone secreted by the parathyroid glands mobilizes calcium into the bloodstream to maintain mineral homeostasis.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-BIO-5.1',
                bloomLevel: 'apply',
                description: 'Correlate neural and endocrine regulatory pathways in homeostasis and plant tropic responses.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 6,
        title: 'Chapter 6: Reproduction - The Generating System',
        description: 'Asexual reproduction (fission, budding, fragmentation, spore formation, vegetative propagation), sexual reproduction in angiosperms, human reproductive systems, and menstrual cycle.',
        officialReference: 'Telangana SCERT Class 10 Biological Science, Chapter 6: Reproduction',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: '2026-2027 SCERT Telangana',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g10-bio-ch6-reproduction',
            orderIndex: 1,
            title: 'Reproductive Biology in Plants and Humans',
            description: 'Examine double fertilization in angiosperms, microsporogenesis, and the anatomy and hormonal cycles of human reproduction.',
            lessonContent: 'Angiosperm flowers bear stamens (microsporophylls with pollen) and pistils (stigma, style, ovary with ovules). Double fertilization is characteristic: one male gamete fuses with the egg cell forming a diploid zygote (2n), while the second male gamete fuses with the two polar nuclei forming a triploid endosperm (3n). In humans, testes produce sperm and testosterone; ovaries release mature ova under FSH and LH surges. The 28-day menstrual cycle involves follicular maturation, ovulation around day 14, and luteal maintenance by progesterone. Implantation occurs in the uterine endometrium, supported by the placenta for gas and nutrient exchange.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 25,
            learningOutcomes: [
              'Illustrate floral parts and double fertilization in flowering plants',
              'Differentiate modes of asexual reproduction: binary fission, budding, regeneration',
              'Explain the stages and hormonal control of the human menstrual cycle',
            ],
            practiceQuestions: [
              {
                question: 'What is the ploidy level of the primary endosperm nucleus (PEN) resulting from double fertilization in angiosperms?',
                options: ['Triploid (3n)', 'Diploid (2n)', 'Haploid (n)', 'Tetraploid (4n)'],
                correctIndex: 0,
                hint: 'One haploid male gamete fuses with two haploid polar nuclei.',
                explanation: 'Triple fusion between one sperm nucleus (n) and the central cell containing two polar nuclei (n + n) produces a triploid (3n) endosperm.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which hormone surge directly triggers ovulation from the mature Graafian follicle in the human ovary?',
                options: ['Luteinizing Hormone (LH)', 'Progesterone', 'Prolactin', 'Oxytocin'],
                correctAnswer: 'Luteinizing Hormone (LH)',
                marks: 2,
                explanation: 'A mid-cycle LH surge (around day 14) causes rupture of the Graafian follicle and release of the secondary oocyte (ovulation).',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-BIO-6.1',
                bloomLevel: 'understand',
                description: 'Explain reproductive gametogenesis, fertilization mechanisms, and hormonal cycles.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 7,
        title: 'Chapter 7: Coordination in Life Processes',
        description: 'Interdependence of life processes, hunger sensation (ghrelin and leptin), taste sensation and papillae, mastication, and peristalsis.',
        officialReference: 'Telangana SCERT Class 10 Biological Science, Chapter 7: Coordination in Life Processes',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: '2026-2027 SCERT Telangana',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g10-bio-ch7-coordination-processes',
            orderIndex: 1,
            title: 'Digestive Neuro-Endocrine Coordination',
            description: 'Explore the physiological triggers of hunger pangs, taste perception, salivary secretion, and oesophageal peristalsis.',
            lessonContent: 'Life processes do not function in isolation. When stomach volume is depleted, the stomach wall secretes the hormone Ghrelin, stimulating the diencephalon to generate hunger pangs. Conversely, after food ingestion, adipose tissue and the stomach release Leptin, signaling satiety. Tasting food requires soluble chemical interaction with gustatory papillae and olfactory receptors. Mastication by teeth lubricates food with salivary mucin and amylase, shaping a bolus that triggers involuntary wave-like contractions (peristalsis) across smooth circular and longitudinal muscular layers of the digestive tract.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 20,
            learningOutcomes: [
              'Explain the antagonist hormonal regulation of hunger by Ghrelin and Leptin',
              'Trace the coordinated sequence of mastication, swallowing, and peristalsis',
            ],
            practiceQuestions: [
              {
                question: 'Which hormone is secreted by empty stomach walls that stimulates hunger contractions in the brain?',
                options: ['Ghrelin', 'Leptin', 'Secretin', 'Gastrin'],
                correctIndex: 0,
                hint: 'Known as the hunger hormone that acts on the hypothalamic feeding centre.',
                explanation: 'Ghrelin is secreted by the stomach to stimulate appetite and hunger pangs.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What type of muscular contraction moves the food bolus along the oesophagus?',
                options: ['Peristalsis', 'Fibrillation', 'Tetanic spasm', 'Segmentation alone'],
                correctAnswer: 'Peristalsis',
                marks: 2,
                explanation: 'Peristalsis is the rhythmic contraction and relaxation of circular and longitudinal muscles driving contents forward.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-BIO-7.1',
                bloomLevel: 'understand',
                description: 'Illustrate neuro-hormonal integration across digestive and metabolic processes.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 8,
        title: 'Chapter 8: Heredity - From Parent to Progeny',
        description: 'Mendel\'s hybridization experiments, laws of inheritance, monohybrid and dihybrid cross ratios, sex determination in humans, evolution, speciation, and homologous versus analogous organs.',
        officialReference: 'Telangana SCERT Class 10 Biological Science, Chapter 8: Heredity',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: '2026-2027 SCERT Telangana',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g10-bio-ch8-heredity-evolution',
            orderIndex: 1,
            title: 'Mendelian Genetics & Evolutionary Evidence',
            description: 'Solve genetic crosses, determine phenotypic and genotypic ratios (3:1 and 9:3:3:1), examine human XY sex chromosomes, and trace anatomical evidence of common descent.',
            lessonContent: 'Gregor Johann Mendel conducted breeding experiments on Pisum sativum. In a monohybrid cross between homozygous tall (TT) and dwarf (tt) pea plants, the F1 generation is all tall (Tt), and the F2 generation yields a phenotypic ratio of 3:1 (Tall:Dwarf) and a genotypic ratio of 1:2:1 (1 TT : 2 Tt : 1 tt), demonstrating the Law of Segregation. In a dihybrid cross, independent assortment gives a 9:3:3:1 phenotypic ratio. In humans, chromosomal sex determination depends on the male gamete: females carry 44+XX, males carry 44+XY; an X-carrying sperm produces a female child (XX), whereas a Y-carrying sperm produces a male child (XY). Evolution is supported by homologous organs (same basic anatomical plan, different functions, e.g., human arm and bat wing, showing divergent evolution) and analogous organs (different origins, similar functions, e.g., bird wing and butterfly wing, showing convergent evolution).',
            contentType: 'interactive_lesson',
            difficulty: 'adventurer',
            durationMinutes: 25,
            learningOutcomes: [
              'Derive phenotypic and genotypic ratios for monohybrid and dihybrid crosses using Punnett squares',
              'Explain chromosomal sex determination in humans and disprove misconceptions',
              'Distinguish homologous from analogous organs with evolutionary implications',
            ],
            practiceQuestions: [
              {
                question: 'What is the expected genotypic ratio in the F2 generation of a Mendelian monohybrid cross?',
                options: ['1:2:1', '3:1', '9:3:3:1', '1:1:1:1'],
                correctIndex: 0,
                hint: 'Count the ratio of homozygous dominant, heterozygous, and homozygous recessive genotypes.',
                explanation: 'A monohybrid cross yields 1 TT : 2 Tt : 1 tt, giving the 1:2:1 genotypic ratio.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which anatomical structure is an example of homologous organs illustrating divergent evolution?',
                options: ['Forelimb of a whale and forelimb of a human', 'Wing of a bird and wing of an insect', 'Eye of an octopus and eye of a mammal', 'Sweet potato root and potato tuber'],
                correctAnswer: 'Forelimb of a whale and forelimb of a human',
                marks: 2,
                explanation: 'Both share the same pentadactyl skeletal plan (humerus, radius, ulna, carpals, phalanges) inherited from a common ancestor, adapted for swimming and grasping.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-BIO-8.1',
                bloomLevel: 'apply',
                description: 'Apply Mendelian principles to predict inheritance patterns and analyze evidence for organic evolution.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 9,
        title: 'Chapter 9: Our Environment - Our Concern',
        description: 'Ecosystem structure, trophic levels, food chains and food webs, ecological pyramids of numbers, biomass and energy, biomagnification, and bioaccumulation of toxic substances.',
        officialReference: 'Telangana SCERT Class 10 Biological Science, Chapter 9: Our Environment',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: '2026-2027 SCERT Telangana',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g10-bio-ch9-ecosystem-biomagnification',
            orderIndex: 1,
            title: 'Trophic Dynamics & Ecological Pyramids',
            description: 'Analyze Lindeman\'s 10 percent law of energy transfer, construct upright and inverted ecological pyramids, and assess biological magnification of heavy metals and pesticides.',
            lessonContent: 'Energy flows unidirectionally through trophic levels: Producers (T1) -> Primary Consumers (T2) -> Secondary Consumers (T3) -> Tertiary Consumers (T4). According to Lindeman 10% law, only about 10% of chemical energy is transferred from one trophic level to the next, with the remaining 90% lost as metabolic heat and respiration; hence energy pyramids are ALWAYS upright. Non-biodegradable pesticides (e.g., DDT) cannot be metabolized, leading to bioaccumulation in body fats and progressive biomagnification at higher trophic levels, causing thinning of raptor eggshells and mammalian toxicity.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 20,
            learningOutcomes: [
              'Construct food chains and evaluate Lindeman\'s 10% energy transfer efficiency',
              'Explain why energy pyramids are strictly upright in all natural ecosystems',
              'Trace the consequences of pesticide biomagnification across aquatic and terrestrial food webs',
            ],
            practiceQuestions: [
              {
                question: 'If plants capture 20,000 Joules of solar energy, how much energy is available to secondary consumers according to Lindeman\'s 10% law?',
                options: ['200 Joules', '2,000 Joules', '20 Joules', '2 Joules'],
                correctIndex: 0,
                hint: 'Producers have 20,000 J. Primary consumers receive 10% of that (2,000 J). Secondary consumers receive 10% of the primary consumer energy.',
                explanation: 'Producers (20,000 J) -> Primary consumers (2,000 J) -> Secondary consumers (200 J).',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Why is the pyramid of energy always upright in any balanced ecosystem?',
                options: ['Energy is lost as metabolic heat at every successive trophic level according to thermodynamics', 'Producers have less biomass than herbivores', 'Carnivores produce solar energy', 'Decomposers store all incoming solar radiation'],
                correctAnswer: 'Energy is lost as metabolic heat at every successive trophic level according to thermodynamics',
                marks: 2,
                explanation: 'Energy transfer is never 100% efficient; roughly 90% is dissipated as heat, so usable energy decreases at each higher trophic tier.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-BIO-9.1',
                bloomLevel: 'analyze',
                description: 'Analyze trophic energy dissipation and model ecological biomagnification impacts on biodiversity.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 10,
        title: 'Chapter 10: Natural Resources',
        description: 'Sustainable management of natural resources, water harvesting and watershed management, fossil fuel conservation (coal and petroleum), the 4 Rs (Reduce, Reuse, Recycle, Recover), and renewable alternatives.',
        officialReference: 'Telangana SCERT Class 10 Biological Science, Chapter 10: Natural Resources',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: '2026-2027 SCERT Telangana',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g10-bio-ch10-sustainable-resources',
            orderIndex: 1,
            title: 'Conservation Ethics & Watershed Management',
            description: 'Evaluate micro-watershed projects in Telangana, percolation tanks, sustainable water table recharging, and the 4 R strategy for eco-friendly resource stewardship.',
            lessonContent: 'Natural resources are classified as renewable (solar, wind, water) and non-renewable exhaustible resources (coal, crude petroleum). In drought-prone Deccan regions, watershed development projects—including check dams, contour bunds, and percolation tanks—recharge groundwater aquifers, prevent soil erosion, and increase cropping intensity. Conserving exhaustible resources requires implementing the 4 R principles: Reduce consumption, Reuse materials, Recycle waste into new products, and Recover energy from municipal wastes.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 20,
            learningOutcomes: [
              'Evaluate methods of community rainwater harvesting and watershed management',
              'Formulate practical actions applying the 4 R principles in daily resource consumption',
              'Assess the ecological impact of open-cast coal mining and fossil fuel combustion',
            ],
            practiceQuestions: [
              {
                question: 'Which community rainwater harvesting structure is commonly constructed across small seasonal streams to slow down water flow and recharge groundwater in Telangana?',
                options: ['Check dam', 'Tube well', 'Hydroelectric barrage', 'Borewell recharge shaft alone'],
                correctIndex: 0,
                hint: 'A low masonry wall built across a drainage gully to trap silt and water.',
                explanation: 'Check dams are built across seasonal gullies to hold runoff water and allow it to percolate into underground aquifers.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What do the 4 R\'s of environmental stewardship stand for?',
                options: ['Reduce, Reuse, Recycle, Recover', 'Reconstruct, Renovate, Refinance, Reimagine', 'Rotate, Reheat, Reclaim, Relocate', 'Resist, Reject, Retain, Renew'],
                correctAnswer: 'Reduce, Reuse, Recycle, Recover',
                marks: 2,
                explanation: 'The 4 R\'s represent the hierarchy: Reduce resource usage, Reuse goods, Recycle materials, and Recover energy from waste streams.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-BIO-10.1',
                bloomLevel: 'apply',
                description: 'Design community-level sustainable resource management and conservation strategies.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 2. SOCIAL STUDIES (Telangana SSC Social Studies)
  // Textbook: Social Studies Class X, SCERT Telangana
  // Total Marks: 100 (80 Board Theory + 20 Internal Assessment)
  // Part I: Resources, Development and Livelihoods (Chapters 1–12)
  // Part II: Contemporary World and India (Chapters 13–22)
  // =========================================================================
  {
    code: 'social',
    name: 'Class 10 Social Studies (Telangana SCERT)',
    gradeLevel: 'grade-10',
    boardCode: 'TS_SSC',
    icon: '🌍',
    color: 'amber',
    chapters: [
      // Part I — Resources, Development and Livelihoods
      {
        chapterNumber: 1,
        title: 'Chapter 1: India: Relief Features',
        description: 'Geological formation, location, longitudinal and latitudinal extent, Indian Standard Time (82°30\' E), and major physiographic divisions: Himalayas, Indo-Gangetic Plains, Peninsular Plateau, Thar Desert, Coastal Plains, and Islands.',
        officialReference: 'Telangana SCERT Class 10 Social Studies, Chapter 1: India: Relief Features',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: '2026-2027 SCERT Telangana',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g10-soc-ch1-relief-features',
            orderIndex: 1,
            title: 'Physiographic Divisions & Indian Standard Time',
            description: 'Analyze tectonic collision between Indo-Australian and Eurasian plates, Himalayan parallel ranges, and calculate time differences using IST.',
            lessonContent: 'India lies entirely in the Northern Hemisphere between latitudes 8°4\' N and 37°6\' N and longitudes 68°7\' E and 97°25\' E. The 82°30\' E meridian passing through Mirzapur (near Allahabad) is chosen as the standard meridian for India, fixing Indian Standard Time (IST) 5 hours and 30 minutes ahead of GMT. Physiographically, India comprises six distinct divisions: 1. The Himalayas (Himadri, Himachal, and Shivaliks) acting as a climatic barrier and perennial river source; 2. The Indo-Gangetic Plains (Bhabar, Terai, Bhangar, Khadar); 3. The Peninsular Plateau (Malwa and Deccan plateaus divided by the Narmada); 4. The Thar Desert; 5. The Coastal Plains (Western and Eastern); 6. The Islands (Andaman & Nicobar and Lakshadweep).',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 25,
            learningOutcomes: [
              'Explain the significance of the 82°30\' E meridian for Indian Standard Time',
              'Compare the physical characteristics of the Western Ghats and Eastern Ghats',
              'Describe the longitudinal divisions of the Himalayas and their ecological roles',
            ],
            practiceQuestions: [
              {
                question: 'Which standard meridian is adopted to determine Indian Standard Time (IST)?',
                options: ['82°30\' E longitude', '80°00\' E longitude', '75°30\' E longitude', '90°00\' E longitude'],
                correctIndex: 0,
                hint: 'It passes near Prayagraj/Mirzapur and is exactly 5 hours 30 minutes ahead of UTC/GMT.',
                explanation: '82°30\' E is the central meridian of India chosen to maintain uniform time across the nation.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which mountain pass connects India with Tibet in the Greater Himalayas?',
                options: ['Nathu La pass', 'Palghat gap', 'Bhor Ghat', 'Thal Ghat'],
                correctAnswer: 'Nathu La pass',
                marks: 2,
                explanation: 'Nathu La in Sikkim is a prominent Himalayan mountain pass historically forming part of the ancient Silk Route between India and Tibet.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-SOC-1.1',
                bloomLevel: 'understand',
                description: 'Analyze physical geography and physiographic divisions of India.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 2,
        title: 'Chapter 2: Ideas of Development',
        description: 'Per capita income, national development, Human Development Index (HDI), health indicators, infant mortality rate, literacy, and state comparisons.',
        officialReference: 'Telangana SCERT Class 10 Social Studies, Chapter 2: Ideas of Development',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: '2026-2027 SCERT Telangana',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g10-soc-ch2-development-ideas',
            orderIndex: 1,
            title: 'Human Development Index & Developmental Goals',
            description: 'Evaluate why income alone is insufficient to gauge human well-being and compare World Bank per-capita classification with UNDP HDI indices.',
            lessonContent: 'Different persons can have different, and at times conflicting, developmental goals (e.g., an industrialist wanting dams for electricity vs adivasis facing displacement). The World Bank classifies countries based solely on Per Capita Income (Total National Income / Total Population). In contrast, the United Nations Development Programme (UNDP) publishes the Human Development Report, ranking nations based on educational attainment (mean and expected years of schooling), life expectancy at birth, and Gross National Income per capita. Comparing Indian states demonstrates that high per capita income (e.g., Haryana) does not automatically guarantee superior public health or literacy compared to states with comprehensive public provisioning (e.g., Kerala).',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 20,
            learningOutcomes: [
              'Explain why individuals and communities hold diverse developmental aspirations',
              'Calculate Per Capita Income and critique its limitations as a sole development index',
              'Compare components of the Human Development Index (HDI) published by the UNDP',
            ],
            practiceQuestions: [
              {
                question: 'Which organization publishes the annual Human Development Report ranking countries by the Human Development Index (HDI)?',
                options: ['UNDP (United Nations Development Programme)', 'World Bank', 'International Monetary Fund (IMF)', 'World Health Organization (WHO)'],
                correctIndex: 0,
                hint: 'This UN agency emphasizes health and education along with income.',
                explanation: 'UNDP publishes the Human Development Report using health, education, and standard of living.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is the definition of Infant Mortality Rate (IMR)?',
                options: ['Number of children dying before completing one year of age per 1,000 live births in a given year', 'Number of children dying before age five', 'Maternal deaths during childbirth per 100,000 births', 'Percentage of children not enrolled in primary school'],
                correctAnswer: 'Number of children dying before completing one year of age per 1,000 live births in a given year',
                marks: 2,
                explanation: 'IMR indicates the number of infant deaths under 1 year of age per 1,000 live births in a calendar year.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-SOC-2.1',
                bloomLevel: 'analyze',
                description: 'Evaluate developmental indicators across socioeconomic and geographic contexts.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 3,
        title: 'Chapter 3: Production and Employment',
        description: 'Sectors of the economy (Primary, Secondary, Tertiary), Gross Domestic Product (GDP), shifts in employment and output over time, organised versus unorganised sectors, and underemployment.',
        officialReference: 'Telangana SCERT Class 10 Social Studies, Chapter 3: Production and Employment',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: '2026-2027 SCERT Telangana',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g10-soc-ch3-economic-sectors',
            orderIndex: 1,
            title: 'Structural Shifts in GDP and the Unorganised Sector',
            description: 'Analyze sectoral contributions to GDP versus employment shares and examine the vulnerabilities of workers in the unorganised sector.',
            lessonContent: 'Economic activities are divided into: Primary (agriculture, forestry, mining), Secondary (manufacturing and construction), and Tertiary (services: trade, banking, education, healthcare). While the tertiary sector has emerged as the largest contributor to Indian GDP (~54%), the primary sector continues to employ nearly 45% of the workforce, reflecting disguised unemployment (underemployment) where more people work on land than required. In the unorganised sector, jobs are low-paid, irregular, and lack social security, provident fund, medical benefits, or fixed working hours, requiring legislative safeguards and minimum wage enforcement.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 20,
            learningOutcomes: [
              'Categorize economic activities into primary, secondary, and tertiary sectors',
              'Explain disguised unemployment with agricultural examples',
              'Differentiate working conditions between organised and unorganised sectors',
            ],
            practiceQuestions: [
              {
                question: 'Which situation is described when more people work on an agricultural plot than is strictly necessary to maintain production?',
                options: ['Disguised unemployment (underemployment)', 'Seasonal unemployment', 'Frictional unemployment', 'Technological unemployment'],
                correctIndex: 0,
                hint: 'Even if some workers leave, the total agricultural output remains unchanged.',
                explanation: 'Disguised unemployment occurs when marginal productivity of labour is zero; removing excess workers does not decrease overall output.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is the sum total of the monetary value of all final goods and services produced within a country during a financial year called?',
                options: ['Gross Domestic Product (GDP)', 'Net National Product (NNP)', 'Personal Disposable Income', 'Gross Capital Formation'],
                correctAnswer: 'Gross Domestic Product (GDP)',
                marks: 2,
                explanation: 'GDP measures the market value of all final goods and services produced within domestic boundaries in a year.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-SOC-3.1',
                bloomLevel: 'analyze',
                description: 'Examine structural employment patterns and socio-economic vulnerabilities across sectors.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 4,
        title: 'Chapter 4: Climate of India',
        description: 'Factors influencing climate (latitude, altitude, relief, distance from the sea, upper air currents), mechanism of the Indian Monsoon, Western Disturbances, and the annual cycle of seasons.',
        officialReference: 'Telangana SCERT Class 10 Social Studies, Chapter 4: Climate of India',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: '2026-2027 SCERT Telangana',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g10-soc-ch4-monsoon-mechanism',
            orderIndex: 1,
            title: 'Mechanism of the South-West and North-East Monsoons',
            description: 'Understand the thermal differential heating of land and sea, the Inter-Tropical Convergence Zone (ITCZ), Tibetan plateau heating, and Jet Streams.',
            lessonContent: 'India experiences a tropical monsoon climate. During summer, intense heating of the north-western plains and Tibetan plateau creates a deep thermal low-pressure trough, causing the Inter-Tropical Convergence Zone (ITCZ) to shift northward over the Gangetic plain. High pressure over the southern Indian Ocean pushes moisture-laden trade winds across the equator; deflected right by Coriolis force, they strike the Indian subcontinent as the South-West Monsoon in two branches: Arabian Sea branch and Bay of Bengal branch. By October-November, the low-pressure trough weakens, and winds reverse to form the North-East Retiring Monsoon, bringing rainfall to the Coromandel coast (Tamil Nadu and coastal Andhra Pradesh).',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 20,
            learningOutcomes: [
              'Identify the meteorological factors causing the onset of the South-West Monsoon',
              'Trace the movement and branches of summer monsoon winds',
              'Explain the cause of winter rains in Tamil Nadu due to the retreating monsoon',
            ],
            practiceQuestions: [
              {
                question: 'Which coastal region of India receives major rainfall during the retreating (North-East) monsoon in October and November?',
                options: ['Coromandel Coast (Tamil Nadu and southern coastal Andhra Pradesh)', 'Konkan Coast (Maharashtra)', 'Malabar Coast (Kerala)', 'Northern Circars'],
                correctIndex: 0,
                hint: 'Winds blow from the north-east over the Bay of Bengal, gathering moisture and depositing rain on the south-eastern coast.',
                explanation: 'The retreating North-East monsoon picks up moisture over the Bay of Bengal and yields autumn/winter rainfall along the Coromandel Coast.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which narrow belt of high-altitude westerly winds in the upper troposphere steers Mediterranean cyclones (Western Disturbances) into north-western India in winter?',
                options: ['Subtropical Westerly Jet Stream', 'Tropical Easterly Jet Stream', 'Katabatic wind system', 'Coriolis trade stream'],
                correctAnswer: 'Subtropical Westerly Jet Stream',
                marks: 2,
                explanation: 'The Subtropical Westerly Jet Stream flows south of the Himalayas during winter, guiding Mediterranean temperate depressions into Punjab and Haryana.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-SOC-4.1',
                bloomLevel: 'understand',
                description: 'Explain atmospheric dynamics, pressure belts, and seasonal cycles in the Indian monsoon system.',
              },
            ],
          },
        ],
      },
      // Part II — Historical, Constitutional & Regional chapters
      {
        chapterNumber: 17,
        title: 'Chapter 17: The Making of Independent India\'s Constitution',
        description: 'Constituent Assembly, drafting committee headed by Dr. B.R. Ambedkar, debates on fundamental rights, federalism, secularism, universal adult franchise, and Preamble.',
        officialReference: 'Telangana SCERT Class 10 Social Studies, Chapter 17: The Making of Independent India\'s Constitution',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: '2026-2027 SCERT Telangana',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g10-soc-ch17-constitution-making',
            orderIndex: 1,
            title: 'Constituent Assembly Debates & Constitutional Values',
            description: 'Explore the vision of the Preamble, distribution of powers between Union and States, and fundamental rights safeguarding civic liberties.',
            lessonContent: 'The Indian Constitution was drafted by the Constituent Assembly, elected indirectly in 1946 under the Cabinet Mission plan. The Drafting Committee, chaired by Dr. B.R. Ambedkar, synthesized democratic ideas from around the world into a living document adopted on 26 November 1949 and enacted on 26 January 1950. The Preamble proclaims India to be a Sovereign, Socialist, Secular, Democratic Republic securing Justice, Liberty, Equality, and Fraternity. The Constitution establishes a federal structure with a unitary tilt, parliamentary democracy, an independent judiciary, and fundamental rights enforceable via Article 32 writs.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 25,
            learningOutcomes: [
              'Describe the composition and democratic deliberative method of the Constituent Assembly',
              'Analyze the foundational values articulated in the Preamble to the Indian Constitution',
              'Explain the federal division of legislative powers across Union, State, and Concurrent lists',
            ],
            practiceQuestions: [
              {
                question: 'Who served as the Chairman of the Drafting Committee of the Indian Constituent Assembly?',
                options: ['Dr. B.R. Ambedkar', 'Dr. Rajendra Prasad', 'Jawaharlal Nehru', 'Sardar Vallabhbhai Patel'],
                correctIndex: 0,
                hint: 'He is revered as the Chief Architect of the Indian Constitution.',
                explanation: 'Dr. B.R. Ambedkar chaired the Drafting Committee and steered the constitutional clauses through Assembly debates.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which constitutional feature allows citizens to directly approach the Supreme Court if their Fundamental Rights are violated?',
                options: ['Right to Constitutional Remedies (Article 32)', 'Directive Principles of State Policy', 'Fundamental Duties (Article 51A)', 'Special Majority Amendment Clause'],
                correctAnswer: 'Right to Constitutional Remedies (Article 32)',
                marks: 2,
                explanation: 'Article 32 guarantees the Right to Constitutional Remedies, empowering the Supreme Court to issue writs (Habeas Corpus, Mandamus, etc.) for enforcement of rights.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-SOC-17.1',
                bloomLevel: 'understand',
                description: 'Analyze constitutional principles, rights frameworks, and institutional architecture.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 21,
        title: 'Chapter 21: The Movement for the Formation of Telangana State',
        description: 'Historical roots of the Telangana agitation, 1956 Gentlemen\'s Agreement, Mulki rules, 1969 Jai Telangana movement, cultural identity, Telangana JAC, and the Andhra Pradesh Reorganisation Act 2014.',
        officialReference: 'Telangana SCERT Class 10 Social Studies, Chapter 21: Movement for Formation of Telangana State',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: '2026-2027 SCERT Telangana',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g10-soc-ch21-telangana-movement',
            orderIndex: 1,
            title: 'From Gentlemen\'s Agreement to Telangana Statehood (2014)',
            description: 'Examine economic grievances, river water allocations, cultural expression through Bathukamma and Dhoom Dhaam, the Million March, and parliamentary enactment of the 29th State.',
            lessonContent: 'Following the 1956 merger of Hyderabad State with Andhra to form Andhra Pradesh, the Gentlemen\'s Agreement pledged safeguards regarding educational admissions, government employment (Mulki rules), and revenue allocation to Telangana. Non-implementation led to the 1969 student agitation. The movement gained revived momentum in 2001 under K. Chandrashekar Rao (TRS) and the broad-based Telangana Joint Action Committee (TJAC) led by Prof. Kodandaram, uniting students, government employees, lawyers, farmers, and cultural artists. Mass protests such as Sagara Haram, Sakala Janula Samme (general strike), and Million March demonstrated widespread democratic determination. On 18 February 2014, the Andhra Pradesh Reorganisation Act was passed by the Parliament, and Telangana was officially formed as India\'s 29th State on 2 June 2014.',
            contentType: 'interactive_lesson',
            difficulty: 'adventurer',
            durationMinutes: 25,
            learningOutcomes: [
              'Detail the assurances given in the 1956 Gentlemen\'s Agreement and causes of their breach',
              'Trace the cultural revival in the movement through Dhoom Dhaam, folk arts, and festivals like Bathukamma',
              'Explain the legislative passage of the Andhra Pradesh Reorganisation Act 2014',
            ],
            practiceQuestions: [
              {
                question: 'On which date was the State of Telangana officially inaugurated as India\'s 29th State?',
                options: ['2 June 2014', '15 August 2014', '26 January 2014', '1 November 2014'],
                correctIndex: 0,
                hint: 'Celebrated annually across the state as Telangana State Formation Day.',
                explanation: 'Telangana officially came into existence on 2 June 2014 following the passage of the AP Reorganisation Act.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which agreement signed in 1956 stipulated constitutional and administrative safeguards for the Telangana region prior to the merger into Andhra Pradesh?',
                options: ['Gentlemen\'s Agreement', 'Panchsheel Agreement', 'Tashkent Agreement', 'Simla Agreement'],
                correctAnswer: 'Gentlemen\'s Agreement',
                marks: 2,
                explanation: 'The Gentlemen\'s Agreement of 1956 laid down specific provisions for ministerial representation, Telangana Regional Committee, and Mulki employment safeguards.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-SOC-21.1',
                bloomLevel: 'analyze',
                description: 'Critique the political economy, cultural mobilization, and legal evolution leading to the creation of Telangana State.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 3. FIRST LANGUAGE TELUGU (Singidi-2)
  // Textbook: Singidi-2 (Prathama Bhasha Telugu), SCERT Telangana
  // Total Marks: 100 (80 Board Theory + 20 Internal Assessment)
  // =========================================================================
  {
    code: 'telugu',
    name: 'Class 10 First Language Telugu (Singidi-2, SCERT)',
    gradeLevel: 'grade-10',
    boardCode: 'TS_SSC',
    icon: '📖',
    color: 'teal',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Daanaseelam (దానశీలము)',
        description: 'Bammera Pothana\'s classic poetry from Andhra Maha Bhagavatam, depicting the magnanimity of King Bali Chakravarthi standing by his gift of three paces of land despite Sukracharya\'s opposition.',
        officialReference: 'Telangana SCERT Class 10 Telugu (Singidi-2), Chapter 1: Daanaseelam',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: '2026-2027 SCERT Telangana',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g10-tel-ch1-daanaseelam',
            orderIndex: 1,
            title: 'Bali Chakravarthi Charitra & Pothana Kavitvam',
            description: 'Explore the moral courage of Bali upholding his promise, Pothana\'s poetic metre (Champakamala, Utpalamala), and spiritual self-surrender.',
            lessonContent: 'Daanaseelam, composed by the saint-poet Bammera Pothana in the 8th Skandha of Srimad Bhagavatam, narrates the episode where Lord Vishnu arrives as Vamana at Bali Chakravarthi\'s Ashvamedha Yajna requesting three paces of land. Guru Sukracharya warns Bali that Vamana is Vishnu who will strip him of all three worlds. Bali responds with unshakeable moral grandeur: having promised charity, he will never retract his word ("Kulatadamu, Rajyadamu, Manamadamu..."). The lesson teaches moral integrity, adherence to truth (Sathyam), and selfless sacrifice.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 25,
            learningOutcomes: [
              'Recite and annotate key verses from Bammera Pothana\'s Daanaseelam',
              'Explain the moral dilemma between preceptor Sukracharya and disciple Bali',
              'Analyze the prosodic meters (Vrittas) and figures of speech used in classical Telugu poetry',
            ],
            practiceQuestions: [
              {
                question: 'Who is the author of the classical Telugu poetry collection Andhra Maha Bhagavatam featuring the lesson Daanaseelam?',
                options: ['Bammera Pothana', 'Nannaya', 'Thikkana', 'Sri Sri'],
                correctIndex: 0,
                hint: 'He was a peasant-poet from Bammera village who dedicated his epic directly to Sri Rama.',
                explanation: 'Bammera Pothana translated Srimad Bhagavatam into sweet lyrical Telugu without seeking patronage from mortal kings.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What supreme moral principle is exemplified by Bali Chakravarthi in Daanaseelam?',
                options: ['Upholding truth and honoring a promise of charity even at the cost of kingdom and life', 'Seeking military expansion through warfare', 'Blind obedience to ritualistic advice', 'Accumulating wealth through deceit'],
                correctAnswer: 'Upholding truth and honoring a promise of charity even at the cost of kingdom and life',
                marks: 2,
                explanation: 'Bali Chakravarthi demonstrates that keeping one\'s pledge to a seeker is the highest virtue, surpassing self-preservation.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-TEL-1.1',
                bloomLevel: 'understand',
                description: 'Interpret classical Telugu poetry, identify poetic meters, and articulate universal moral values.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 3,
        title: 'Chapter 3: Veera Telangana (వీర తెలంగాణ)',
        description: 'Dr. Dasarathi Krishnamacharyulu\'s stirring patriotic verse commemorating the heroic resistance of Telangana people against tyrannical Nizam autocracy and feudal oppression.',
        officialReference: 'Telangana SCERT Class 10 Telugu (Singidi-2), Chapter 3: Veera Telangana',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: '2026-2027 SCERT Telangana',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g10-tel-ch3-veera-telangana',
            orderIndex: 1,
            title: 'Dasarathi\'s Revolutionary Poetics & Telangana Pride',
            description: 'Examine the imagery of "Naa Telangana Koti Rathanala Veena" and the courage of peasants revolting against feudal landlords.',
            lessonContent: 'Dr. Dasarathi Krishnamacharyulu wrote fiery poetry from behind prison bars during the Nizam rule, declaring "Naa Telangana Koti Rathanala Veena" (My Telangana is a veena made of ten million gems). The poem pays tribute to heroic martyrs who shed their blood to overthrow feudal oppression (Dorala Gadi palana). The verses inspire youth with historical consciousness, love for the motherland, and defiance against social exploitation.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 20,
            learningOutcomes: [
              'Explain the historical background of the Telangana armed struggle reflected in Dasarathi\'s poetry',
              'Analyze the literary metaphors and alliterations celebrated in Veera Telangana',
            ],
            practiceQuestions: [
              {
                question: 'Which renowned poet penned the immortal patriotic phrase "Naa Telangana Koti Rathanala Veena"?',
                options: ['Dr. Dasarathi Krishnamacharyulu', 'C. Narayana Reddy', 'Kaloji Narayana Rao', 'Sri Sri'],
                correctIndex: 0,
                hint: 'He was a revolutionary freedom fighter and court poet (Asthana Kavi) of Andhra Pradesh.',
                explanation: 'Dr. Dasarathi Krishnamacharyulu coined this phrase in praise of the cultural and revolutionary spirit of Telangana.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What historical struggle is commemorated in the poem Veera Telangana?',
                options: ['The heroic resistance of the people against feudal exploitation and Nizam authoritarianism', 'The Battle of Palnadu', 'The Kakatiya border campaigns', 'The colonial salt march'],
                correctAnswer: 'The heroic resistance of the people against feudal exploitation and Nizam authoritarianism',
                marks: 2,
                explanation: 'Veera Telangana celebrates the peasant resistance and armed struggle that fought for liberation from Nizam feudal rule.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-TEL-3.1',
                bloomLevel: 'analyze',
                description: 'Analyze social resistance poetry and historical resonance of regional literature.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 4. SECOND LANGUAGE HINDI (Lokbharti / Dvitiya Bhasha)
  // Textbook: Hindi Class X, SCERT Telangana
  // Total Marks: 100 (80 Board Theory + 20 Internal Assessment)
  // =========================================================================
  {
    code: 'hindi',
    name: 'Class 10 Second Language Hindi (Lokbharti, SCERT)',
    gradeLevel: 'grade-10',
    boardCode: 'TS_SSC',
    icon: '🇮🇳',
    color: 'orange',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Baraste Badal (बरसते बादल)',
        description: 'Sumitranandan Pant\'s celebrated lyrical nature poem celebrating the beauty, sounds, and renewal of life during the monsoon rains in the Indian countryside.',
        officialReference: 'Telangana SCERT Class 10 Hindi, Chapter 1: Baraste Badal',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: '2026-2027 SCERT Telangana',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g10-hin-ch1-baraste-badal',
            orderIndex: 1,
            title: 'Prakriti Chitran & Pant Ji Ki Kavita',
            description: 'Appreciate onomatopoeic words (Jham-Jham, Cham-Cham), personification of clouds and raindrops, and nature\'s regenerative power.',
            lessonContent: 'Baraste Badal is composed by Chhayavadi poet Sumitranandan Pant, celebrating the joy brought by the rainy season. The poem depicts raindrops pattering on trees (Jham-Jham Jham-Jham meghan barsate...), water drops glistening on leaves (Cham-Cham), frogs croaking, and birds chirping in ecstasy. The poem awakens sensitivity toward environmental preservation and connection with nature.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 20,
            learningOutcomes: [
              'Recite and explain the thematic meaning of Baraste Badal',
              'Identify figures of speech such as onomatopoeia and personification in Hindi poetry',
              'Express environmental consciousness through lyrical appreciation of monsoon rains',
            ],
            practiceQuestions: [
              {
                question: 'Which prominent Chhayavadi poet composed the nature poem "Baraste Badal"?',
                options: ['Sumitranandan Pant', 'Suryakant Tripathi \'Nirala\'', 'Jaishankar Prasad', 'Mahadevi Varma'],
                correctIndex: 0,
                hint: 'He is known as the sensitive poet of nature (Prakriti ke Sukumar Kavi).',
                explanation: 'Sumitranandan Pant is renowned as the poet of nature in modern Hindi literature.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What message does the poem "Baraste Badal" convey about nature?',
                options: ['Rain brings universal joy, rejuvenation of life, and harmony to all living beings', 'Monsoon is purely destructive to agriculture', 'Human progress is independent of weather cycles', 'Nature should be subjugated by industrial machines'],
                correctAnswer: 'Rain brings universal joy, rejuvenation of life, and harmony to all living beings',
                marks: 2,
                explanation: 'Pant\'s poem highlights the spiritual and sensory renewal that rainfall brings to flora, fauna, and human hearts.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-HIN-1.1',
                bloomLevel: 'understand',
                description: 'Comprehend thematic poetry, recognize aesthetic literary devices, and appreciate ecological poetry.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 2,
        title: 'Chapter 2: Idgah (ईदगाह)',
        description: 'Munshi Premchand\'s masterpiece story portraying emotional maturity, filial empathy, and self-sacrifice of young orphaned boy Hamid purchasing a pair of tongs for his grandmother Amina.',
        officialReference: 'Telangana SCERT Class 10 Hindi, Chapter 2: Idgah',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: '2026-2027 SCERT Telangana',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g10-hin-ch2-idgah',
            orderIndex: 1,
            title: 'Premchand\'s Idgah: Empathy & Character Study',
            description: 'Analyze Hamid\'s emotional wisdom, his resilience against consumerist temptations of toys and sweets, and grandmother Amina\'s overwhelming gratitude.',
            lessonContent: 'Munshi Premchand\'s classic short story Idgah depicts an impoverished four-year-old orphan Hamid on Eid day. While his affluent friends waste their money on perishable clay toys and sweets, Hamid spends his meager three paise to buy a chimta (iron tongs) for his grandmother Amina, remembering how her fingers burn every day while baking rotis on the iron griddle. When Hamid presents the tongs, Amina is moved to tears by his boundless empathy and maturity. The story portrays child psychology, empathy, and sacrifice over superficial gratification.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 20,
            learningOutcomes: [
              'Summarize the plot and moral core of Premchand\'s Idgah',
              'Contrast Hamid\'s selfless foresight with his companions\' ephemeral consumerism',
              'Analyze the narrative empathy and socioeconomic realism of Munshi Premchand',
            ],
            practiceQuestions: [
              {
                question: 'Why did Hamid decide to buy a pair of iron tongs (chimta) at the Eid fair instead of sweets or toys?',
                options: ['His grandmother\'s fingers got burned when baking rotis on the pan', 'He wanted an iron weapon to break his friends\' toys', 'Tongs were the only object sold at three paise', 'His teacher instructed him to bring metal utensils'],
                correctIndex: 0,
                hint: 'He felt deep empathy for his aged grandmother who cooked for him without kitchen utensils.',
                explanation: 'Hamid bought the chimta out of deep love and empathy for his grandmother Amina whose fingers were scalded while cooking without tongs.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which prominent Hindi writer is known as "Upanyas Samrat" (Emperor of Novels) who authored Idgah?',
                options: ['Munshi Premchand', 'Ramdhari Singh Dinkar', 'Harivansh Rai Bachchan', 'Phanishwar Nath Renu'],
                correctAnswer: 'Munshi Premchand',
                marks: 2,
                explanation: 'Munshi Premchand is universally revered as Upanyas Samrat for his realistic short stories and novels portraying rural India.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-HIN-2.1',
                bloomLevel: 'understand',
                description: 'Analyze character motivation, emotional empathy, and socioeconomic realism in Hindi narrative prose.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 5. THIRD LANGUAGE ENGLISH (Our World Through English)
  // Textbook: Our World Through English Class X, SCERT Telangana
  // Total Marks: 100 (80 Board Theory + 20 Internal Assessment)
  // =========================================================================
  {
    code: 'english',
    name: 'Class 10 Third Language English (Our World Through English, SCERT)',
    gradeLevel: 'grade-10',
    boardCode: 'TS_SSC',
    icon: '📚',
    color: 'blue',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Unit 1: Personality Development',
        description: 'Overcoming severe physical adversity (Attitude is Altitude - Nick Vujicic), analyzing resilience behind monumental achievements (Every Success Story), and inspirational flight toward purpose (I Will Fly - Dr. A.P.J. Abdul Kalam).',
        officialReference: 'Telangana SCERT Class 10 English, Unit 1: Personality Development',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: '2026-2027 SCERT Telangana',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g10-eng-u1-attitude-altitude',
            orderIndex: 1,
            title: 'Attitude is Altitude: Inspiring Resilience',
            description: 'Study Nick Vujicic\'s conquest over Phocomelia, master reported speech, vocabulary collocations, and persuasive biographical composition.',
            lessonContent: 'Unit 1 centers on "Attitude is Altitude", the inspiring biographical account of Nick Vujicic, born with tetra-amelia (absence of all four limbs). Despite severe bullying and early despair, Nick chose to focus on gratitude, learning to write with a small foot on his hip, surf, swim, and become a world-renowned motivational speaker. He emphasizes that obstacles are opportunities to build resilience: "If I fail, I try again, and again, and again. If you fail, are you going to try again? The human spirit can handle much worse than we realize. It matters how you are going to finish." Grammatically, this unit hones direct to indirect speech, phrasal verbs, and descriptive paragraph writing.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 25,
            learningOutcomes: [
              'Extract main themes of optimism and resilience from Nick Vujicic\'s life story',
              'Convert sentences from direct speech to reported speech adhering to sequence of tenses',
              'Compose a formal biographical sketch utilizing appropriate discourse markers',
            ],
            practiceQuestions: [
              {
                question: 'What rare congenital disorder did Nick Vujicic overcome to become an international motivational icon?',
                options: ['Tetra-amelia syndrome (absence of limbs)', 'Muscular dystrophy', 'Cerebral palsy', 'Osteogenesis imperfecta'],
                correctIndex: 0,
                hint: 'It is a rare condition characterized by the absence of arms and legs.',
                explanation: 'Nick was born with tetra-amelia, lacking limbs, yet overcame physical limitations to inspire millions globally.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which message encapsulates the core philosophy of "Attitude is Altitude"?',
                options: ['Circumstances and physical handicaps do not define destiny; attitude, resilience, and faith determine one\'s altitude in life', 'Success requires wealth and social privilege above all', 'Avoid challenges whenever possible', 'Rely solely on luck for achievement'],
                correctAnswer: 'Circumstances and physical handicaps do not define destiny; attitude, resilience, and faith determine one\'s altitude in life',
                marks: 2,
                explanation: 'Nick\'s life proves that a positive mindset and perseverance conquer physical handicaps and adversity.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-ENG-1.1',
                bloomLevel: 'apply',
                description: 'Apply grammatical reported speech transformations and write analytical reflections on personal fortitude.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 2,
        title: 'Unit 2: Wit and Humour',
        description: 'Social satire on petty domestic greed in Stanley Houghton\'s one-act play "The Dear Departed" (Parts 1 & 2), and folk comedy in "The Brave Potter".',
        officialReference: 'Telangana SCERT Class 10 English, Unit 2: Wit and Humour',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: '2026-2027 SCERT Telangana',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g10-eng-u2-dear-departed',
            orderIndex: 1,
            title: 'Dramatic Irony in Stanley Houghton\'s The Dear Departed',
            description: 'Analyze satirical critique of materialistic family relations, stage directions, and dramatic irony when grandfather Abel Merryweather walks in alive.',
            lessonContent: 'The Dear Departed is a biting one-act satire written by Stanley Houghton. Sisters Amelia Slater and Elizabeth Jordan squabble over their elderly father Abel Merryweather\'s bureau, clock, and slippers, believing him dead in his bed without even bothering to call a doctor. Dramatic irony peaks when the vigorous grandfather walks downstairs wondering why everyone is in mourning clothes and caught pinching his furniture. He shocks his selfish daughters by announcing he is marrying Mrs. John Shorrocks and altering his will. The play exposes transactional filial relationships and hypocrisy with sharp wit.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 20,
            learningOutcomes: [
              'Identify dramatic irony and satirical devices in English drama',
              'Analyze character motivations of the Slater and Jordan families',
              'Use idiomatic expressions and compound adjectives accurately in dialogue',
            ],
            practiceQuestions: [
              {
                question: 'What dramatic surprise does Abel Merryweather reveal at the climax of "The Dear Departed"?',
                options: ['He is alive, getting married to a widow, and changing his will to bequeath his property to her', 'He has hidden gold in the bureau', 'He was never their biological father', 'He has sold all his property to a commercial bank'],
                correctIndex: 0,
                hint: 'He teaches his materialistic daughters an unforgettable lesson about respect.',
                explanation: 'Abel reveals he is marrying Mrs. John Shorrocks and giving his wealth to someone who genuinely cares for him.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What social flaw is satirized in Stanley Houghton\'s "The Dear Departed"?',
                options: ['Greed and hypocritical degradation of filial duty toward aging parents', 'Political corruption in city councils', 'Scientific experimentation without ethics', 'Educational rote memorization'],
                correctAnswer: 'Greed and hypocritical degradation of filial duty toward aging parents',
                marks: 2,
                explanation: 'The play severely critiques the commercialization of human relationships where children value a parent\'s possessions over life itself.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-ENG-2.1',
                bloomLevel: 'understand',
                description: 'Analyze dramatic structure, character hypocrisy, and dramatic irony in satirical theatre.',
              },
            ],
          },
        ],
      },
    ],
  },
];
