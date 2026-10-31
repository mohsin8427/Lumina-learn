import { SubjectSeedData } from './types';

export const CBSE_MIDDLE_6_8_CURRICULUM: SubjectSeedData[] = [
  // =========================================================================
  // CLASS 6 CBSE / NCERT (New NCF-SE 2024 Textbooks: Ganita Prakash & Curiosity)
  // =========================================================================
  {
    code: 'math',
    name: 'Class 6 Mathematics (NCERT Ganita Prakash)',
    gradeLevel: 'grade-6',
    boardCode: 'CBSE',
    icon: '📐',
    color: 'amber',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Patterns in Mathematics & Number Play',
        description: 'Visual patterns, spatial tiling, sequence rules, and place value exploration.',
        officialReference: 'NCERT Class 6 Mathematics (Ganita Prakash), Chapter 1: Patterns in Mathematics',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: 'NCF-SE-2024',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g6-math-ch1-patterns',
            orderIndex: 1,
            title: 'Geometric Patterns & Sequence Rules',
            description: 'Discover growing dot patterns, numerical sequences, and algebraic generalisation.',
            lessonContent: 'Patterns form the bedrock of mathematical thinking. In the new NCERT Class 6 Ganita Prakash, we investigate how visual shapes (triangular dots, square grids) grow systematically. When dots form squares (1, 4, 9, 16...), the nth term is n^2. When dots form triangles (1, 3, 6, 10...), the nth term is n(n + 1)/2. Discovering the general rule allows us to calculate any future term without drawing.',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Identify arithmetic and geometric growth in visual dot diagrams',
              'Formulate general algebraic expressions for pattern terms',
            ],
            practiceQuestions: [
              {
                question: 'What is the 5th number in the square number sequence: 1, 4, 9, 16...?',
                options: ['25', '20', '36', '30'],
                correctIndex: 0,
                hint: 'The pattern is n^2: 1^2, 2^2, 3^2, 4^2, 5^2.',
                explanation: '5 * 5 = 25.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'In the sequence 3, 7, 11, 15, ..., what is the constant difference added to each term?',
                options: ['4', '3', '5', '2'],
                correctAnswer: '4',
                marks: 1,
                explanation: '7 - 3 = 4, 11 - 7 = 4, 15 - 11 = 4. The common difference is 4.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G6-M1.1',
                bloomLevel: 'understand',
                description: 'Recognize visual patterns and express sequential rules.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 2,
        title: 'Chapter 2: Lines and Angles',
        description: 'Point, line, ray, line segment, intersecting lines, parallel lines, and measuring angles (acute, right, obtuse).',
        officialReference: 'NCERT Class 6 Mathematics (Ganita Prakash), Chapter 2: Lines and Angles',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: 'NCF-SE-2024',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g6-math-ch2-angles',
            orderIndex: 1,
            title: 'Types of Angles & Protractor Measurement',
            description: 'Classify acute (<90°), right (90°), obtuse (90°-180°), and reflex angles (>180°).',
            lessonContent: 'An angle is formed when two rays originate from a common starting point called the vertex. We classify angles by degrees: An acute angle is less than 90°. A right angle is exactly 90° (like the corner of a book). An obtuse angle is between 90° and 180°. A straight angle is exactly 180°, and a reflex angle is between 180° and 360°.',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Measure angles accurately with a protractor',
              'Classify angles as acute, right, obtuse, straight, or reflex',
            ],
            practiceQuestions: [
              {
                question: 'An angle measures 125°. How is it classified?',
                options: ['Obtuse angle', 'Acute angle', 'Right angle', 'Reflex angle'],
                correctIndex: 0,
                hint: 'It is greater than 90° but less than 180°.',
                explanation: 'Any angle strictly between 90° and 180° is an obtuse angle.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What angle is formed by the hands of a clock at exactly 3:00?',
                options: ['90 degrees (Right angle)', '180 degrees (Straight angle)', '45 degrees', '120 degrees'],
                correctAnswer: '90 degrees (Right angle)',
                marks: 1,
                explanation: 'At 3:00, the minute hand points to 12 and the hour hand points to 3, making an exact 90° right angle.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G6-M2.1',
                bloomLevel: 'understand',
                description: 'Measure and classify geometric angles accurately.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'science',
    name: 'Class 6 Science (NCERT Curiosity)',
    gradeLevel: 'grade-6',
    boardCode: 'CBSE',
    icon: '🔬',
    color: 'emerald',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: The Wonderful World of Science & Curiosity',
        description: 'Scientific inquiry, observation skills, experimental questioning, and measuring nature.',
        officialReference: 'NCERT Class 6 Science (Curiosity), Chapter 1: The Wonderful World of Science',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: 'NCF-SE-2024',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g6-sci-ch1-inquiry',
            orderIndex: 1,
            title: 'Scientific Method & Nature Observations',
            description: 'Learn the scientific inquiry cycle: ask, hypothesize, experiment, observe, conclude.',
            lessonContent: 'Science begins with curiosity! When you observe a rainbow, question why fallen leaves dry out, or notice how ants find sugar, you are acting like a scientist. The scientific method involves: (1) Asking a focused question, (2) Making careful observations, (3) Forming a hypothesis, (4) Conducting a fair test experiment, and (5) Drawing conclusions.',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Describe the stages of scientific investigation and hypothesis testing',
              'Distinguish qualitative observations from quantitative metric measurements',
            ],
            practiceQuestions: [
              {
                question: 'What is a testable prediction in a scientific investigation called?',
                options: ['Hypothesis', 'Conclusion', 'Apparatus', 'Variable'],
                correctIndex: 0,
                hint: 'It is an educated explanation that can be verified through experiment.',
                explanation: 'A hypothesis is a proposed, testable explanation made on the basis of limited evidence.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Why do scientists repeat experiments multiple times under controlled conditions?',
                options: ['To ensure reliable, verifiable results free from accidental error', 'To waste lab materials', 'Because experiments always fail on the first try', 'To change the hypothesis'],
                correctAnswer: 'To ensure reliable, verifiable results free from accidental error',
                marks: 1,
                explanation: 'Repetition verifies that observed results are consistent and statistically valid.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G6-S1.1',
                bloomLevel: 'understand',
                description: 'Explain the scientific inquiry method and value of controlled testing.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 2,
        title: 'Chapter 2: Diversity in the Living World',
        description: 'Plant and animal habitats, terrestrial and aquatic adaptations, and biodiversity conservation.',
        officialReference: 'NCERT Class 6 Science (Curiosity), Chapter 2: Diversity in the Living World',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: 'NCF-SE-2024',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g6-sci-ch2-adaptations',
            orderIndex: 1,
            title: 'Organisms & Habitat Adaptations',
            description: 'Explore structural adaptations of camels in deserts, fish in oceans, and conifers in mountains.',
            lessonContent: 'A habitat is the natural home of an organism providing food, water, air, and shelter. Adaptations are specific features that enable plants and animals to thrive in their habitat: Camels in desert habitats possess padded feet to walk on sand, store fat in humps, and excrete concentrated urine to conserve water. Fish in aquatic habitats possess streamlined bodies and gills to extract dissolved oxygen.',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Classify habitats into terrestrial (desert, mountain, grassland) and aquatic (marine, freshwater)',
              'Explain morphological adaptations in desert and aquatic organisms',
            ],
            practiceQuestions: [
              {
                question: 'Which anatomical adaptation allows fish to extract dissolved oxygen directly from water?',
                options: ['Gills', 'Lungs', 'Fins', 'Scales'],
                correctIndex: 0,
                hint: 'These feathery respiratory organs sit behind the fish head.',
                explanation: 'Gills have extensive blood capillaries that absorb oxygen dissolved in water.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Why do desert cactus plants have leaves reduced to sharp spines?',
                options: ['To minimize water loss through transpiration', 'To attract birds', 'To absorb extra sunlight', 'To produce sweet nectar'],
                correctAnswer: 'To minimize water loss through transpiration',
                marks: 1,
                explanation: 'Reducing leaves into sharp spines drastically curtails surface area, preventing water loss via transpiration in arid environments.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G6-S2.1',
                bloomLevel: 'understand',
                description: 'Explain physiological adaptations across terrestrial and aquatic ecosystems.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CLASS 7 CBSE / NCERT (Mathematics & Science)
  // =========================================================================
  {
    code: 'math',
    name: 'Class 7 Mathematics (NCERT)',
    gradeLevel: 'grade-7',
    boardCode: 'CBSE',
    icon: '📐',
    color: 'amber',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Integers (Operations & Properties)',
        description: 'Properties of addition, subtraction, and multiplication of integers, closure, and distributive law.',
        officialReference: 'NCERT Class 7 Mathematics, Chapter 1: Integers',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: 'NEP-2020-NCF-2023',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g7-math-ch1-integer-laws',
            orderIndex: 1,
            title: 'Distributive Property & Integer Multiplication',
            description: 'Apply a * (b + c) = a*b + a*c across positive and negative integer products.',
            lessonContent: 'The Distributive Property of multiplication over addition states that for any three integers a, b, and c: a * (b + c) = a*b + a*c. This property allows breaking down difficult multiplications: e.g. (-18) * 102 = (-18) * (100 + 2) = -1800 + (-36) = -1836.',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Evaluate products using the distributive law of multiplication',
              'Apply sign multiplication rules with multiple integer factors',
            ],
            practiceQuestions: [
              {
                question: 'Evaluate using distributivity: 26 * (-48) + (-48) * (-36).',
                options: ['480', '-480', '2880', '-2880'],
                correctIndex: 0,
                hint: 'Factor out (-48): (-48) * [26 + (-36)] = (-48) * (-10).',
                explanation: '(-48) * [26 - 36] = (-48) * (-10) = 480.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is (-1) multiplied by itself an odd number of times (e.g. 15 times)?',
                options: ['-1', '+1', '0', '-15'],
                correctAnswer: '-1',
                marks: 1,
                explanation: 'An odd number of negative signs yields a negative product: (-1)^odd = -1.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G7-M1.1',
                bloomLevel: 'apply',
                description: 'Apply distributive properties to simplify multi-digit integer multiplications.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 2,
        title: 'Chapter 2: Fractions and Decimals',
        description: 'Multiplication and division of fractions, reciprocals, and decimal operations.',
        officialReference: 'NCERT Class 7 Mathematics, Chapter 2: Fractions and Decimals',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: 'NEP-2020-NCF-2023',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g7-math-ch2-fractions-reciprocal',
            orderIndex: 1,
            title: 'Division of Fractions & Reciprocals',
            description: 'Divide fractions by multiplying with the reciprocal: (a/b) / (c/d) = (a/b) * (d/c).',
            lessonContent: 'The reciprocal of a non-zero fraction a/b is b/a, because (a/b) * (b/a) = 1. To divide any fraction by another fraction, we invert the divisor and multiply: (3/4) / (2/5) = (3/4) * (5/2) = 15/8 = 1 7/8.',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'adventurer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Determine reciprocals of proper and improper fractions',
              'Divide fractions and mixed numerals accurately',
            ],
            practiceQuestions: [
              {
                question: 'Evaluate: (4/9) / (2/3).',
                options: ['2/3', '8/27', '3/2', '4/6'],
                correctIndex: 0,
                hint: '(4/9) * (3/2) = 12/18 = 2/3.',
                explanation: '(4/9) * (3/2) = (4*3) / (9*2) = 12/18 = 2/3.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is the reciprocal of 2 1/3 (two and one-third)?',
                options: ['3/7', '7/3', '2 3/1', '1/7'],
                correctAnswer: '3/7',
                marks: 1,
                explanation: '2 1/3 = 7/3. Its reciprocal is 3/7.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G7-M2.1',
                bloomLevel: 'apply',
                description: 'Solve division of fractions using reciprocal multiplication.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'science',
    name: 'Class 7 Science (NCERT)',
    gradeLevel: 'grade-7',
    boardCode: 'CBSE',
    icon: '🔬',
    color: 'emerald',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Nutrition in Plants',
        description: 'Autotrophs, photosynthesis, chlorophyll, heterotrophic modes: parasitic (Cuscuta), insectivorous, and saprotrophic fungi.',
        officialReference: 'NCERT Class 7 Science, Chapter 1: Nutrition in Plants',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: 'NEP-2020-NCF-2023',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g7-sci-ch1-nutrition-modes',
            orderIndex: 1,
            title: 'Autotrophic & Heterotrophic Nutrition in Flora',
            description: 'Compare photosynthetic autotrophs with parasitic dodder (Cuscuta) and insectivorous pitcher plants.',
            lessonContent: 'Most plants are autotrophs, synthesizing their food through photosynthesis. However, some plants adapt alternative modes: Parasites like Cuscuta (Amarbel) lack chlorophyll and obtain nutrients by piercing host trees with haustorial roots. Insectivorous plants like the Pitcher plant (Nepenthes) grow in nitrogen-deficient soils, trapping and digesting insects with proteolytic enzymes. Saprotrophs like mushrooms secrete digestive juices onto dead matter.',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Differentiate autotrophic, parasitic, insectivorous, and saprotrophic plant nutrition',
              'Explain how symbiotic lichens share algae-fungus cooperation',
            ],
            practiceQuestions: [
              {
                question: 'Which yellow tubular climbing plant is a classic example of a non-green parasitic plant?',
                options: ['Cuscuta (Amarbel)', 'Pitcher plant', 'Money plant', 'Hydrilla'],
                correctIndex: 0,
                hint: 'It twines around host tree branches and derives all food from the host.',
                explanation: 'Cuscuta lacks chlorophyll and survives entirely as a total stem parasite.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Why do pitcher plants trap and digest insects even though they possess green leaves and carry out photosynthesis?',
                options: ['To obtain nitrogen nutrients deficient in their marshy soil', 'Because they cannot absorb water', 'To protect their flowers', 'They eat insects for warmth'],
                correctAnswer: 'To obtain nitrogen nutrients deficient in their marshy soil',
                marks: 2,
                explanation: 'Pitcher plants grow in nitrogen-deficient swamp soils; digesting insects supplies vital nitrogen compounds.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G7-S1.1',
                bloomLevel: 'understand',
                description: 'Compare nutritional modes in autotrophic and heterotrophic plant species.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CLASS 8 CBSE / NCERT (Mathematics & Science)
  // =========================================================================
  {
    code: 'math',
    name: 'Class 8 Mathematics (NCERT)',
    gradeLevel: 'grade-8',
    boardCode: 'CBSE',
    icon: '📐',
    color: 'amber',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Rational Numbers',
        description: 'Properties of rational numbers (closure, commutativity, associativity), additive and multiplicative identities, and distributive law.',
        officialReference: 'NCERT Class 8 Mathematics, Chapter 1: Rational Numbers',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: 'NEP-2020-NCF-2023',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g8-math-ch1-rational-properties',
            orderIndex: 1,
            title: 'Algebraic Properties of Rational Numbers',
            description: 'Verify closure, commutativity, and associativity under addition and multiplication.',
            lessonContent: 'Rational numbers are numbers that can be written in the form p/q, where p and q are integers and q != 0. Rational numbers are closed, commutative, and associative under addition and multiplication, but NOT under subtraction or division. Zero is the additive identity (a + 0 = a), and 1 is the multiplicative identity (a * 1 = a).',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Verify algebraic closure, commutative, and associative properties',
              'Identify additive identity (0) and multiplicative identity (1)',
            ],
            practiceQuestions: [
              {
                question: 'Which property is demonstrated by: (-2/3) * (5/7) = (5/7) * (-2/3)?',
                options: ['Commutative property under multiplication', 'Associative property', 'Distributive property', 'Closure property'],
                correctIndex: 0,
                hint: 'Changing the order of the two factors does not alter their product: a * b = b * a.',
                explanation: 'The commutative property states that changing the order of terms under multiplication preserves equality.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is the sum of a rational number and its additive inverse?',
                options: ['0 (Additive identity)', '1 (Multiplicative identity)', '-1', 'Infinity'],
                correctAnswer: '0 (Additive identity)',
                marks: 1,
                explanation: 'By definition, a + (-a) = 0.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G8-M1.1',
                bloomLevel: 'understand',
                description: 'Demonstrate fundamental algebraic properties of rational numbers.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 2,
        title: 'Chapter 2: Linear Equations in One Variable',
        description: 'Solving linear equations with variables on one side and on both sides, and practical age/perimeter word problems.',
        officialReference: 'NCERT Class 8 Mathematics, Chapter 2: Linear Equations in One Variable',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: 'NEP-2020-NCF-2023',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g8-math-ch2-linear-equations',
            orderIndex: 1,
            title: 'Equations with Variables on Both Sides',
            description: 'Solve linear algebraic equations of the form ax + b = cx + d by transposition.',
            lessonContent: 'A linear equation in one variable has the highest power of the variable as 1. When the variable appears on both sides, we use transposition (shifting terms from LHS to RHS with reversed sign) to gather variable terms on one side and constant numbers on the other side: e.g. 5x + 9 = 2x + 18 => 5x - 2x = 18 - 9 => 3x = 9 => x = 3.',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'adventurer',
            durationMinutes: 20,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Solve single-variable linear equations by algebraic transposition',
              'Formulate and solve real-world word problems involving ages and geometry',
            ],
            practiceQuestions: [
              {
                question: 'Solve for x: 3x - 5 = x + 7.',
                options: ['x = 6', 'x = 1', 'x = 12', 'x = 3'],
                correctIndex: 0,
                hint: 'Transposing terms: 3x - x = 7 + 5 => 2x = 12.',
                explanation: '2x = 12 => x = 6.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'The perimeter of a rectangle is 24 cm. If its length is 2 cm more than its width, find the width.',
                options: ['5 cm', '7 cm', '6 cm', '4 cm'],
                correctAnswer: '5 cm',
                marks: 2,
                explanation: 'Perimeter = 2*(L + W) = 24 => L + W = 12. Since L = W + 2: (W + 2) + W = 12 => 2W = 10 => W = 5 cm.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G8-M2.1',
                bloomLevel: 'apply',
                description: 'Solve single-variable linear equations and translate word problems into algebraic models.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'science',
    name: 'Class 8 Science (NCERT)',
    gradeLevel: 'grade-8',
    boardCode: 'CBSE',
    icon: '🔬',
    color: 'emerald',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Crop Production and Management',
        description: 'Agricultural practices: soil preparation, sowing, manures/fertilisers, modern irrigation (drip & sprinkler), harvesting, and storage.',
        officialReference: 'NCERT Class 8 Science, Chapter 1: Crop Production and Management',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: 'NEP-2020-NCF-2023',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g8-sci-ch1-crop-production',
            orderIndex: 1,
            title: 'Modern Agricultural Practices & Drip Irrigation',
            description: 'Explore soil ploughing, organic manure vs chemical fertilizers, and water-conserving drip irrigation.',
            lessonContent: 'Crop production follows sequential agricultural practices: (1) Soil preparation by ploughing/levelling, (2) Sowing high-yield certified seeds, (3) Adding manures (natural organic decomposed matter) or chemical fertilisers (NPK), (4) Irrigation: modern drip irrigation delivers water drop-by-drop directly near plant roots with zero waste, (5) Weeding and harvesting, and (6) Safe storage in grain silos protected against moisture and pests.',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Compare organic manures with inorganic chemical fertilisers',
              'Explain advantages of water-efficient drip and sprinkler irrigation systems',
            ],
            practiceQuestions: [
              {
                question: 'Which modern irrigation technique delivers water drop-by-drop directly at the root zone, preventing water waste in arid regions?',
                options: ['Drip irrigation system', 'Sprinkler system', 'Canal flooding', 'Chain pump'],
                correctIndex: 0,
                hint: 'Water trickles directly at the base of each individual plant.',
                explanation: 'Drip irrigation minimizes evaporation and runoff by releasing water slowly drop-by-drop right at root tips.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is the main environmental disadvantage of excessive chemical fertilizer application over organic manure?',
                options: ['It causes soil degradation, alters soil pH, and leads to water pollution through runoff', 'It smells like flowers', 'It makes crops grow too fast', 'It turns all plants blue'],
                correctAnswer: 'It causes soil degradation, alters soil pH, and leads to water pollution through runoff',
                marks: 2,
                explanation: 'Chemical fertilizers disrupt soil microorganisms, destroy natural crumb structure over time, and cause eutrophication in water bodies.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G8-S1.1',
                bloomLevel: 'understand',
                description: 'Describe sequential agricultural practices and modern water-saving irrigation technology.',
              },
            ],
          },
        ],
      },
    ],
  },
];
