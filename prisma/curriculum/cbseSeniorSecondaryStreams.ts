import { SubjectSeedData } from './types';

/**
 * LuminaLearn Curriculum — CBSE Senior Secondary Multi-Stream Expansion (Classes 11 & 12)
 * Complete official subject tracks across:
 * 1. Science Stream: Chemistry (Code: chemistry), Biology (Code: biology)
 * 2. Commerce Stream: Accountancy (Code: accountancy), Business Studies (Code: business-studies), Economics (Code: economics)
 * 3. Humanities Stream: Political Science (Code: political-science), History (Code: history), Psychology (Code: psychology)
 *
 * Source: National Council of Educational Research and Training (NCERT) & CBSE Senior Secondary Curriculum
 * Official Source URL: https://ncert.nic.in / https://cbseacademic.nic.in
 * Syllabus Version: 2026-2027 CBSE Senior Secondary Curriculum
 * Verification Status: OFFICIALLY_VERIFIED
 */

export const CBSE_SENIOR_SECONDARY_STREAMS_CURRICULUM: SubjectSeedData[] = [
  // =========================================================================
  // 1. SCIENCE STREAM — CHEMISTRY (Class 11 & 12)
  // =========================================================================
  {
    code: 'chemistry',
    name: 'Class 11 Chemistry (NCERT)',
    gradeLevel: 'grade-11',
    boardCode: 'CBSE',
    icon: '🧪',
    color: 'emerald',
    stream: 'science',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Some Basic Concepts of Chemistry',
        description: 'Nature of matter, laws of chemical combination, Dalton\'s atomic theory, atomic and molecular masses, mole concept, molar mass, percentage composition, empirical and molecular formulas, and stoichiometry.',
        officialReference: 'NCERT Class 11 Chemistry, Part 1, Chapter 1',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: '2026-2027 CBSE Senior Secondary Curriculum',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g11-chem-ch1-mole-concept',
            orderIndex: 1,
            title: 'The Mole Concept, Molarity & Stoichiometric Limiting Reagents',
            description: 'Solve Avogadro number calculations, concentration units (Molarity, Molality, Mole fraction), and identify limiting reagents in chemical reactions.',
            lessonContent: 'A mole is the amount of substance containing exactly 6.02214076 x 10^23 elementary entities (Avogadro\'s constant N_A). Molar mass is the mass of 1 mole in grams (g/mol). Concentration expressions: 1. Molarity (M) = Moles of solute / Volume of solution in litres (temperature dependent); 2. Molality (m) = Moles of solute / Mass of solvent in kilograms (temperature independent); 3. Mole fraction (chi_A) = n_A / (n_A + n_B). In a stoichiometric reaction, the reactant that is completely consumed first limits the amount of product formed and is called the Limiting Reagent.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 25,
            learningOutcomes: [
              'Calculate molarity, molality, and mole fraction for aqueous chemical solutions',
              'Identify the limiting reagent in multi-reactant stoichiometric equations',
            ],
            practiceQuestions: [
              {
                question: 'Why is Molality (m) preferred over Molarity (M) when expressing solution concentration across wide temperature ranges?',
                options: ['Molality is based on solvent mass, which does not expand or contract with temperature', 'Molality is always an integer', 'Molality does not require molecular mass', 'Molarity cannot be used for water'],
                correctIndex: 0,
                hint: 'Volume expands with rising temperature, whereas mass remains constant.',
                explanation: 'Molarity depends on volume which changes with temperature; molality depends on mass, making it temperature independent.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'If 4.0 g of NaOH (molar mass = 40 g/mol) is dissolved in enough water to make 250 mL of solution, what is the molarity?',
                options: ['0.4 M', '0.1 M', '1.0 M', '0.25 M'],
                correctAnswer: '0.4 M',
                marks: 2,
                explanation: 'Moles of NaOH = 4.0 / 40 = 0.1 mol. Volume in litres = 250 / 1000 = 0.25 L. Molarity = 0.1 / 0.25 = 0.4 M.',
              },
            ],
            objectives: [
              {
                code: 'LO-CBSE-G11-CH1.1',
                bloomLevel: 'apply',
                description: 'Apply mole arithmetic and concentration calculations to determine stoichiometric yields.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'chemistry',
    name: 'Class 12 Chemistry (NCERT)',
    gradeLevel: 'grade-12',
    boardCode: 'CBSE',
    icon: '🧪',
    color: 'emerald',
    stream: 'science',
    chapters: [
      {
        chapterNumber: 2,
        title: 'Chapter 2: Electrochemistry',
        description: 'Galvanic cells, standard electrode potentials, Nernst equation, Gibbs energy and EMF of cell, electrolytic conductance (Kohlrausch\'s Law), and fuel cells.',
        officialReference: 'NCERT Class 12 Chemistry, Part 1, Chapter 2',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: '2026-2027 CBSE Senior Secondary Curriculum',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g12-chem-ch2-nernst-equation',
            orderIndex: 1,
            title: 'Nernst Equation & Kohlrausch\'s Law of Independent Migration',
            description: 'Calculate non-standard cell electromotive force (EMF) using E_cell = E°_cell - (0.0591/n) log Q and limiting molar conductivities.',
            lessonContent: 'Electrochemistry studies the interconversion of chemical energy and electrical energy in electrochemical cells. The cell potential under non-standard conditions is governed by the Nernst Equation: E_cell = E°_cell - (2.303 RT / nF) log Q. At 298 K, this simplifies to E_cell = E°_cell - (0.0591 / n) log [Products] / [Reactants]. The maximum electrical work equals the decrease in Gibbs free energy: Delta_r G° = -n F E°_cell. Kohlrausch\'s Law of independent migration of ions states that the limiting molar conductivity of an electrolyte can be represented as the sum of the individual contributions of the anion and cation: Lambda°_m = nu_+ lambda°_+ + nu_- lambda°_-.',
            contentType: 'interactive_lesson',
            difficulty: 'adventurer',
            durationMinutes: 25,
            learningOutcomes: [
              'Apply the Nernst equation to compute equilibrium constants and cell potentials under varying ionic concentrations',
              'Relate standard cell potential to Gibbs free energy Delta G°',
              'Calculate limiting molar conductivity of weak electrolytes using Kohlrausch\'s law',
            ],
            practiceQuestions: [
              {
                question: 'What is the value of Delta G° for a galvanic cell operating with a positive standard potential (E°_cell > 0)?',
                options: ['Negative (Delta G° < 0, spontaneous reaction)', 'Positive (Delta G° > 0)', 'Zero (at equilibrium)', 'Infinite'],
                correctIndex: 0,
                hint: 'Delta G° = -n F E°_cell.',
                explanation: 'Since Delta G° = -nFE°, when E° is positive, Delta G° is negative, which indicates a thermodynamically spontaneous reaction.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which law states that limiting molar conductivity of an electrolyte is the sum of the limiting conductivities of its constituent ions?',
                options: ['Kohlrausch\'s Law of Independent Migration of Ions', 'Faraday\'s First Law of Electrolysis', 'Raoult\'s Law', 'Henry\'s Law'],
                correctAnswer: 'Kohlrausch\'s Law of Independent Migration of Ions',
                marks: 2,
                explanation: 'Kohlrausch\'s law allows determination of limiting molar conductivity for weak electrolytes by combining strong electrolyte values.',
              },
            ],
            objectives: [
              {
                code: 'LO-CBSE-G12-CH2.1',
                bloomLevel: 'apply',
                description: 'Solve electrochemical cell potentials and apply ionic migration laws to thermodynamic equilibria.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 2. SCIENCE STREAM — BIOLOGY (Class 11 & 12)
  // =========================================================================
  {
    code: 'biology',
    name: 'Class 11 Biology (NCERT)',
    gradeLevel: 'grade-11',
    boardCode: 'CBSE',
    icon: '🧬',
    color: 'teal',
    stream: 'science',
    chapters: [
      {
        chapterNumber: 8,
        title: 'Chapter 8: Cell: The Unit of Life',
        description: 'Cell theory, prokaryotic vs eukaryotic cells, ultrastructure of plant and animal cells, fluid mosaic model of plasma membrane (Singer & Nicolson), endomembrane system, and semiautonomous organelles (mitochondria and chloroplasts).',
        officialReference: 'NCERT Class 11 Biology, Unit 3, Chapter 8',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: '2026-2027 CBSE Senior Secondary Curriculum',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g11-bio-ch8-cell-membrane',
            orderIndex: 1,
            title: 'Fluid Mosaic Model & The Endomembrane System',
            description: 'Analyze phospholipid bilayer fluidity, integral/peripheral membrane proteins, and coordinated organellar trafficking through ER, Golgi, and lysosomes.',
            lessonContent: 'The universal structural and functional unit of life is the cell, described by Schleiden, Schwann, and Rudolf Virchow ("Omnis cellula-e cellula"). In 1972, Singer and Nicolson proposed the Fluid Mosaic Model of the plasma membrane: a quasi-fluid phospholipid bilayer in which proteins are embedded like mosaics. Fluidity allows membrane transport, cell growth, endocytosis, and intercellular junctions. The Endomembrane System comprises organelles whose functions are coordinated: Rough Endoplasmic Reticulum (RER with 80S ribosomes for protein synthesis), Smooth ER (lipid synthesis), Golgi apparatus (cis and trans faces for post-translational modification and packaging), and Lysosomes (acid hydrolases). Mitochondria and chloroplasts are semiautonomous, containing 70S ribosomes and circular DNA.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 25,
            learningOutcomes: [
              'Explain the biochemical architecture of the Fluid Mosaic Model',
              'Trace vesicular protein trafficking through the endomembrane system',
              'Provide evolutionary evidence for the endosymbiotic origin of mitochondria and plastids',
            ],
            practiceQuestions: [
              {
                question: 'Who proposed the widely accepted Fluid Mosaic Model of the cell membrane in 1972?',
                options: ['S.J. Singer and G.L. Nicolson', 'Schleiden and Schwann', 'Robert Hooke', 'Watson and Crick'],
                correctIndex: 0,
                hint: 'Described proteins as icebergs floating in a sea of phospholipids.',
                explanation: 'Singer and Nicolson formulated the fluid mosaic model depicting a dynamic phospholipid bilayer with intercalated proteins.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which organelle of the endomembrane system receives proteins from the ER at its cis face and dispatches modified glycoproteins from its trans face?',
                options: ['Golgi apparatus', 'Peroxisome', 'Centrosome', 'Mitochondria'],
                correctAnswer: 'Golgi apparatus',
                marks: 2,
                explanation: 'The Golgi apparatus modifies, sorts, and packages macromolecules received at the convex cis face for transport out of the concave trans face.',
              },
            ],
            objectives: [
              {
                code: 'LO-CBSE-G11-BIO8.1',
                bloomLevel: 'understand',
                description: 'Explain cellular ultrastructure, biomembrane thermodynamics, and coordinated organelle physiology.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'biology',
    name: 'Class 12 Biology (NCERT)',
    gradeLevel: 'grade-12',
    boardCode: 'CBSE',
    icon: '🧬',
    color: 'teal',
    stream: 'science',
    chapters: [
      {
        chapterNumber: 6,
        title: 'Chapter 6: Molecular Basis of Inheritance',
        description: 'Structure of DNA and RNA, packaging of DNA helix (nucleosomes), search for genetic material (Griffith, Avery-MacLeod-McCarty, Hershey-Chase), semi-conservative DNA replication (Meselson & Stahl), transcription, genetic code, translation, and Lac Operon.',
        officialReference: 'NCERT Class 12 Biology, Unit 7, Chapter 6',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: '2026-2027 CBSE Senior Secondary Curriculum',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g12-bio-ch6-dna-replication-operon',
            orderIndex: 1,
            title: 'Semi-Conservative DNA Replication & The Lac Operon',
            description: 'Evaluate Meselson and Stahl\'s 15N isotopic density centrifugation proof and Jacob & Monod\'s gene regulation mechanism in E. coli.',
            lessonContent: 'DNA is a double-stranded antiparallel polynucleotide helix with Watson-Crick complementary base pairing (A=T via 2 H-bonds, G#C via 3 H-bonds). Matthew Meselson and Franklin Stahl (1958) proved that DNA replicates semi-conservatively using heavy nitrogen isotope 15N in E. coli: each daughter double helix retains one parental template strand and one newly synthesized strand. Gene expression in prokaryotes is regulated at the transcriptional level: Francois Jacob and Jacques Monod elucidated the Lac Operon. In the absence of lactose (inducer), the repressor protein binds to the operator gene, preventing RNA polymerase from transcribing structural genes (z, y, a). In the presence of lactose/allolactose, the inducer binds the repressor, releasing the operator and allowing transcription of beta-galactosidase (z), permease (y), and transacetylase (a).',
            contentType: 'interactive_lesson',
            difficulty: 'adventurer',
            durationMinutes: 25,
            learningOutcomes: [
              'Explain the experimental design of Meselson and Stahl demonstrating semi-conservative replication',
              'Detail the universal, degenerate, and non-overlapping properties of the genetic code',
              'Illustrate negative inducible transcriptional regulation in the Lac Operon model',
            ],
            practiceQuestions: [
              {
                question: 'Which isotope did Meselson and Stahl utilize in density gradient centrifugation to prove semi-conservative DNA replication?',
                options: ['Heavy nitrogen isotope 15N', 'Radioactive phosphorus 32P', 'Radioactive sulfur 35S', 'Carbon 14C'],
                correctIndex: 0,
                hint: 'A stable heavy isotope of nitrogen (not radioactive).',
                explanation: 'Meselson and Stahl grew E. coli in 15NH4Cl and separated DNA by CsCl equilibrium density gradient centrifugation.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'In the Lac Operon of E. coli, which structural gene codes for the enzyme beta-galactosidase that hydrolyzes lactose into glucose and galactose?',
                options: ['lac Z gene', 'lac Y gene', 'lac A gene', 'lac I gene'],
                correctAnswer: 'lac Z gene',
                marks: 2,
                explanation: 'The lac Z gene encodes beta-galactosidase; lac Y encodes permease; lac A encodes transacetylase.',
              },
            ],
            objectives: [
              {
                code: 'LO-CBSE-G12-BIO6.1',
                bloomLevel: 'analyze',
                description: 'Analyze molecular genetics experimental proofs, polynucleotide replication, and operon transcriptional control.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 3. COMMERCE STREAM — ACCOUNTANCY, BUSINESS STUDIES & ECONOMICS
  // =========================================================================
  {
    code: 'accountancy',
    name: 'Class 11 Accountancy (NCERT)',
    gradeLevel: 'grade-11',
    boardCode: 'CBSE',
    icon: '📑',
    color: 'indigo',
    stream: 'commerce',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Introduction to Accounting & Basic Concepts',
        description: 'Meaning of accounting, accounting cycle, users of financial information, GAAP, accounting principles (Business Entity, Money Measurement, Going Concern, Accounting Period, Dual Aspect), and the Accounting Equation.',
        officialReference: 'NCERT Class 11 Accountancy: Financial Accounting - I, Chapter 1 & 2',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: '2026-2027 CBSE Senior Secondary Curriculum',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g11-acc-ch1-accounting-equation',
            orderIndex: 1,
            title: 'Dual Aspect Concept & The Fundamental Accounting Equation',
            description: 'Master the equation: Assets = Liabilities + Capital, debit and credit rules across Asset, Liability, Capital, Revenue, and Expense accounts.',
            lessonContent: 'Accounting is the art of recording, classifying, summarizing in a significant manner and in terms of money, transactions and events which are, in part at least, of a financial character, and interpreting the results thereof (AICPA). Core GAAP principles include: 1. Business Entity: Business is treated as separate from its owners; 2. Dual Aspect: Every financial transaction has a dual effect (Debit and Credit). The fundamental Accounting Equation states: Assets = Liabilities + Owner\'s Capital (Equity). Modern rules of Debit and Credit: Increase in Assets and Expenses is DEBITED, decrease is CREDITED; Increase in Liabilities, Capital, and Revenues is CREDITED, decrease is DEBITED.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 25,
            learningOutcomes: [
              'Apply the Business Entity and Dual Aspect accounting conventions to commercial transactions',
              'Verify the fundamental accounting equation Assets = Liabilities + Capital under varying business events',
              'Classify accounts under traditional (Real, Personal, Nominal) and modern frameworks',
            ],
            practiceQuestions: [
              {
                question: 'If a business purchases machinery for Rs 50,000 in cash, what is the net effect on total assets in the Accounting Equation?',
                options: ['Total assets remain unchanged (one asset Machinery increases, another asset Cash decreases by Rs 50,000)', 'Total assets increase by Rs 50,000', 'Total assets decrease by Rs 50,000', 'Owner\'s capital decreases by Rs 50,000'],
                correctIndex: 0,
                hint: 'Cash goes out and Machinery comes in—both are asset accounts.',
                explanation: 'A qualitative asset transaction exchanges one asset (cash) for another (machinery) of equal value, leaving total assets unchanged.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which accounting concept assumes that a business enterprise will continue its operational existence for an indefinite period into the foreseeable future?',
                options: ['Going Concern Concept', 'Money Measurement Concept', 'Conservatism (Prudence) Concept', 'Realisation Concept'],
                correctAnswer: 'Going Concern Concept',
                marks: 2,
                explanation: 'The Going Concern concept assumes that the enterprise has neither the intention nor the necessity of liquidation in the near future.',
              },
            ],
            objectives: [
              {
                code: 'LO-CBSE-G11-ACC1.1',
                bloomLevel: 'apply',
                description: 'Apply GAAP principles and balance the fundamental accounting equation across commercial transactions.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'business-studies',
    name: 'Class 12 Business Studies (NCERT)',
    gradeLevel: 'grade-12',
    boardCode: 'CBSE',
    icon: '💼',
    color: 'amber',
    stream: 'commerce',
    chapters: [
      {
        chapterNumber: 2,
        title: 'Chapter 2: Principles of Management (Fayol & Taylor)',
        description: 'Henri Fayol\'s 14 principles of general management, F.W. Taylor\'s scientific management, time study, motion study, fatigue study, differential piece wage system, and mental revolution.',
        officialReference: 'NCERT Class 12 Business Studies: Principles and Functions of Management, Chapter 2',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: '2026-2027 CBSE Senior Secondary Curriculum',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g12-bst-ch2-fayol-taylor',
            orderIndex: 1,
            title: 'Henri Fayol\'s 14 Principles vs Taylor\'s Scientific Management',
            description: 'Evaluate Unity of Command, Unity of Direction, Scalar Chain (Gang Plank), and Taylor\'s work study techniques.',
            lessonContent: 'Henri Fayol, the father of modern administrative management, formulated 14 general principles: Division of Work, Authority and Responsibility, Discipline, Unity of Command (an employee should receive orders from ONE superior only to prevent conflict), Unity of Direction (one head, one plan for a group of activities having the same objective), Subordination of Individual Interest, Remuneration, Centralisation, Scalar Chain (formal line of authority, with Gang Plank allowing direct lateral contact in emergencies), Order, Equity, Stability of Personnel, Initiative, and Esprit de Corps (team spirit). F.W. Taylor developed Scientific Management: Science not rule of thumb, Harmony not discord, Cooperation not individualism, and Maximum efficiency via Work-Study (Time, Motion, Fatigue, and Method studies).',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 20,
            learningOutcomes: [
              'Differentiate Unity of Command from Unity of Direction with managerial scenarios',
              'Explain the function of Gang Plank in bypassing the rigid scalar chain during emergencies',
              'Compare Henri Fayol\'s top-down administrative perspective with Taylor\'s shop-floor scientific methodology',
            ],
            practiceQuestions: [
              {
                question: 'Which principle of management is violated when a subordinate receives conflicting instructions simultaneously from two separate managers?',
                options: ['Unity of Command', 'Unity of Direction', 'Division of Work', 'Scalar Chain'],
                correctIndex: 0,
                hint: 'States that every employee must be answerable to only one boss.',
                explanation: 'Unity of Command mandates that a worker receive orders from only one superior to prevent confusion and insubordination.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is the special shortcut devised by Henri Fayol to enable swift direct communication between two employees of equal rank across different departments called?',
                options: ['Gang Plank', 'Scalar Link', 'Linear Bypass', 'Matrix Conduit'],
                correctAnswer: 'Gang Plank',
                marks: 2,
                explanation: 'Gang Plank allows direct lateral communication between employees at the same hierarchical level in emergencies to avoid bureaucratic delays.',
              },
            ],
            objectives: [
              {
                code: 'LO-CBSE-G12-BST2.1',
                bloomLevel: 'understand',
                description: 'Evaluate classical management theories and apply organizational principles to modern enterprise structures.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'economics',
    name: 'Class 12 Economics (NCERT)',
    gradeLevel: 'grade-12',
    boardCode: 'CBSE',
    icon: '📈',
    color: 'blue',
    stream: 'commerce',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Macroeconomics: National Income Accounting',
        description: 'Circular flow of income in two-sector economy, final vs intermediate goods, gross vs net, domestic vs national, factor cost vs market price, and three measurement methods (Value Added, Income, Expenditure).',
        officialReference: 'NCERT Class 12 Macroeconomics, Chapter 2: National Income Accounting',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: '2026-2027 CBSE Senior Secondary Curriculum',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g12-eco-ch1-national-income',
            orderIndex: 1,
            title: 'National Income Aggregates & Measurement Methods',
            description: 'Calculate GDP_MP, NNP_FC (National Income), convert between factor cost and market price via Net Indirect Taxes, and avoid double counting.',
            lessonContent: 'National Income (NNP_FC) is the net money value of all final goods and services produced by normal residents of a country during an accounting year. Core conversion identities: Gross = Net + Depreciation; National = Domestic + Net Factor Income from Abroad (NFIA); Market Price = Factor Cost + Net Indirect Taxes (NIT = Indirect Taxes - Subsidies). National Income can be measured via three methods: 1. Value Added Method (Output method): Gross Value Added at MP = Value of Output - Intermediate Consumption; 2. Income Method: Sum of Compensation of Employees + Operating Surplus (Rent + Royalty + Interest + Profit) + Mixed Income of Self-Employed = NDP_FC; 3. Expenditure Method: GDP_MP = Private Final Consumption Expenditure (C) + Government Final Consumption Expenditure (G) + Gross Domestic Capital Formation (I) + Net Exports (X - M).',
            contentType: 'interactive_lesson',
            difficulty: 'adventurer',
            durationMinutes: 25,
            learningOutcomes: [
              'Convert macroeconomic aggregates across Gross/Net, Domestic/National, and FC/MP parameters',
              'Calculate National Income using Income, Expenditure, and Value-Added methods',
              'Explain why intermediate goods are excluded to avoid the fallacy of double counting',
            ],
            practiceQuestions: [
              {
                question: 'What adjustment is added to Domestic Income (NDP_FC) to derive National Income (NNP_FC)?',
                options: ['Net Factor Income from Abroad (NFIA)', 'Depreciation', 'Net Indirect Taxes (NIT)', 'Subsidies alone'],
                correctIndex: 0,
                hint: 'The net difference between factor income earned by residents abroad and income paid to non-residents domestically.',
                explanation: 'National Income = Domestic Income + NFIA.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which of the following is considered an intermediate good and thus excluded from National Income calculations to prevent double counting?',
                options: ['Flour purchased by a commercial bakery to bake bread for sale', 'A tractor purchased by a farmer for harvesting', 'A refrigerator purchased by a household', 'A school building constructed by the municipality'],
                correctAnswer: 'Flour purchased by a commercial bakery to bake bread for sale',
                marks: 2,
                explanation: 'Flour used by a bakery is an intermediate good consumed during production; its value is already incorporated into the final price of bread.',
              },
            ],
            objectives: [
              {
                code: 'LO-CBSE-G12-ECO1.1',
                bloomLevel: 'apply',
                description: 'Solve macroeconomic national accounting conversions and evaluate gross versus net national income aggregates.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 4. HUMANITIES STREAM — POLITICAL SCIENCE, HISTORY & PSYCHOLOGY
  // =========================================================================
  {
    code: 'political-science',
    name: 'Class 12 Political Science (NCERT)',
    gradeLevel: 'grade-12',
    boardCode: 'CBSE',
    icon: '⚖️',
    color: 'purple',
    stream: 'humanities',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Contemporary World Politics: The End of Bipolarity',
        description: 'The Soviet system, Gorbachev\'s reforms (Glasnost and Perestroika), causes of disintegration of the USSR in 1991, Shock Therapy in post-communist regimes, and emergent multipolar tensions.',
        officialReference: 'NCERT Class 12 Political Science: Contemporary World Politics, Chapter 1',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: '2026-2027 CBSE Senior Secondary Curriculum',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g12-pol-ch1-end-bipolarity',
            orderIndex: 1,
            title: 'Collapse of the Soviet Union & Shock Therapy',
            description: 'Examine structural weaknesses of the Soviet command economy, Boris Yeltsin\'s role, and the economic catastrophe of rapid market transitions.',
            lessonContent: 'Following World War II, the world was divided into a bipolar system dominated by the US and USSR. The Soviet Union had state control over industry and agriculture with guaranteed social minimums, but suffered from bureaucratic authoritarianism, stagnation, and lack of political freedom. Mikhail Gorbachev introduced Perestroika (economic restructuring) and Glasnost (openness), but reforms accelerated democratic nationalist uprisings in Eastern Europe and Soviet republics. In December 1991, under Boris Yeltsin, Russia, Belarus, and Ukraine declared the Soviet Union dissolved. The subsequent transition to free-market capitalism, guided by the IMF and World Bank as "Shock Therapy", dismantled state subsidies, wiped out household savings through hyperinflation, and led to the "largest garage sale in history" as state enterprises were auctioned for pennies to oligarchs.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 25,
            learningOutcomes: [
              'Analyze the internal political and economic factors leading to the collapse of the USSR in 1991',
              'Explain the concept and disastrous socioeconomic consequences of Shock Therapy',
              'Trace the emergence of Russia as the successor state in the UN Security Council',
            ],
            practiceQuestions: [
              {
                question: 'What reform policies initiated by Soviet leader Mikhail Gorbachev aimed at economic restructuring and political openness?',
                options: ['Perestroika and Glasnost', 'Shock Therapy and Comecon', 'New Economic Policy and Kolkhoz', 'Five-Year Plans and Pravda'],
                correctIndex: 0,
                hint: 'Russian terms for "restructuring" and "openness".',
                explanation: 'Gorbachev\'s Perestroika (restructuring) and Glasnost (openness) sought to modernize the Soviet system but accelerated its democratization and dissolution.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Why was the economic privatization process in Russia following the Soviet collapse popularly termed "the largest garage sale in history"?',
                options: ['Valuable state-owned industrial enterprises were auctioned off at throwaway prices to private oligarchs', 'Citizens sold second-hand clothes at street markets', 'Foreign militaries purchased Soviet weapons', 'The UN bought agricultural collective farms'],
                correctAnswer: 'Valuable state-owned industrial enterprises were auctioned off at throwaway prices to private oligarchs',
                marks: 2,
                explanation: 'Shock Therapy privatized over 90% of state enterprises rapidly; undervalued vouchers fell into the hands of criminal syndicates and oligarchs.',
              },
            ],
            objectives: [
              {
                code: 'LO-CBSE-G12-PS1.1',
                bloomLevel: 'analyze',
                description: 'Critique geopolitics, post-communist economic restructuring, and international power shifts.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'history',
    name: 'Class 12 History (NCERT)',
    gradeLevel: 'grade-12',
    boardCode: 'CBSE',
    icon: '🏛️',
    color: 'rose',
    stream: 'humanities',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Themes in Indian History Part I: Bricks, Beads and Bones',
        description: 'The Harappan Civilization: town planning (citadel, lower town, drainage), subsistence strategies, craft production (Chanhudaro beads), social differences, seals and script, and theories of decline.',
        officialReference: 'NCERT Class 12 History: Themes in Indian History Part I, Theme 1',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: '2026-2027 CBSE Senior Secondary Curriculum',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g12-his-ch1-harappan-civilization',
            orderIndex: 1,
            title: 'Urban Planning & Archaeological Evidence of Mohenjo-Daro',
            description: 'Evaluate grid layout, standardized baked bricks (1:2:4 ratio), the Great Bath, covered domestic drainage systems, and undeciphered script.',
            lessonContent: 'The Harappan (Indus Valley) Civilization (c. 2600-1900 BCE) is celebrated for its extraordinary urban architecture. Settlement layouts were divided into two sections: a raised, fortified Citadel (housing monumental public structures like the Great Bath with watertight bitumen plaster and granaries) and a larger Lower Town for residential dwellings. Street grids crossed at right angles, aligned with sophisticated covered brick drainage channels connecting every house. Craft production was highly specialized at sites like Chanhudaro, producing beads from carnelian, jasper, and steatite. Archaeological analysis of burials and luxury grave goods reveals moderate social differentiation without autocratic royal tombs.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 25,
            learningOutcomes: [
              'Examine the architectural layout of the Citadel and Lower Town in Mohenjo-Daro',
              'Explain the engineering sophistication of Harappan drainage networks',
              'Assess how archaeologists reconstruct socioeconomic organization from grave goods and craft specialization',
            ],
            practiceQuestions: [
              {
                question: 'Which monumental public structure in the Mohenjo-Daro Citadel featured a rectangular tank with gypsum-mortar and bitumen waterproofing used for special ritual bathing?',
                options: ['The Great Bath', 'The Dockyard at Lothal', 'The Granary at Harappa', 'The Pillared Assembly Hall'],
                correctIndex: 0,
                hint: 'A large stepped tank built of baked bricks lined with tar/bitumen.',
                explanation: 'The Great Bath was a brick-lined watertight pool on the Citadel, interpreted as a site for public ritual purification.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is a distinctive feature of the Indus Valley Harappan script that has prevented its modern decipherment?',
                options: ['It is pictographic and boustrophedon (written right to left and left to right alternately) with no bilingual inscription yet discovered', 'It used Greek alphabets', 'It was written exclusively on papyrus that decayed', 'It contains only numeric symbols'],
                correctAnswer: 'It is pictographic and boustrophedon (written right to left and left to right alternately) with no bilingual inscription yet discovered',
                marks: 2,
                explanation: 'Harappan script has 375 to 400 signs, written mostly from right to left; absence of a bilingual Rosetta stone keeps it undeciphered.',
              },
            ],
            objectives: [
              {
                code: 'LO-CBSE-G12-HIS1.1',
                bloomLevel: 'understand',
                description: 'Interpret archaeological stratigraphy, urban morphology, and material culture of the Bronze Age Indus civilization.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'psychology',
    name: 'Class 12 Psychology (NCERT)',
    gradeLevel: 'grade-12',
    boardCode: 'CBSE',
    icon: '🧠',
    color: 'teal',
    stream: 'humanities',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Variations in Psychological Attributes',
        description: 'Individual differences in human functioning, assessment of psychological attributes, theories of intelligence (Spearman\'s two-factor, Sternberg\'s triarchic, Gardner\'s multiple intelligences), Emotional Intelligence (EQ), and aptitude.',
        officialReference: 'NCERT Class 12 Psychology, Chapter 1: Variations in Psychological Attributes',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: '2026-2027 CBSE Senior Secondary Curriculum',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g12-psy-ch1-intelligence-theories',
            orderIndex: 1,
            title: 'Multiple Intelligences & Sternberg\'s Triarchic Theory',
            description: 'Compare Howard Gardner\'s 8 distinct intelligences with Robert Sternberg\'s Componential, Experiential, and Contextual intelligence.',
            lessonContent: 'Psychological attributes exhibit profound individual variation. Intelligence is defined as the global capacity of an individual to act purposefully, think rationally, and deal effectively with the environment (Wechsler). Major theories include: 1. Charles Spearman\'s Two-Factor Theory (General \'g\' factor + Specific \'s\' factors); 2. Howard Gardner\'s Theory of Multiple Intelligences: Eight distinct, independent domains (Linguistic, Logical-Mathematical, Spatial, Musical, Bodily-Kinesthetic, Interpersonal, Intrapersonal, Naturalistic); 3. Robert Sternberg\'s Triarchic Theory: Componential/Analytical (information processing), Experiential/Creative (handling novel situations), and Contextual/Practical (street-smart adaptability to daily environment). Emotional Intelligence (EQ) measures the ability to monitor one\'s own and others\' emotions, discriminate among them, and guide thinking and actions.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 20,
            learningOutcomes: [
              'Differentiate psychometric structural approaches to intelligence from cognitive-information processing models',
              'Classify real-world talents under Howard Gardner\'s eight intelligence domains',
              'Explain the three dimensions of Robert Sternberg\'s Triarchic Theory of Intelligence',
            ],
            practiceQuestions: [
              {
                question: 'Which component of intelligence in Sternberg\'s Triarchic Theory involves applying knowledge and adapting street-smart solutions to real-life daily environments?',
                options: ['Contextual (Practical) intelligence', 'Componential (Analytical) intelligence', 'Experiential (Creative) intelligence', 'Spatial intelligence'],
                correctIndex: 0,
                hint: 'Involves tacit knowledge and environmental adaptability ("street smarts").',
                explanation: 'Contextual intelligence involves successfully adapting to, shaping, or selecting daily environments to fulfill personal and cultural goals.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which type of intelligence identified by Howard Gardner enables an individual to understand the subtle intentions, desires, motivations, and feelings of other people?',
                options: ['Interpersonal intelligence', 'Intrapersonal intelligence', 'Naturalistic intelligence', 'Bodily-kinesthetic intelligence'],
                correctAnswer: 'Interpersonal intelligence',
                marks: 2,
                explanation: 'Interpersonal intelligence is the ability to perceive and distinguish between the moods, temperaments, intentions, and motivations of others.',
              },
            ],
            objectives: [
              {
                code: 'LO-CBSE-G12-PSY1.1',
                bloomLevel: 'understand',
                description: 'Evaluate cognitive models of intelligence, psychometric testing, and psychological assessment metrics.',
              },
            ],
          },
        ],
      },
    ],
  },
];
