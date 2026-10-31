import { SubjectSeedData } from './types';

export const CBSE_SECONDARY_9_10_CURRICULUM: SubjectSeedData[] = [
  // =========================================================================
  // CLASS 10 CBSE / NCERT (Mathematics & Science)
  // =========================================================================
  {
    code: 'math',
    name: 'Class 10 Mathematics (NCERT)',
    gradeLevel: 'grade-10',
    boardCode: 'CBSE',
    icon: '📐',
    color: 'amber',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Real Numbers (Fundamental Theorem of Arithmetic)',
        description: 'Fundamental Theorem of Arithmetic, unique prime factorisation, proving irrationality of sqrt(2), sqrt(3), sqrt(5).',
        officialReference: 'NCERT Class 10 Mathematics, Chapter 1: Real Numbers',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: 'NEP-2020-NCF-2023',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g10-math-ch1-fundamental-theorem',
            orderIndex: 1,
            title: 'Fundamental Theorem of Arithmetic & Irrationality Proofs',
            description: 'Apply unique prime factorisation to compute HCF/LCM and prove irrationality by contradiction.',
            lessonContent: 'The Fundamental Theorem of Arithmetic states that every composite number can be uniquely expressed as a product of primes, apart from the order in which the prime factors occur. For any two positive integers a and b: HCF(a, b) * LCM(a, b) = a * b. To prove that sqrt(p) is irrational, we assume the contrary (sqrt(p) = a/b where a and b are co-prime), deduce that p divides both a and b, which contradicts their co-primality.',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'explorer',
            durationMinutes: 20,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Verify HCF * LCM = a * b for positive integers',
              'Construct rigorous proofs of irrationality using proof by contradiction',
            ],
            practiceQuestions: [
              {
                question: 'If HCF(306, 657) = 9, what is LCM(306, 657)?',
                options: ['22,338', '2,754', '306', '5,913'],
                correctIndex: 0,
                hint: 'LCM = (a * b) / HCF = (306 * 657) / 9.',
                explanation: '(306 * 657) / 9 = 34 * 657 = 22,338.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'In the proof that sqrt(3) is irrational, what initial contradiction is reached?',
                options: ['3 divides both a and b, contradicting that a and b are co-prime integers', '3 equals 0', 'a + b = 3', 'sqrt(3) is negative'],
                correctAnswer: '3 divides both a and b, contradicting that a and b are co-prime integers',
                marks: 2,
                explanation: 'Assuming sqrt(3) = a/b with co-prime integers leads algebraically to 3 dividing both a and b, contradicting the assumption that a/b has no common factor.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G10-M1.1',
                bloomLevel: 'apply',
                description: 'Apply the Fundamental Theorem of Arithmetic and construct irrationality proofs.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 2,
        title: 'Chapter 2: Polynomials',
        description: 'Geometrical meaning of zeroes, quadratic polynomials, and relationship between zeroes and coefficients.',
        officialReference: 'NCERT Class 10 Mathematics, Chapter 2: Polynomials',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: 'NEP-2020-NCF-2023',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g10-math-ch2-zeroes-coefficients',
            orderIndex: 1,
            title: 'Zeroes & Coefficients of Quadratic Polynomials',
            description: 'Determine zeroes and verify alpha + beta = -b/a and alpha * beta = c/a.',
            lessonContent: 'For a quadratic polynomial p(x) = ax^2 + bx + c: The zeroes alpha and beta correspond to the x-coordinates where the parabola intersects the x-axis. Relationship: Sum of zeroes = -b/a; Product of zeroes = c/a. A quadratic polynomial with given zeroes alpha and beta can be formed as k * [x^2 - (alpha + beta)x + alpha*beta].',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'adventurer',
            durationMinutes: 20,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Find zeroes of quadratic polynomials by splitting the middle term',
              'Form quadratic polynomials given the sum and product of zeroes',
            ],
            practiceQuestions: [
              {
                question: 'Find a quadratic polynomial whose sum and product of zeroes are -3 and 2 respectively.',
                options: ['x^2 + 3x + 2', 'x^2 - 3x + 2', 'x^2 + 3x - 2', 'x^2 - 2x + 3'],
                correctIndex: 0,
                hint: 'Use formula: x^2 - (sum)x + product.',
                explanation: 'x^2 - (-3)x + 2 = x^2 + 3x + 2.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'How many real zeroes does a quadratic polynomial have if its parabolic graph does not intersect the x-axis?',
                options: ['0 real zeroes', '1 real zero', '2 real zeroes', 'Infinitely many'],
                correctAnswer: '0 real zeroes',
                marks: 1,
                explanation: 'The number of real zeroes equals the number of x-axis intersection points; zero intersections means zero real zeroes.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G10-M2.1',
                bloomLevel: 'apply',
                description: 'Verify relationships between quadratic zeroes and coefficients.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'science',
    name: 'Class 10 Science (NCERT)',
    gradeLevel: 'grade-10',
    boardCode: 'CBSE',
    icon: '🔬',
    color: 'emerald',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Chemical Reactions and Equations',
        description: 'Writing chemical equations, balancing, types: combination, decomposition, displacement, double displacement, and redox.',
        officialReference: 'NCERT Class 10 Science, Chapter 1: Chemical Reactions and Equations',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: 'NEP-2020-NCF-2023',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g10-sci-ch1-reactions',
            orderIndex: 1,
            title: 'Chemical Equations & Balancing Techniques',
            description: 'Balance chemical equations to satisfy mass conservation and identify oxidation and reduction.',
            lessonContent: 'A chemical reaction transforms reactants into products with new chemical bonds and properties. In a balanced chemical equation, the number of atoms of each element is equal on both sides to satisfy the Law of Conservation of Mass. Redox reactions involve simultaneous oxidation (gain of O or loss of e-) and reduction (loss of O or gain of e-).',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'explorer',
            durationMinutes: 20,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Balance skeletal chemical equations using inspection and stoichiometric coefficients',
              'Classify reactions and identify oxidizing and reducing agents',
            ],
            practiceQuestions: [
              {
                question: 'When white silver chloride is exposed to sunlight, it turns grey due to which type of chemical reaction?',
                options: ['Photolytic decomposition reaction', 'Combination reaction', 'Displacement reaction', 'Neutralization'],
                correctIndex: 0,
                hint: 'Sunlight decomposes 2AgCl into 2Ag (grey metal) and Cl2 gas.',
                explanation: '2AgCl(s) -> 2Ag(s) + Cl2(g) is a photolytic decomposition reaction driven by light photons.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'In the reaction: MnO2 + 4HCl -> MnCl2 + 2H2O + Cl2, which substance is oxidized?',
                options: ['HCl is oxidized to Cl2', 'MnO2 is oxidized', 'MnCl2 is oxidized', 'H2O is oxidized'],
                correctAnswer: 'HCl is oxidized to Cl2',
                marks: 2,
                explanation: 'HCl loses hydrogen (and electrons) to form Cl2, which represents oxidation.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G10-S1.1',
                bloomLevel: 'apply',
                description: 'Balance chemical equations and identify redox transformations.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CLASS 9 CBSE / NCERT (Mathematics & Science)
  // =========================================================================
  {
    code: 'math',
    name: 'Class 9 Mathematics (NCERT)',
    gradeLevel: 'grade-9',
    boardCode: 'CBSE',
    icon: '📐',
    color: 'amber',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Number Systems',
        description: 'Irrational numbers, real numbers and their decimal expansions, representing real numbers on number line, and operations on real numbers.',
        officialReference: 'NCERT Class 9 Mathematics, Chapter 1: Number Systems',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: 'NEP-2020-NCF-2023',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g9-math-ch1-number-systems',
            orderIndex: 1,
            title: 'Real Numbers & Decimal Expansions',
            description: 'Classify terminating, non-terminating recurring (rational), and non-terminating non-recurring (irrational) numbers.',
            lessonContent: 'The set of Real numbers R contains all rational and irrational numbers. The decimal expansion of a rational number is either terminating (if prime factors of denominator contain only 2 and 5) or non-terminating recurring (like 1/3 = 0.333...). The decimal expansion of an irrational number is non-terminating and non-recurring (like sqrt(2) = 1.4142135...).',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'explorer',
            durationMinutes: 20,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Convert recurring decimals (0.bar{p}) into standard rational p/q form',
              'Rationalise binomial radical denominators',
            ],
            practiceQuestions: [
              {
                question: 'Express 0.333... (0.bar{3}) in p/q form.',
                options: ['1/3', '3/10', '3/100', '1/9'],
                correctIndex: 0,
                hint: 'Let x = 0.333... => 10x = 3.333... => 9x = 3 => x = 3/9 = 1/3.',
                explanation: '10x - x = 3.333... - 0.333... => 9x = 3 => x = 1/3.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which of the following numbers has a non-terminating non-recurring decimal expansion?',
                options: ['sqrt(7)', '22/7', '3.141414...', '0.125'],
                correctAnswer: 'sqrt(7)',
                marks: 1,
                explanation: 'sqrt(7) is an irrational surd whose decimal expansion is non-terminating and non-recurring.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G9-M1.1',
                bloomLevel: 'understand',
                description: 'Classify decimal expansions of real numbers and convert recurring decimals to p/q form.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'science',
    name: 'Class 9 Science (NCERT)',
    gradeLevel: 'grade-9',
    boardCode: 'CBSE',
    icon: '🔬',
    color: 'emerald',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Matter in Our Surroundings',
        description: 'Physical nature of matter, characteristics of particles, states of matter (solid, liquid, gas), and evaporation cooling.',
        officialReference: 'NCERT Class 9 Science, Chapter 1: Matter in Our Surroundings',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: 'NEP-2020-NCF-2023',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g9-sci-ch1-matter',
            orderIndex: 1,
            title: 'States of Matter & Evaporation Cooling',
            description: 'Explore thermal state transitions, latent heat of vaporization, and why evaporation causes cooling.',
            lessonContent: 'Matter is anything that occupies space and has mass. During evaporation, higher kinetic energy surface molecules escape into the vapor phase, absorbing latent heat from surrounding liquid and lowering its temperature. This explains why sweating cools our body and why water stays cold in an earthen pot (matka).',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Explain factors affecting evaporation rate: surface area, temperature, humidity, wind speed',
              'Relate latent heat of fusion and vaporization to flat plateaus on heating curves',
            ],
            practiceQuestions: [
              {
                question: 'Why does water kept in an earthen pot (matka) become pleasantly cool during hot summer days?',
                options: ['Water seeps through tiny pores and evaporates, absorbing heat from the remaining water', 'The pot radiates cold rays', 'Earthen pots act as electrical refrigerators', 'Mud reacts chemically with water'],
                correctIndex: 0,
                hint: 'Evaporation of water through porous clay walls absorbs latent heat of vaporization.',
                explanation: 'Continuous evaporation through porous walls absorbs thermal energy from the stored water, lowering its temperature.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is the temperature of Absolute Zero in Celsius?',
                options: ['-273°C', '0°C', '-100°C', '100°C'],
                correctAnswer: '-273°C',
                marks: 1,
                explanation: '0 Kelvin corresponds to -273.15°C.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G9-S1.1',
                bloomLevel: 'understand',
                description: 'Explain thermal transitions of matter and the cooling effect of evaporation.',
              },
            ],
          },
        ],
      },
    ],
  },
];
