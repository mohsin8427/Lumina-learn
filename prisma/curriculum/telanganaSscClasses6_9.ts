import { SubjectSeedData } from './types';

export const TELANGANA_SSC_CLASSES_6_9_CURRICULUM: SubjectSeedData[] = [
  // =========================================================================
  // CLASS 9 — TELANGANA SCERT
  // =========================================================================
  {
    code: 'math',
    name: 'Class 9 Mathematics (Telangana SCERT)',
    gradeLevel: 'grade-9',
    boardCode: 'TS_SSC',
    icon: '📐',
    color: 'emerald',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Real Numbers (Rational & Irrational)',
        description: 'Representation of rational and irrational numbers on the number line, decimal expansions, and laws of exponents.',
        officialReference: 'Telangana SCERT Class 9 Mathematics, Chapter 1: Real Numbers',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: 'TS-SCERT-2024-25',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g9-math-ch1-radicals',
            orderIndex: 1,
            title: 'Irrational Numbers & Surd Rationalisation',
            description: 'Rationalise denominators of surds and locate square root numbers on the real number line.',
            lessonContent: 'A number is irrational if its decimal representation is non-terminating and non-recurring (such as sqrt(2), sqrt(3), and pi). When working with fractions containing surds in the denominator like 1 / (sqrt(a) + sqrt(b)), we multiply both numerator and denominator by its conjugate (sqrt(a) - sqrt(b)) to rationalise the denominator using (x + y)(x - y) = x^2 - y^2.',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'explorer',
            durationMinutes: 20,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Distinguish rational from irrational decimal expansions',
              'Rationalise expressions containing single and binomial quadratic surds',
            ],
            practiceQuestions: [
              {
                question: 'What is the rationalising factor of (sqrt(5) + sqrt(2))?',
                options: ['sqrt(5) - sqrt(2)', 'sqrt(5) + sqrt(2)', '5 - 2', 'sqrt(10)'],
                correctIndex: 0,
                hint: 'The conjugate has the opposite sign between the two radical terms.',
                explanation: '(sqrt(5) + sqrt(2)) * (sqrt(5) - sqrt(2)) = 5 - 2 = 3, which is a rational number.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Simplify 1 / (3 + sqrt(2)) by rationalising the denominator.',
                options: ['(3 - sqrt(2)) / 7', '(3 + sqrt(2)) / 7', '(3 - sqrt(2)) / 11', '3 - sqrt(2)'],
                correctAnswer: '(3 - sqrt(2)) / 7',
                marks: 2,
                explanation: 'Multiply numerator and denominator by (3 - sqrt(2)): (3 - sqrt(2)) / (3^2 - (sqrt(2))^2) = (3 - sqrt(2)) / (9 - 2) = (3 - sqrt(2)) / 7.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-G9-M1.1',
                bloomLevel: 'apply',
                description: 'Rationalise binomial surds using algebraic conjugates.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 2,
        title: 'Chapter 2: Polynomials and Factorisation',
        description: 'Degree of polynomials, Remainder Theorem, Factor Theorem, and algebraic identities.',
        officialReference: 'Telangana SCERT Class 9 Mathematics, Chapter 2: Polynomials',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: 'TS-SCERT-2024-25',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g9-math-ch2-factor-theorem',
            orderIndex: 1,
            title: 'Remainder & Factor Theorems',
            description: 'Apply p(a) = 0 condition to test if (x - a) is a factor of polynomial p(x).',
            lessonContent: 'The Remainder Theorem states that if a polynomial p(x) of degree >= 1 is divided by (x - a), the remainder is p(a). The Factor Theorem states that (x - a) is a factor of p(x) if and only if p(a) = 0. This enables factoring higher degree polynomials by testing divisors of the constant term.',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'adventurer',
            durationMinutes: 20,
            prerequisites: ['ts-ssc-g9-math-ch1-radicals'],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Evaluate polynomial values using synthetic substitution and the Remainder Theorem',
              'Factorise cubic expressions using the Factor Theorem',
            ],
            practiceQuestions: [
              {
                question: 'If p(x) = x^3 - 3x^2 + 4x - 2, what is the remainder when divided by (x - 1)?',
                options: ['0 (x - 1 is a factor)', '2', '-2', '4'],
                correctIndex: 0,
                hint: 'Evaluate p(1) = (1)^3 - 3(1)^2 + 4(1) - 2.',
                explanation: 'p(1) = 1 - 3 + 4 - 2 = 0. By factor theorem, (x - 1) is an exact factor.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'For what value of k is (x - 2) a factor of x^2 - 5x + k?',
                options: ['6', '-6', '10', '4'],
                correctAnswer: '6',
                marks: 2,
                explanation: 'By factor theorem, p(2) = 0 => (2)^2 - 5(2) + k = 0 => 4 - 10 + k = 0 => k = 6.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-G9-M2.1',
                bloomLevel: 'apply',
                description: 'Apply the Factor Theorem to determine polynomial divisibility and unknown parameters.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'physical-science',
    name: 'Class 9 Physical Science (Telangana SCERT)',
    gradeLevel: 'grade-9',
    boardCode: 'TS_SSC',
    icon: '⚡',
    color: 'teal',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Motion (Equations of Uniform Acceleration)',
        description: 'Distance, displacement, speed, velocity, acceleration, graphs (s-t and v-t), and equations of motion.',
        officialReference: 'Telangana SCERT Class 9 Physical Science, Chapter 1: Motion',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: 'TS-SCERT-2024-25',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g9-phys-ch1-kinematics',
            orderIndex: 1,
            title: 'Equations of Motion: v = u + at, s = ut + 1/2 at^2',
            description: 'Derive and calculate kinematic parameters for uniformly accelerated straight-line motion.',
            lessonContent: 'For an object moving with initial velocity u, uniform acceleration a, over time t: (1) Final velocity: v = u + at. (2) Displacement: s = ut + 1/2 at^2. (3) Velocity-displacement relation: v^2 - u^2 = 2as. The area under a velocity-time graph represents the total displacement traveled.',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'explorer',
            durationMinutes: 20,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Extract kinematic data from velocity-time and distance-time graphs',
              'Solve numerical problems using the three equations of motion',
            ],
            practiceQuestions: [
              {
                question: 'A car starting from rest accelerates uniformly at 2 m/s^2 for 5 seconds. What is its final velocity?',
                options: ['10 m/s', '25 m/s', '5 m/s', '20 m/s'],
                correctIndex: 0,
                hint: 'u = 0, a = 2, t = 5. Use v = u + at.',
                explanation: 'v = 0 + 2 * 5 = 10 m/s.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'How far does a train travel in 4 seconds if it starts from rest with uniform acceleration of 3 m/s^2?',
                options: ['24 m', '12 m', '48 m', '36 m'],
                correctAnswer: '24 m',
                marks: 2,
                explanation: 's = ut + 1/2 at^2 = 0 + 1/2 * 3 * (4)^2 = 1/2 * 3 * 16 = 24 meters.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-G9-P1.1',
                bloomLevel: 'apply',
                description: 'Solve uniform acceleration problems using kinematic equations.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 2,
        title: 'Chapter 2: Laws of Motion (Newtonian Mechanics)',
        description: 'First, second, and third laws of motion, inertia, linear momentum p = mv, impulse, and conservation of momentum.',
        officialReference: 'Telangana SCERT Class 9 Physical Science, Chapter 2: Laws of Motion',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: 'TS-SCERT-2024-25',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g9-phys-ch2-newton-laws',
            orderIndex: 1,
            title: 'Newton\'s Second Law & Conservation of Momentum',
            description: 'Apply F = ma and total momentum conservation m1u1 + m2u2 = m1v1 + m2v2 in collisions.',
            lessonContent: 'Newton\'s 1st Law defines inertia (resistance to change in motion state). Newton\'s 2nd Law states that the rate of change of momentum is proportional to applied unbalanced force: F = delta(p)/delta(t) = ma. Newton\'s 3rd Law states that every action has an equal and opposite reaction. In an isolated system, total momentum before collision equals total momentum after collision.',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'adventurer',
            durationMinutes: 20,
            prerequisites: ['ts-ssc-g9-phys-ch1-kinematics'],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'State Newton\'s three laws of motion with real-world examples',
              'Calculate forces and recoil velocities using conservation of momentum',
            ],
            practiceQuestions: [
              {
                question: 'What net force is required to accelerate a 5 kg mass at 4 m/s^2?',
                options: ['20 N', '0.8 N', '1.25 N', '9 N'],
                correctIndex: 0,
                hint: 'F = m * a where m = 5 kg and a = 4 m/s^2.',
                explanation: 'F = 5 kg * 4 m/s^2 = 20 Newtons.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Why does a cricketer pull their hands backward while catching a fast cricket ball?',
                options: ['To increase contact time, reducing the impact force on the hands', 'To stop the ball faster', 'To look stylish', 'To push the ball upward'],
                correctAnswer: 'To increase contact time, reducing the impact force on the hands',
                marks: 2,
                explanation: 'Since Force F = delta(p) / delta(t), increasing delta(t) decreases the rate of momentum change and minimizes force exerted on hands.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-G9-P2.1',
                bloomLevel: 'understand',
                description: 'Explain momentum change and impulse in athletic and mechanical contexts.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CLASS 8 — TELANGANA SCERT
  // =========================================================================
  {
    code: 'math',
    name: 'Class 8 Mathematics (Telangana SCERT)',
    gradeLevel: 'grade-8',
    boardCode: 'TS_SSC',
    icon: '📐',
    color: 'emerald',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Rational Numbers (Properties & Operations)',
        description: 'Closure, commutativity, associativity, and distributivity of rational numbers, and additive/multiplicative inverses.',
        officialReference: 'Telangana SCERT Class 8 Mathematics, Chapter 1: Rational Numbers',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: 'TS-SCERT-2024-25',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g8-math-ch1-properties',
            orderIndex: 1,
            title: 'Distributive Law & Density Property',
            description: 'Apply a(b + c) = ab + ac and find rational numbers between any two given fractions.',
            lessonContent: 'A rational number is any number expressible as p/q where p and q are integers and q != 0. Key properties include: Distributivity of multiplication over addition a * (b + c) = a*b + a*c. Rational numbers exhibit the density property: between any two rational numbers, there exist infinitely many other rational numbers, found using the mean method (a + b) / 2.',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Verify algebraic properties of rational numbers under four fundamental operations',
              'Insert intermediate rational numbers using common denominators or arithmetic means',
            ],
            practiceQuestions: [
              {
                question: 'What is the multiplicative inverse (reciprocal) of -5/8?',
                options: ['-8/5', '8/5', '5/8', '-5/8'],
                correctIndex: 0,
                hint: 'A number multiplied by its multiplicative inverse must yield +1.',
                explanation: '(-5/8) * (-8/5) = 40/40 = 1, so the reciprocal is -8/5.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is a rational number midway between 1/4 and 1/2?',
                options: ['3/8', '2/6', '1/3', '5/8'],
                correctAnswer: '3/8',
                marks: 1,
                explanation: 'Mean = (1/4 + 1/2)/2 = (1/4 + 2/4)/2 = (3/4)/2 = 3/8.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-G8-M1.1',
                bloomLevel: 'understand',
                description: 'Demonstrate density and algebraic properties of rational numbers.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'physical-science',
    name: 'Class 8 Physical Science (Telangana SCERT)',
    gradeLevel: 'grade-8',
    boardCode: 'TS_SSC',
    icon: '⚡',
    color: 'teal',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Force and Pressure',
        description: 'Contact and non-contact forces, net force, friction, pressure P = F/A, and liquid/atmospheric pressure.',
        officialReference: 'Telangana SCERT Class 8 Physical Science, Chapter 1: Force',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: 'TS-SCERT-2024-25',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g8-phys-ch1-pressure',
            orderIndex: 1,
            title: 'Contact Forces & Pressure Dynamics',
            description: 'Distinguish muscular, frictional, gravitational, and electrostatic forces, and calculate pressure P = F/A.',
            lessonContent: 'A force is a push or pull upon an object resulting from interaction. Contact forces require physical touch (muscular force, normal force, friction). Non-contact forces act at a distance (gravitational, electrostatic, magnetic). Pressure is force acting perpendicularly per unit area: P = Force / Area. When area is smaller (like a sharp needle tip), pressure is dramatically larger for the same applied force.',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Categorize forces into contact vs field forces',
              'Explain why cutting tools have sharp blades using pressure P = F/A',
            ],
            practiceQuestions: [
              {
                question: 'Why are shoulder straps on heavy school bags made broad and wide?',
                options: ['To increase surface area, thereby reducing pressure on the student\'s shoulders', 'To increase the weight', 'To look bigger', 'To make them slide off easily'],
                correctIndex: 0,
                hint: 'Pressure is inversely proportional to contact area: P = F / A.',
                explanation: 'Wider straps increase contact area A. Since Pressure = Force / Area, higher area reduces the pressure felt on shoulders.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which of the following is a non-contact force?',
                options: ['Gravitational force', 'Frictional force', 'Muscular force', 'Tension in a rope'],
                correctAnswer: 'Gravitational force',
                marks: 1,
                explanation: 'Gravity pulls objects without requiring direct physical surface contact.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-G8-P1.1',
                bloomLevel: 'understand',
                description: 'Relate physical forces and contact area to pressure outcomes.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CLASS 7 — TELANGANA SCERT
  // =========================================================================
  {
    code: 'math',
    name: 'Class 7 Mathematics (Telangana SCERT)',
    gradeLevel: 'grade-7',
    boardCode: 'TS_SSC',
    icon: '📐',
    color: 'emerald',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Integers (Sign Rules & Properties)',
        description: 'Addition, subtraction, multiplication, and division of positive and negative integers with signs.',
        officialReference: 'Telangana SCERT Class 7 Mathematics, Chapter 1: Integers',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: 'TS-SCERT-2024-25',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g7-math-ch1-integer-rules',
            orderIndex: 1,
            title: 'Integer Multiplication & Division Signs',
            description: 'Apply rules (+)*(+) = (+), (-)*(-) = (+), and (-)*(+) = (-) across arithmetic equations.',
            lessonContent: 'Integers comprise positive numbers, zero, and negative numbers {..., -3, -2, -1, 0, 1, 2, 3, ...}. Rules for signs in multiplication and division: When multiplying two integers with like signs, the product is always positive. When multiplying two integers with unlike signs, the product is always negative.',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Perform operations on directed numbers with zero sign errors',
              'Model integer addition and subtraction on a horizontal number line',
            ],
            practiceQuestions: [
              {
                question: 'What is the product of (-6) * (-7)?',
                options: ['+42', '-42', '+13', '-13'],
                correctIndex: 0,
                hint: 'Multiplying two negative numbers produces a positive number.',
                explanation: '(-)*(-) = (+), so (-6) * (-7) = +42.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Evaluate: [(-36) / 12] * (-2).',
                options: ['+6', '-6', '+3', '-3'],
                correctAnswer: '+6',
                marks: 2,
                explanation: '(-36) / 12 = -3. Then (-3) * (-2) = +6.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-G7-M1.1',
                bloomLevel: 'apply',
                description: 'Compute products and quotients of directed integers.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'science',
    name: 'Class 7 General Science (Telangana SCERT)',
    gradeLevel: 'grade-7',
    boardCode: 'TS_SSC',
    icon: '🔬',
    color: 'teal',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Food Components & Nutrition in Plants',
        description: 'Autotrophic and heterotrophic nutrition, photosynthesis, stomatal gas exchange, and plant nutrients.',
        officialReference: 'Telangana SCERT Class 7 Science, Chapter 1: Food Components',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: 'TS-SCERT-2024-25',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g7-sci-ch1-nutrition',
            orderIndex: 1,
            title: 'Photosynthesis & Autotrophic Nutrition',
            description: 'Trace how green plants synthesize glucose using sunlight, chlorophyll, CO2, and water.',
            lessonContent: 'Green plants are autotrophs because they prepare their own organic food. During photosynthesis, leaves trap solar energy using the green pigment chlorophyll inside chloroplasts: 6CO2 + 6H2O + Sunlight -> C6H12O6 (glucose) + 6O2. Tiny microscopic pores called stomata on the lower leaf epidermis regulate gas exchange and transpiration.',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Write the word and chemical equations for photosynthesis',
              'Explain functions of chlorophyll and guard cells regulating stomata',
            ],
            practiceQuestions: [
              {
                question: 'Which gas is absorbed by green leaves through stomata during photosynthesis?',
                options: ['Carbon dioxide (CO2)', 'Oxygen (O2)', 'Nitrogen (N2)', 'Argon'],
                correctIndex: 0,
                hint: 'Plants absorb this greenhouse gas and release oxygen gas.',
                explanation: 'Carbon dioxide is absorbed from ambient air through open stomata to supply carbon atoms for glucose synthesis.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which chemical reagent is used to test leaves for the presence of synthesized starch?',
                options: ['Dilute Iodine solution (turns blue-black)', 'Litmus solution', 'Copper sulphate', 'Saline water'],
                correctAnswer: 'Dilute Iodine solution (turns blue-black)',
                marks: 1,
                explanation: 'Starch reacts with iodine to produce a characteristic deep blue-black complex.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-G7-S1.1',
                bloomLevel: 'understand',
                description: 'Describe the biochemical process and experimental verification of photosynthesis.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CLASS 6 — TELANGANA SCERT
  // =========================================================================
  {
    code: 'math',
    name: 'Class 6 Mathematics (Telangana SCERT)',
    gradeLevel: 'grade-6',
    boardCode: 'TS_SSC',
    icon: '📐',
    color: 'emerald',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Knowing Our Numbers (Place Value & Estimation)',
        description: 'Large numbers up to crores, Indian and International place value systems, and rounding estimation.',
        officialReference: 'Telangana SCERT Class 6 Mathematics, Chapter 1: Knowing Our Numbers',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: 'TS-SCERT-2024-25',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g6-math-ch1-place-value',
            orderIndex: 1,
            title: 'Indian vs International Number Systems',
            description: 'Compare comma grouping: Lakhs and Crores vs Millions and Billions.',
            lessonContent: 'In the Indian System of Numeration, commas are placed after hundreds (3 digits from right), then every 2 digits (thousands, lakhs, crores): e.g. 5,23,45,678 (5 crore, 23 lakh, 45 thousand, 678). In the International System, commas are placed every 3 digits (thousands, millions, billions): e.g. 52,345,678 (52 million, 345 thousand, 678). One Million equals 10 Lakhs; One Crore equals 10 Millions.',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Insert commas correctly in Indian and International systems',
              'Convert place values between Lakhs/Crores and Millions/Billions',
            ],
            practiceQuestions: [
              {
                question: 'How many Lakhs make 1 Million?',
                options: ['10 Lakhs', '1 Lakh', '100 Lakhs', '0.1 Lakh'],
                correctIndex: 0,
                hint: '1,000,000 = 10 * 100,000.',
                explanation: '1 Million = 1,000,000, which equals 10 Lakhs in the Indian system.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Express 7,00,00,000 in the International System.',
                options: ['70 Million', '7 Million', '700 Million', '7 Billion'],
                correctAnswer: '70 Million',
                marks: 1,
                explanation: '7 Crore = 7 * 10 Million = 70 Million.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-G6-M1.1',
                bloomLevel: 'understand',
                description: 'Compare and convert place values between Indian and International systems.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'science',
    name: 'Class 6 General Science (Telangana SCERT)',
    gradeLevel: 'grade-6',
    boardCode: 'TS_SSC',
    icon: '🔬',
    color: 'teal',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Our Food & Separation of Substances',
        description: 'Nutrients in food, balanced diet, and separation techniques (handpicking, winnowing, sieving, filtration).',
        officialReference: 'Telangana SCERT Class 6 Science, Chapter 1: Our Food',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: 'TS-SCERT-2024-25',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g6-sci-ch1-food-separation',
            orderIndex: 1,
            title: 'Food Nutrients & Methods of Separation',
            description: 'Identify carbohydrates, proteins, and vitamins, and apply filtration, decantation, and evaporation.',
            lessonContent: 'Our food consists of essential nutrients: carbohydrates and fats provide energy; proteins promote tissue growth and repair; vitamins and minerals protect against deficiency diseases. In chemistry, heterogeneous mixtures are separated using physical properties: winnowing uses wind to separate lighter husk from heavier grain; filtration separates insoluble solids from liquids through a porous filter paper.',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Categorize food items according to their major nutrient groups',
              'Choose appropriate separation techniques based on component particle size and density',
            ],
            practiceQuestions: [
              {
                question: 'Which method separates lighter grain husk from heavier grains using moving wind or blowing air?',
                options: ['Winnowing', 'Sieving', 'Sedimentation', 'Evaporation'],
                correctIndex: 0,
                hint: 'Farmers drop grain from a height in the wind.',
                explanation: 'Winnowing exploits density differences: wind carries the lighter husk away while heavier grains fall vertically.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which nutrient is primarily responsible for muscle building and repairing damaged body tissues?',
                options: ['Proteins', 'Carbohydrates', 'Fats', 'Roughage'],
                correctAnswer: 'Proteins',
                marks: 1,
                explanation: 'Proteins are the body-building nutrients required for cell synthesis and tissue repair.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-G6-S1.1',
                bloomLevel: 'understand',
                description: 'Explain essential food nutrients and everyday mixture separation methods.',
              },
            ],
          },
        ],
      },
    ],
  },
];
