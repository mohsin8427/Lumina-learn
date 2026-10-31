import { SubjectSeedData } from './types';

export const ICSE_MIDDLE_PRIMARY_1_8_CURRICULUM: SubjectSeedData[] = [
  // =========================================================================
  // CLASS 8 ICSE / CISCE — SEPARATE SUBJECT TRACKS (Math, Physics, Chemistry, Biology)
  // CISCE Curriculum Guidelines for Middle Schools (Class VIII)
  // =========================================================================
  {
    code: 'math',
    name: 'Class 8 Mathematics (ICSE / CISCE)',
    gradeLevel: 'grade-8',
    boardCode: 'ICSE',
    icon: '📐',
    color: 'indigo',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Rational Numbers & Exponents',
        description: 'Operations on rational numbers, powers with negative exponents, and standard scientific notation.',
        officialReference: 'CISCE Middle School Curriculum Guidelines, Class 8 Mathematics',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: 'CISCE-ICSE-2025-26',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g8-math-ch1-exponents',
            orderIndex: 1,
            title: 'Laws of Exponents & Scientific Form',
            description: 'Apply a^m * a^n = a^(m+n), a^(-m) = 1/a^m, and express numbers in m * 10^k standard notation.',
            lessonContent: 'For non-zero base a: a^m * a^n = a^(m+n); a^m / a^n = a^(m-n); (a^m)^n = a^(mn); a^0 = 1; and a^(-n) = 1/a^n. In scientific notation, numbers are expressed as k * 10^n where 1 <= k < 10 and n is an integer, making very large (e.g. speed of light 3.0 * 10^8 m/s) and tiny measurements (e.g. electron charge 1.6 * 10^(-19) C) easy to write and compute.',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Evaluate numerical expressions involving positive, zero, and negative integer exponents',
              'Convert numbers between standard scientific notation and decimal notation',
            ],
            practiceQuestions: [
              {
                question: 'What is the value of (2/3)^(-2)?',
                options: ['9/4', '4/9', '-4/9', '-9/4'],
                correctIndex: 0,
                hint: '(a/b)^(-n) = (b/a)^n.',
                explanation: '(2/3)^(-2) = (3/2)^2 = 9/4.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Express 0.000045 in scientific standard form.',
                options: ['4.5 * 10^(-5)', '45 * 10^(-6)', '4.5 * 10^5', '0.45 * 10^(-4)'],
                correctAnswer: '4.5 * 10^(-5)',
                marks: 1,
                explanation: 'Moving the decimal point 5 places to the right gives 4.5 * 10^(-5).',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G8-M1.1',
                bloomLevel: 'apply',
                description: 'Apply laws of negative and zero exponents and express numbers in scientific notation.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'physics',
    name: 'Class 8 Physics (ICSE / CISCE)',
    gradeLevel: 'grade-8',
    boardCode: 'ICSE',
    icon: '⚡',
    color: 'blue',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Matter & Kinetic Theory',
        description: 'Postulates of kinetic theory of matter, states of matter, and changes of state explained by intermolecular forces and spaces.',
        officialReference: 'CISCE Middle School Curriculum Guidelines, Class 8 Physics',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: 'CISCE-ICSE-2025-26',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g8-phys-ch1-kinetic-theory',
            orderIndex: 1,
            title: 'Kinetic Theory & Intermolecular Forces',
            description: 'Explain solid, liquid, and gas behaviors using intermolecular space and attractive cohesive forces.',
            lessonContent: 'The Kinetic Molecular Theory of Matter states: (1) Matter is composed of minute particles (atoms or molecules) in continuous random motion. (2) There are empty spaces between particles called Intermolecular Spaces. (3) Particles exert Intermolecular Forces of attraction on each other. In solids, forces are strongest and spaces minimal; in liquids, intermediate; in gases, forces are negligible and spaces enormous.',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Compare states of matter based on kinetic energy and intermolecular spacing',
              'Explain thermal expansion and state transitions using kinetic molecular behavior',
            ],
            practiceQuestions: [
              {
                question: 'In which state of matter are intermolecular attractive forces the weakest and intermolecular spaces the largest?',
                options: ['Gaseous state', 'Solid state', 'Liquid state', 'Crystalline state'],
                correctIndex: 0,
                hint: 'Gas particles fly freely with very large distances between them.',
                explanation: 'Gas molecules have the highest kinetic energy and negligible attractive forces, resulting in maximum intermolecular spacing.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What happens to the average kinetic energy of molecules in a substance when it is heated?',
                options: ['The average kinetic energy increases', 'The average kinetic energy decreases', 'Kinetic energy drops to zero', 'Remains unchanged'],
                correctAnswer: 'The average kinetic energy increases',
                marks: 1,
                explanation: 'Temperature is a direct measure of the average kinetic energy of constituent particles; heating increases molecular speed.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G8-P1.1',
                bloomLevel: 'understand',
                description: 'Explain macroscopic states and thermal transitions using kinetic theory of matter.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'chemistry',
    name: 'Class 8 Chemistry (ICSE / CISCE)',
    gradeLevel: 'grade-8',
    boardCode: 'ICSE',
    icon: '🧪',
    color: 'amber',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Matter & Chemical Reactions',
        description: 'Physical vs chemical changes, types of chemical reactions, and writing balanced formula equations.',
        officialReference: 'CISCE Middle School Curriculum Guidelines, Class 8 Chemistry',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: 'CISCE-ICSE-2025-26',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g8-chem-ch1-reactions',
            orderIndex: 1,
            title: 'Chemical Reactions & Formula Balancing',
            description: 'Differentiate combination, decomposition, displacement, and double decomposition reactions.',
            lessonContent: 'A chemical reaction involves breaking old chemical bonds and forming new bonds to create new substances with distinct chemical properties. Four primary types in ICSE Class 8: (1) Direct combination: A + B -> AB. (2) Decomposition: AB -> A + B (thermal or electrical). (3) Displacement: A + BC -> AC + B. (4) Double decomposition/precipitation: AB + CD -> AD + CB.',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Identify the type of chemical reaction from balanced equations',
              'Balance simple molecular equations using correct chemical formulas',
            ],
            practiceQuestions: [
              {
                question: 'Which reaction type is represented by: 2Mg + O2 -> 2MgO?',
                options: ['Direct combination (synthesis)', 'Decomposition', 'Displacement', 'Double displacement'],
                correctIndex: 0,
                hint: 'Two elements combine to form a single compound.',
                explanation: 'Magnesium and oxygen combine directly to form magnesium oxide, an example of a combination reaction.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'When zinc granules are added to dilute hydrochloric acid, which gas is liberated? (Zn + 2HCl -> ZnCl2 + H2)',
                options: ['Hydrogen gas (burns with a pop sound)', 'Oxygen gas', 'Carbon dioxide gas', 'Chlorine gas'],
                correctAnswer: 'Hydrogen gas (burns with a pop sound)',
                marks: 1,
                explanation: 'Zinc displaces hydrogen from HCl acid, liberating colorless hydrogen gas which burns with a characteristic pop sound.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G8-C1.1',
                bloomLevel: 'understand',
                description: 'Classify chemical reaction types and write balanced formula equations.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'biology',
    name: 'Class 8 Biology (ICSE / CISCE)',
    gradeLevel: 'grade-8',
    boardCode: 'ICSE',
    icon: '🧬',
    color: 'emerald',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Transport of Food & Minerals in Plants',
        description: 'Xylem and phloem vascular bundles, root hair absorption, ascent of sap, and translocation of food.',
        officialReference: 'CISCE Middle School Curriculum Guidelines, Class 8 Biology',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: 'CISCE-ICSE-2025-26',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g8-bio-ch1-transport',
            orderIndex: 1,
            title: 'Xylem Ascent of Sap & Phloem Translocation',
            description: 'Explain unidirectional xylem transport of water vs bidirectional phloem translocation of sucrose.',
            lessonContent: 'Vascular plants possess specialized conducting tissues: (1) Xylem conducts water and dissolved mineral salts upward from roots to stems and leaves (ascent of sap) in a strictly unidirectional flow driven by transpiration pull. (2) Phloem transports synthesized organic food (sucrose and amino acids) bidirectionally from source (leaves) to sink tissues (storage roots, fruits, growing buds).',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Distinguish xylem and phloem vessels by cellular structure and transport direction',
              'Explain how transpiration suction aids the upward flow of water in tall trees',
            ],
            practiceQuestions: [
              {
                question: 'What is the direction of transport in phloem tissue compared to xylem?',
                options: ['Phloem is bidirectional (upward and downward), while xylem is strictly unidirectional (upward)', 'Both are strictly downward', 'Both are strictly upward', 'Phloem is only sideways'],
                correctIndex: 0,
                hint: 'Food must travel to roots and to top flowers; water travels from roots upward.',
                explanation: 'Phloem transports organic food bidirectionally according to plant metabolic needs, whereas xylem conducts water unidirectionally upward.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which living cells in phloem conduct synthesized food with the assistance of companion cells?',
                options: ['Sieve tube elements', 'Tracheids', 'Xylem vessels', 'Sclerenchyma fibers'],
                correctAnswer: 'Sieve tube elements',
                marks: 1,
                explanation: 'Sieve tubes are perforated living cells in phloem that transport organic solutes alongside companion cells.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G8-B1.1',
                bloomLevel: 'understand',
                description: 'Explain vascular transport dynamics in xylem and phloem tissues of flowering plants.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CLASS 7 ICSE / CISCE — MIDDLE SCHOOL
  // =========================================================================
  {
    code: 'math',
    name: 'Class 7 Mathematics (ICSE / CISCE)',
    gradeLevel: 'grade-7',
    boardCode: 'ICSE',
    icon: '📐',
    color: 'indigo',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Integers & Rational Numbers',
        description: 'Operations on integers, brackets simplification using BODMAS, and decimal fractions.',
        officialReference: 'CISCE Middle School Curriculum Guidelines, Class 7 Mathematics',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: 'CISCE-ICSE-2025-26',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g7-math-ch1-bodmas',
            orderIndex: 1,
            title: 'Order of Operations & BODMAS Rules',
            description: 'Evaluate multi-bracket expressions systematically using Brackets, Order, Division, Multiplication, Addition, Subtraction.',
            lessonContent: 'The BODMAS rule dictates operator precedence: B: Brackets (Bar vinculum -> Round () -> Curly {} -> Square []), O: Of (powers), D: Division, M: Multiplication, A: Addition, S: Subtraction. When brackets are nested, always simplify from the innermost outward.',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Evaluate complex arithmetic expressions following BODMAS order of operations',
              'Simplify nested brackets containing positive and negative integers',
            ],
            practiceQuestions: [
              {
                question: 'Evaluate: 20 - 2 * [5 + (12 - 4) / 2].',
                options: ['2', '11', '18', '20'],
                correctIndex: 0,
                hint: 'Innermost bracket first: (12 - 4) = 8. Then 8 / 2 = 4. Then 5 + 4 = 9. Then 20 - 2 * 9.',
                explanation: '12 - 4 = 8 => 8 / 2 = 4 => 5 + 4 = 9 => 2 * 9 = 18 => 20 - 18 = 2.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Evaluate: (-15) + (-20) / (-5).',
                options: ['-11', '-19', '+11', '+4'],
                correctAnswer: '-11',
                marks: 2,
                explanation: 'Division first: (-20) / (-5) = +4. Then (-15) + 4 = -11.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G7-M1.1',
                bloomLevel: 'apply',
                description: 'Simplify numerical expressions using BODMAS rules and nested brackets.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'physics',
    name: 'Class 7 Physics (ICSE / CISCE)',
    gradeLevel: 'grade-7',
    boardCode: 'ICSE',
    icon: '⚡',
    color: 'blue',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Physical Quantities & Measurement',
        description: 'Volume measurement, density = mass/volume, measuring cylinders, and Eureka overflow cans.',
        officialReference: 'CISCE Middle School Curriculum Guidelines, Class 7 Physics',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: 'CISCE-ICSE-2025-26',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g7-phys-ch1-density',
            orderIndex: 1,
            title: 'Density & Volume of Irregular Solids',
            description: 'Calculate density d = m/V and determine volume of irregular pebbles using water displacement.',
            lessonContent: 'Density is the mass per unit volume of a substance: Density = Mass / Volume (d = m / V). SI unit is kg/m^3; CGS unit is g/cm^3 (1 g/cm^3 = 1000 kg/m^3). To find the volume of an irregular stone that does not dissolve in water, we immerse it in a graduated measuring cylinder; the increase in water level equals the stone\'s volume.',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Measure volume of irregular solids using water displacement in measuring cylinders',
              'Calculate density and predict floating or sinking in water',
            ],
            practiceQuestions: [
              {
                question: 'An aluminum block has a mass of 54 g and a volume of 20 cm^3. What is its density?',
                options: ['2.7 g/cm^3', '1080 g/cm^3', '0.37 g/cm^3', '34 g/cm^3'],
                correctIndex: 0,
                hint: 'Density = Mass / Volume = 54 / 20.',
                explanation: '54 g / 20 cm^3 = 2.7 g/cm^3.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'If an object has a density of 0.85 g/cm^3, will it float or sink in pure water (density = 1.0 g/cm^3)?',
                options: ['It will float because its density is less than that of water', 'It will sink', 'It will dissolve instantly', 'It will explode'],
                correctAnswer: 'It will float because its density is less than that of water',
                marks: 1,
                explanation: 'Any object with a density less than the surrounding liquid experiences a buoyant upthrust greater than its weight, causing it to float.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G7-P1.1',
                bloomLevel: 'apply',
                description: 'Compute density and predict buoyancy outcomes in fluids.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CLASS 6 ICSE / CISCE — MIDDLE SCHOOL
  // =========================================================================
  {
    code: 'math',
    name: 'Class 6 Mathematics (ICSE / CISCE)',
    gradeLevel: 'grade-6',
    boardCode: 'ICSE',
    icon: '📐',
    color: 'indigo',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Number System & Sets',
        description: 'Natural numbers, whole numbers, prime and composite numbers, HCF, LCM, and introduction to sets.',
        officialReference: 'CISCE Middle School Curriculum Guidelines, Class 6 Mathematics',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: 'CISCE-ICSE-2025-26',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g6-math-ch1-prime-sets',
            orderIndex: 1,
            title: 'Prime Factorisation & Elementary Sets',
            description: 'Find HCF and LCM by prime factor trees and write sets in roster form.',
            lessonContent: 'A prime number has exactly two factors: 1 and itself (e.g. 2, 3, 5, 7). Every composite number can be uniquely expressed as a product of prime factors. The product of HCF and LCM of two numbers equals the product of the numbers: HCF * LCM = a * b. A set is a well-defined collection of distinct objects enclosed in curly brackets: e.g. V = {a, e, i, o, u}.',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Decompose composite numbers into prime factor products',
              'Represent collections of items in set roster notation',
            ],
            practiceQuestions: [
              {
                question: 'What is the prime factorisation of 36?',
                options: ['2^2 * 3^2', '4 * 9', '2 * 18', '3 * 12'],
                correctIndex: 0,
                hint: 'All factors must be prime numbers: 36 = 2 * 2 * 3 * 3.',
                explanation: '36 = 2 * 2 * 3 * 3 = 2^2 * 3^2, where 2 and 3 are prime numbers.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'If the HCF of two numbers is 6 and their LCM is 36, and one number is 12, what is the other number?',
                options: ['18', '24', '12', '6'],
                correctAnswer: '18',
                marks: 2,
                explanation: 'HCF * LCM = a * b => 6 * 36 = 12 * b => 216 = 12b => b = 18.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G6-M1.1',
                bloomLevel: 'apply',
                description: 'Apply prime factorisation to find HCF/LCM and list elements in roster set format.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'physics',
    name: 'Class 6 Physics (ICSE / CISCE)',
    gradeLevel: 'grade-6',
    boardCode: 'ICSE',
    icon: '⚡',
    color: 'blue',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Matter & Measurement',
        description: 'States of matter, measurement of length, mass, and time, and standard SI units.',
        officialReference: 'CISCE Middle School Curriculum Guidelines, Class 6 Physics',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: 'CISCE-ICSE-2025-26',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g6-phys-ch1-units',
            orderIndex: 1,
            title: 'SI Units of Length, Mass and Time',
            description: 'Measure length using metre scales with parallax error avoidance and convert metric units.',
            lessonContent: 'Measurement is the comparison of an unknown physical quantity with a known fixed standard unit. The International System of Units (SI) establishes: Metre (m) for length, Kilogram (kg) for mass, and Second (s) for time. When measuring length with a scale, your eye must be positioned vertically above the mark to eliminate parallax error.',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Identify base SI units for fundamental physical quantities',
              'Avoid parallax errors when reading laboratory scales',
            ],
            practiceQuestions: [
              {
                question: 'What is the standard SI unit of mass?',
                options: ['Kilogram (kg)', 'Gram (g)', 'Pound (lb)', 'Tonne'],
                correctIndex: 0,
                hint: 'In the metric SI system, mass is measured in kilograms.',
                explanation: 'The standard SI base unit of mass is the kilogram (kg).',
              },
            ],
            assessmentQuestions: [
              {
                question: 'How many centimeters are in 2.5 meters?',
                options: ['250 cm', '25 cm', '2500 cm', '0.25 cm'],
                correctAnswer: '250 cm',
                marks: 1,
                explanation: '1 meter = 100 cm. So 2.5 * 100 = 250 cm.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G6-P1.1',
                bloomLevel: 'understand',
                description: 'Identify standard SI units and apply accurate measurement techniques.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CLASSES 1 TO 5 ICSE / CISCE — PRIMARY STAGE
  // CISCE Primary Curriculum Guidelines
  // =========================================================================
  {
    code: 'math',
    name: 'Class 5 Mathematics (ICSE / CISCE Primary)',
    gradeLevel: 'grade-5',
    boardCode: 'ICSE',
    icon: '📐',
    color: 'indigo',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Large Numbers & Operations',
        description: '7-digit and 8-digit numbers, Indian and International place value charts, and rounding off.',
        officialReference: 'CISCE Primary Curriculum Guidelines, Class 5 Mathematics',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: 'CISCE-ICSE-2025-26',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g5-math-ch1-place-value',
            orderIndex: 1,
            title: 'International System: Millions and Billions',
            description: 'Read and write 8-digit numbers in the International place value system with 3-digit comma periods.',
            lessonContent: 'In the CISCE Class 5 curriculum, we master the International Number System. Periods are grouped in sets of three: Ones period (ones, tens, hundreds), Thousands period (thousands, ten-thousands, hundred-thousands), and Millions period (millions, ten-millions, hundred-millions). Commas are placed after every three digits from right: e.g. 45,678,210 (45 million, 678 thousand, 210).',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Read and write numbers up to 100 million in the International system',
              'Compare numbers using place value periods',
            ],
            practiceQuestions: [
              {
                question: 'In the number 54,321,800, what is the value of digit 4?',
                options: ['4 Million (4,000,000)', '40 Million', '400,000', '4,000'],
                correctIndex: 0,
                hint: 'Digit 5 is ten-millions; digit 4 is millions.',
                explanation: 'Digit 4 is in the millions position, so its value is 4 * 1,000,000 = 4,000,000.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Write with correct International commas: 34567890.',
                options: ['34,567,890', '3,45,67,890', '345,67,890', '3456,7890'],
                correctAnswer: '34,567,890',
                marks: 1,
                explanation: 'Commas are placed every three digits from the right: 34,567,890.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G5-M1.1',
                bloomLevel: 'understand',
                description: 'Write and interpret numbers up to millions in the International system.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'science',
    name: 'Class 5 Science (ICSE / CISCE Primary)',
    gradeLevel: 'grade-5',
    boardCode: 'ICSE',
    icon: '🔬',
    color: 'teal',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: The Circulatory & Skeletal Systems',
        description: 'Human skeletal bones, joints (ball-and-socket, hinge), heart chambers, and blood vessels.',
        officialReference: 'CISCE Primary Curriculum Guidelines, Class 5 Science',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: 'CISCE-ICSE-2025-26',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g5-sci-ch1-skeleton-heart',
            orderIndex: 1,
            title: 'Human Skeleton & Movable Joints',
            description: 'Explore the 206 bones of the human skeleton, ball-and-socket joints in shoulders, and hinge joints in knees.',
            lessonContent: 'The adult human skeleton consists of 206 bones that protect delicate internal organs and allow movement. Joints occur where two bones meet: Ball-and-socket joints (shoulder and hip) allow rotation in all directions; Hinge joints (elbows and knees) allow back-and-forth movement like a door on a hinge.',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Identify the skeletal framework and classify movable joints in the human body',
              'Describe how muscles and bones work together to create movement',
            ],
            practiceQuestions: [
              {
                question: 'Which type of joint in our shoulder allows maximum rotation in all directions?',
                options: ['Ball-and-socket joint', 'Hinge joint', 'Pivot joint', 'Fixed joint'],
                correctIndex: 0,
                hint: 'The rounded ball of the arm bone fits inside the cup-like socket of the shoulder blade.',
                explanation: 'A ball-and-socket joint provides the greatest range of rotational movement in all planes.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which bony cage protects our delicate lungs and heart from external injury?',
                options: ['The rib cage', 'The skull', 'The pelvis', 'The vertebrae'],
                correctAnswer: 'The rib cage',
                marks: 1,
                explanation: 'The 12 pairs of ribs form a protective cage around the heart and lungs.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G5-S1.1',
                bloomLevel: 'understand',
                description: 'Classify human skeletal bones and functional joint types.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'math',
    name: 'Class 4 Mathematics (ICSE / CISCE Primary)',
    gradeLevel: 'grade-4',
    boardCode: 'ICSE',
    icon: '📐',
    color: 'indigo',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Roman Numerals & 5-Digit Operations',
        description: 'Roman numerals I, V, X, L, C, D, M rules, and addition/subtraction of 5-digit numbers.',
        officialReference: 'CISCE Primary Curriculum Guidelines, Class 4 Mathematics',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: 'CISCE-ICSE-2025-26',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g4-math-ch1-roman-numerals',
            orderIndex: 1,
            title: 'Roman Numerals & Construction Rules',
            description: 'Apply additive and subtractive rules to construct Roman numerals up to 100 (C).',
            lessonContent: 'The ancient Romans used seven basic letter symbols: I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. Rules: (1) A symbol cannot be repeated more than 3 times in succession (e.g. III = 3, but 4 is IV). (2) A smaller numeral placed before a larger numeral is subtracted: IV = 5 - 1 = 4; IX = 10 - 1 = 9; XL = 50 - 10 = 40; XC = 100 - 10 = 90.',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Convert between Hindu-Arabic numerals and Roman numerals up to 100',
              'Apply non-repetition and subtraction conventions accurately',
            ],
            practiceQuestions: [
              {
                question: 'What is the Roman numeral for 49?',
                options: ['XLIX', 'IL', 'XXXXIX', 'LIX'],
                correctIndex: 0,
                hint: '40 is XL (50 - 10), and 9 is IX (10 - 1). Combine them: XL + IX.',
                explanation: '49 = 40 + 9 = XL + IX = XLIX (remember that I can only be subtracted from V and X, not directly from L).',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is the Hindu-Arabic value of the Roman numeral LXXIV?',
                options: ['74', '64', '84', '76'],
                correctAnswer: '74',
                marks: 1,
                explanation: 'L (50) + XX (20) + IV (4) = 50 + 20 + 4 = 74.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G4-M1.1',
                bloomLevel: 'apply',
                description: 'Convert and compute values using Roman numeral rules.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'math',
    name: 'Class 3 Mathematics (ICSE / CISCE Primary)',
    gradeLevel: 'grade-3',
    boardCode: 'ICSE',
    icon: '📐',
    color: 'indigo',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: 4-Digit Numbers & Place Value',
        description: 'Thousands, hundreds, tens, units, and number patterns up to 9,999.',
        officialReference: 'CISCE Primary Curriculum Guidelines, Class 3 Mathematics',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: 'CISCE-ICSE-2025-26',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g3-math-ch1-four-digits',
            orderIndex: 1,
            title: 'Thousands & Abacus Modeling',
            description: 'Model 4-digit numbers on spike abacuses and write standard expanded forms.',
            lessonContent: 'When we count beyond 999, we reach 1,000 (one thousand)! A 4-digit number has thousands, hundreds, tens, and units places. In expanded form: 4,752 = 4,000 + 700 + 50 + 2.',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Represent four-digit numbers on an abacus',
              'Write numbers in standard, word, and expanded forms',
            ],
            practiceQuestions: [
              {
                question: 'What is the place value of 8 in 3,825?',
                options: ['800 (Eight hundreds)', '80', '8,000', '8'],
                correctIndex: 0,
                hint: 'Digit 8 is in the hundreds column.',
                explanation: 'In 3,825, digit 8 occupies the hundreds place with value 8 * 100 = 800.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is the successor of 6,999 (the number that comes immediately after)?',
                options: ['7,000', '6,998', '7,999', '6,000'],
                correctAnswer: '7,000',
                marks: 1,
                explanation: '6,999 + 1 = 7,000.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G3-M1.1',
                bloomLevel: 'understand',
                description: 'Read, write, and expand four-digit numbers up to 9,999.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'math',
    name: 'Class 2 Mathematics (ICSE / CISCE Primary)',
    gradeLevel: 'grade-2',
    boardCode: 'ICSE',
    icon: '📐',
    color: 'indigo',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: 3-Digit Numbers (100 to 999)',
        description: 'Counting in hundreds, place value, and comparing 3-digit numbers.',
        officialReference: 'CISCE Primary Curriculum Guidelines, Class 2 Mathematics',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: 'CISCE-ICSE-2025-26',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g2-math-ch1-hundreds',
            orderIndex: 1,
            title: 'Counting Hundreds up to 999',
            description: 'Group in hundreds and compare three-digit values.',
            lessonContent: 'Ten tens make one hundred (100)! Three hundreds, four tens, and two ones give 342. We practice comparing 3-digit numbers by looking first at the hundreds digit, then tens, then units.',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Build 3-digit numbers using base-10 blocks',
              'Order numbers from smallest to greatest',
            ],
            practiceQuestions: [
              {
                question: 'Which number is smaller: 425 or 452?',
                options: ['425 is smaller', '452 is smaller', 'Both are equal', 'Cannot compare'],
                correctIndex: 0,
                hint: 'Both have 4 hundreds. Compare the tens: 2 tens vs 5 tens.',
                explanation: '2 tens is less than 5 tens, so 425 < 452.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is 300 + 40 + 7 in standard form?',
                options: ['347', '374', '743', '3,047'],
                correctAnswer: '347',
                marks: 1,
                explanation: '300 + 40 + 7 = 347.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G2-M1.1',
                bloomLevel: 'understand',
                description: 'Form and compare three-digit numbers.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'math',
    name: 'Class 1 Mathematics (ICSE / CISCE Primary)',
    gradeLevel: 'grade-1',
    boardCode: 'ICSE',
    icon: '📐',
    color: 'indigo',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Numbers up to 50 & Basic Shapes',
        description: 'Counting objects, number names 1 to 50, tens and ones, and 2D geometric shapes.',
        officialReference: 'CISCE Primary Curriculum Guidelines, Class 1 Mathematics',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: 'CISCE-ICSE-2025-26',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g1-math-ch1-counting-shapes',
            orderIndex: 1,
            title: 'Numbers to 50 & 2D Shapes',
            description: 'Count up to 50 and discover circles, triangles, squares, and rectangles in everyday objects.',
            lessonContent: 'Math is all around us! We count numbers from 1 to 50 and explore friendly shapes: A round clock is a circle; an ice cream cone has a triangle; a picture frame is a rectangle; and a chess board tile is a square.',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'explorer',
            durationMinutes: 10,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Count with one-to-one correspondence up to 50',
              'Identify circles, triangles, squares, and rectangles in real items',
            ],
            practiceQuestions: [
              {
                question: 'How many sides does a flat triangle have?',
                options: ['3 sides', '4 sides', '2 sides', '0 sides'],
                correctIndex: 0,
                hint: 'Count the corners: 1, 2, 3.',
                explanation: 'Every triangle has exactly 3 straight sides and 3 corners.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which shape has 4 equal sides and 4 corners?',
                options: ['Square', 'Circle', 'Triangle', 'Oval'],
                correctAnswer: 'Square',
                marks: 1,
                explanation: 'A regular square has 4 equal-length sides and 4 right-angle corners.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G1-M1.1',
                bloomLevel: 'remember',
                description: 'Count numbers up to 50 and recognize elementary 2D shapes.',
              },
            ],
          },
        ],
      },
    ],
  },
];
