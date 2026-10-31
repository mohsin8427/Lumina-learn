import { SubjectSeedData } from './types';

export const CBSE_SENIOR_SECONDARY_11_12_CURRICULUM: SubjectSeedData[] = [
  // =========================================================================
  // CLASS 11 CBSE / NCERT (Core Mathematics & Physics)
  // =========================================================================
  {
    code: 'math',
    name: 'Class 11 Core Mathematics (NCERT)',
    gradeLevel: 'grade-11',
    boardCode: 'CBSE',
    icon: '📐',
    color: 'amber',
    stream: 'science',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Sets, Relations and Functions',
        description: 'Set theory, Venn diagrams, Cartesian products A x B, relations, and functional mappings.',
        officialReference: 'NCERT Class 11 Mathematics, Chapter 1 & 2',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: 'NEP-2020-NCF-2023',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g11-math-ch1-sets-relations',
            orderIndex: 1,
            title: 'Cartesian Products, Domain & Range of Functions',
            description: 'Evaluate Cartesian product sets A x B, domain, co-domain, and range of real-valued functions.',
            lessonContent: 'For non-empty sets A and B, the Cartesian product A x B is the set of all ordered pairs (a, b) where a in A and b in B: n(A x B) = n(A) * n(B). A relation R from A to B is a subset of A x B. A function f: A -> B is a special relation where every element in A is paired with exactly one element in B. Domain is the set of valid inputs; Range is the set of all actual outputs f(x).',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'champion',
            durationMinutes: 25,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Compute Cartesian products and total possible relations 2^(m*n)',
              'Determine domain and range of algebraic real functions f(x)',
            ],
            practiceQuestions: [
              {
                question: 'If set A has 3 elements and set B has 2 elements, how many elements are in A x B?',
                options: ['6 elements', '5 elements', '9 elements', '8 elements'],
                correctIndex: 0,
                hint: 'n(A x B) = n(A) * n(B) = 3 * 2.',
                explanation: 'n(A x B) = 3 * 2 = 6.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is the domain of the real function f(x) = sqrt(x - 3)?',
                options: ['[3, infinity)', '(-infinity, 3]', '(3, infinity)', 'All real numbers R'],
                correctAnswer: '[3, infinity)',
                marks: 2,
                explanation: 'For square root values to be real, the radicand must be non-negative: x - 3 >= 0 => x >= 3, which is [3, infinity).',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G11-M1.1',
                bloomLevel: 'analyze',
                description: 'Determine the domain, co-domain, and range of real mathematical functions.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'science',
    name: 'Class 11 Physics (NCERT Part 1)',
    gradeLevel: 'grade-11',
    boardCode: 'CBSE',
    icon: '⚡',
    color: 'emerald',
    stream: 'science',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Units and Measurements & Dimensional Analysis',
        description: 'SI base units, dimensional formulas [M^a L^b T^c], and applications of dimensional analysis.',
        officialReference: 'NCERT Class 11 Physics, Chapter 2: Units and Measurements',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: 'NEP-2020-NCF-2023',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g11-phys-ch1-dimensions',
            orderIndex: 1,
            title: 'Dimensional Homogeneity & Formula Derivation',
            description: 'Apply the Principle of Homogeneity of Dimensions to check formula correctness and deduce physical relationships.',
            lessonContent: 'Dimensions of a physical quantity are powers to which fundamental base quantities (Mass [M], Length [L], Time [T], Current [I], Temperature [K]) are raised. The Principle of Homogeneity states that in any valid physical equation, dimensions on LHS must equal dimensions on RHS. For example, Force has dimensions [M L T^(-2)], and Work/Energy has dimensions [M L^2 T^(-2)].',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'champion',
            durationMinutes: 25,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Derive dimensional formulas for mechanical and thermodynamic quantities',
              'Check consistency of physical equations using the Principle of Homogeneity',
            ],
            practiceQuestions: [
              {
                question: 'What is the dimensional formula of linear momentum p = mv?',
                options: ['[M L T^(-1)]', '[M L T^(-2)]', '[M L^2 T^(-2)]', '[M L^2 T^(-1)]'],
                correctIndex: 0,
                hint: 'Mass [M] * Velocity [L T^(-1)].',
                explanation: 'p = m * v = [M] * [L T^(-1)] = [M L T^(-1)].',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which of the following pairs of physical quantities share the identical dimensional formula [M L^2 T^(-2)]?',
                options: ['Work and Torque', 'Force and Momentum', 'Pressure and Energy', 'Velocity and Acceleration'],
                correctAnswer: 'Work and Torque',
                marks: 2,
                explanation: 'Work = Force * Distance = [M L T^-2] * [L] = [M L^2 T^-2]. Torque = Force * Distance = [M L^2 T^-2]. Both share identical dimensions.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G11-P1.1',
                bloomLevel: 'analyze',
                description: 'Apply dimensional analysis to verify physical laws and convert units.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CLASS 12 CBSE / NCERT (Calculus & Electrodynamics)
  // =========================================================================
  {
    code: 'math',
    name: 'Class 12 Advanced Mathematics (NCERT)',
    gradeLevel: 'grade-12',
    boardCode: 'CBSE',
    icon: '📐',
    color: 'amber',
    stream: 'science',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Continuity and Differentiability (Calculus)',
        description: 'Limits, continuity at a point, derivative chain rule, and logarithmic differentiation.',
        officialReference: 'NCERT Class 12 Mathematics, Chapter 5: Continuity and Differentiability',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: 'NEP-2020-NCF-2023',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g12-math-ch1-calculus',
            orderIndex: 1,
            title: 'Derivative Chain Rule & Differential Calculus',
            description: 'Apply d/dx[f(g(x))] = f\'(g(x)) * g\'(x) to compute derivatives of composite trigonometric and exponential functions.',
            lessonContent: 'Calculus analyzes continuous change. A function f(x) is continuous at x = c if lim_{x->c-} f(x) = lim_{x->c+} f(x) = f(c). A function is differentiable if its left-hand and right-hand derivative limits match. The Chain Rule differentiates composite functions: d/dx[f(g(x))] = f\'(g(x)) * g\'(x). For example, d/dx[sin(x^2)] = cos(x^2) * 2x = 2x*cos(x^2).',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'champion',
            durationMinutes: 25,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Evaluate continuity conditions using one-sided limits',
              'Differentiate composite, implicit, and inverse trigonometric functions using the Chain Rule',
            ],
            practiceQuestions: [
              {
                question: 'What is the derivative of e^(3x) with respect to x?',
                options: ['3 * e^(3x)', 'e^(3x)', '3x * e^(3x - 1)', '1/3 * e^(3x)'],
                correctIndex: 0,
                hint: 'Apply chain rule: d/dx[e^u] = e^u * du/dx where u = 3x.',
                explanation: 'd/dx[e^(3x)] = e^(3x) * 3 = 3e^(3x).',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Find dy/dx if y = sin(cos(x)).',
                options: ['-sin(x) * cos(cos(x))', 'cos(sin(x))', 'cos(cos(x))', 'sin(x) * cos(x)'],
                correctAnswer: '-sin(x) * cos(cos(x))',
                marks: 2,
                explanation: 'By chain rule: dy/dx = cos(cos(x)) * d/dx[cos(x)] = cos(cos(x)) * (-sin(x)) = -sin(x) * cos(cos(x)).',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G12-M1.1',
                bloomLevel: 'apply',
                description: 'Differentiate composite mathematical functions using the Chain Rule.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'science',
    name: 'Class 12 Physics (NCERT Part 1)',
    gradeLevel: 'grade-12',
    boardCode: 'CBSE',
    icon: '⚡',
    color: 'emerald',
    stream: 'science',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Electric Charges and Fields (Coulomb\'s Law & Gauss\'s Law)',
        description: 'Coulomb\'s law in vector form, electric field lines, electric dipole, electric flux, and Gauss\'s law applications.',
        officialReference: 'NCERT Class 12 Physics, Chapter 1: Electric Charges and Fields',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: 'NEP-2020-NCF-2023',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g12-phys-ch1-gauss-law',
            orderIndex: 1,
            title: 'Gauss\'s Law & Electric Flux Applications',
            description: 'Apply closed surface integral Phi = closed_integral E . dA = q_enclosed / epsilon_0 to calculate electric fields.',
            lessonContent: 'Electric flux Phi through an area element dA in an electric field E is defined as Phi = closed_integral E . dA = E * A * cos(theta). Gauss\'s Law states that the total electric flux through any closed Gaussian surface in free space equals 1 / epsilon_0 times the net charge enclosed inside: Phi = q_enclosed / epsilon_0. Applications include deriving electric fields of an infinitely long charged wire (E = lambda / (2*pi*epsilon_0*r)) and an infinite thin plane sheet of charge (E = sigma / (2*epsilon_0)).',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'champion',
            durationMinutes: 25,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Calculate electric flux through oriented plane surfaces',
              'Apply Gauss\'s law to derive symmetric electrostatic field formulas',
            ],
            practiceQuestions: [
              {
                question: 'If a closed Gaussian sphere encloses a net electric charge of 8.85 * 10^(-12) Coulombs, what is the total electric flux leaving the sphere? (epsilon_0 = 8.85 * 10^(-12) C^2/N m^2)',
                options: ['1.0 N m^2/C', '8.85 N m^2/C', '0 N m^2/C', '78.3 N m^2/C'],
                correctIndex: 0,
                hint: 'Phi = q_enclosed / epsilon_0.',
                explanation: 'Phi = (8.85 * 10^-12) / (8.85 * 10^-12) = 1.0 N m^2 / C.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is the net electric flux passing through a closed Gaussian surface enclosing an electric dipole (+q and -q)?',
                options: ['Zero (0 N m^2/C)', 'q / epsilon_0', '2q / epsilon_0', '-q / epsilon_0'],
                correctAnswer: 'Zero (0 N m^2/C)',
                marks: 2,
                explanation: 'A dipole has net charge q_net = (+q) + (-q) = 0. By Gauss\'s Law, Phi = 0 / epsilon_0 = 0.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G12-P1.1',
                bloomLevel: 'apply',
                description: 'Apply Gauss\'s Law to determine electric flux and symmetric field intensities.',
              },
            ],
          },
        ],
      },
    ],
  },
];
