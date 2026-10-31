import { SubjectSeedData } from './types';

export const ICSE_SECONDARY_9_10_CURRICULUM: SubjectSeedData[] = [
  // =========================================================================
  // CLASS 10 ICSE — MATHEMATICS (Subject Code 51)
  // CISCE Official Regulations and Syllabuses: ICSE Class X
  // =========================================================================
  {
    code: 'math',
    name: 'Class 10 Mathematics (ICSE / CISCE)',
    gradeLevel: 'grade-10',
    boardCode: 'ICSE',
    icon: '📐',
    color: 'indigo',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Commercial Mathematics – Goods & Services Tax (GST) & Banking',
        description: 'Intra-state and inter-state GST, CGST, SGST, IGST, input tax credit, and Recurring Deposit accounts (maturity value).',
        officialReference: 'CISCE ICSE Class 10 Regulations and Syllabuses, Mathematics Paper, Unit 1: Commercial Mathematics',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: 'CISCE-ICSE-2025-26',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g10-math-ch1-gst-banking',
            orderIndex: 1,
            title: 'GST Computation & Recurring Deposit Accounts',
            description: 'Compute intra-state CGST/SGST and Recurring Deposit maturity value MV = P*n + P * [n(n+1)/(2*12)] * (r/100).',
            lessonContent: 'Under GST: For intra-state sales (within same state), GST is split equally into CGST (Central GST) and SGST (State GST), where CGST = SGST = GST_rate / 2. For inter-state sales, Integrated GST (IGST = GST_rate) applies. In Banking: In a Recurring Deposit (RD) account, a fixed sum P is deposited monthly for n months at r% p.a. The total interest is I = P * [n(n+1) / (2 * 12)] * (r / 100), and Maturity Value MV = (P * n) + I.',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'explorer',
            durationMinutes: 25,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Calculate CGST, SGST, and IGST for intra-state and inter-state commercial transactions',
              'Determine maturity values and interest earned on recurring deposit banking accounts',
            ],
            practiceQuestions: [
              {
                question: 'An item priced at Rs 1,000 has a GST rate of 18%. For an intra-state sale, what are the CGST and SGST amounts?',
                options: ['CGST = Rs 90, SGST = Rs 90', 'CGST = Rs 180, SGST = Rs 0', 'CGST = Rs 0, SGST = Rs 180', 'CGST = Rs 100, SGST = Rs 80'],
                correctIndex: 0,
                hint: 'For intra-state sales, the 18% GST is shared equally between CGST (9%) and SGST (9%).',
                explanation: '18% / 2 = 9% each. 9% of Rs 1,000 = Rs 90 CGST and Rs 90 SGST.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Raj deposits Rs 500 per month in an RD account for 12 months at 10% per annum. What is the total interest earned?',
                options: ['Rs 325', 'Rs 600', 'Rs 300', 'Rs 250'],
                correctAnswer: 'Rs 325',
                marks: 3,
                explanation: 'I = P * [n(n+1)/(2*12)] * (r/100) = 500 * [12*13 / 24] * (10/100) = 500 * 6.5 * 0.1 = Rs 325.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G10-M1.1',
                bloomLevel: 'apply',
                description: 'Compute GST tax breakdown and evaluate RD maturity values according to ICSE board patterns.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 2,
        title: 'Chapter 2: Algebra – Linear Inequations & Quadratic Equations',
        description: 'Solving linear inequations in one variable and representing solutions on the real number line; solving quadratic equations by factorisation and quadratic formula.',
        officialReference: 'CISCE ICSE Class 10 Regulations and Syllabuses, Mathematics Paper, Unit 2: Algebra',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: 'CISCE-ICSE-2025-26',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g10-math-ch2-inequations',
            orderIndex: 1,
            title: 'Linear Inequations on Number Line',
            description: 'Solve algebraic inequations across integer, whole, and real replacement sets and plot intervals on a number line.',
            lessonContent: 'In linear inequations, multiplying or dividing both sides by a negative number reverses the inequality sign: e.g. -2x < 6 becomes x > -3. The solution set depends strictly on the given replacement set: Natural numbers N, Whole numbers W, Integers Z, or Real numbers R. On a real number line, an open circle indicates strict inequality (<, >), while a solid dot indicates inclusive inequality (<=, >=).',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'adventurer',
            durationMinutes: 20,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Solve compound double inequations a <= bx + c < d',
              'Graph solution sets accurately on number lines with correct hollow and solid end-nodes',
            ],
            practiceQuestions: [
              {
                question: 'If -3 <= x - 2 < 3, where x belongs to Integers (Z), what is the solution set?',
                options: ['{-1, 0, 1, 2, 3, 4}', '{-3, -2, -1, 0, 1, 2}', '{0, 1, 2, 3}', '{-1, 0, 1, 2, 3, 4, 5}'],
                correctIndex: 0,
                hint: 'Add 2 to all three parts: -3 + 2 <= x < 3 + 2 => -1 <= x < 5.',
                explanation: 'Since x is in Z and -1 <= x < 5, x can take values {-1, 0, 1, 2, 3, 4}.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'When dividing both sides of the inequation -4x <= 12 by -4, what is the resulting inequation?',
                options: ['x >= -3', 'x <= -3', 'x >= 3', 'x <= 3'],
                correctAnswer: 'x >= -3',
                marks: 2,
                explanation: 'Dividing by a negative number (-4) reverses the direction of the inequality sign from <= to >=.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G10-M2.1',
                bloomLevel: 'apply',
                description: 'Solve linear inequations and graph solution sets on real number lines.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 3,
        title: 'Chapter 3: Matrices (Order 2x2 Operations)',
        description: 'Order of matrices, row and column matrices, square and null matrices, matrix addition, subtraction, scalar multiplication, and 2x2 matrix multiplication.',
        officialReference: 'CISCE ICSE Class 10 Regulations and Syllabuses, Mathematics Paper, Unit 2: Matrices',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: 'CISCE-ICSE-2025-26',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g10-math-ch3-matrices',
            orderIndex: 1,
            title: 'Matrix Multiplication (2x2) & Identity Matrix',
            description: 'Perform row-by-column multiplication for 2x2 matrices and verify the identity property AI = IA = A.',
            lessonContent: 'A matrix of order 2x2 has 2 rows and 2 columns. Matrix multiplication AB is possible only when columns of A equal rows of B. For 2x2 matrices, multiplication follows row-by-column: entry (1,1) is row 1 of A dot column 1 of B. The 2x2 Identity Matrix is I = [[1, 0], [0, 1]]. Notice that matrix multiplication is generally not commutative: AB != BA.',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'champion',
            durationMinutes: 25,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Execute row-by-column multiplication of 2x2 numerical matrices',
              'Solve matrix equations of the form A^2 = kA + mI for scalar constants',
            ],
            practiceQuestions: [
              {
                question: 'What is the product [[2, 0], [0, 2]] * [[3], [4]]?',
                options: ['[[6], [8]]', '[[5], [6]]', '[[6, 8]]', '[[8], [6]]'],
                correctIndex: 0,
                hint: 'Multiply each row of the first matrix by the column vector: 2*3 + 0*4 and 0*3 + 2*4.',
                explanation: 'Row 1: 2*3 + 0*4 = 6. Row 2: 0*3 + 2*4 = 8. Product is [[6], [8]].',
              },
            ],
            assessmentQuestions: [
              {
                question: 'If matrix A has order 2x2 and matrix B has order 2x1, what is the order of the product matrix AB?',
                options: ['2x1', '2x2', '1x2', 'Multiplication is impossible'],
                correctAnswer: '2x1',
                marks: 2,
                explanation: '(2x2) * (2x1) has matching inner dimensions (2) and outer dimensions (2x1), resulting in a 2x1 matrix.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G10-M3.1',
                bloomLevel: 'apply',
                description: 'Compute matrix products and solve 2x2 matrix equations.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CLASS 10 ICSE — PHYSICS (Science Paper 1 - Subject Code 52)
  // CISCE Official Regulations and Syllabuses: ICSE Class X Physics
  // =========================================================================
  {
    code: 'physics',
    name: 'Class 10 Physics (ICSE Science Paper 1)',
    gradeLevel: 'grade-10',
    boardCode: 'ICSE',
    icon: '⚡',
    color: 'blue',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Force, Work, Power and Energy',
        description: 'Turning forces, moment of force (torque = F * r), couple, equilibrium, centre of gravity, circular motion, kinetic/potential energy, and conservation of energy.',
        officialReference: 'CISCE ICSE Class 10 Regulations and Syllabuses, Physics Paper 1, Section 1: Force, Work, Power and Energy',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: 'CISCE-ICSE-2025-26',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g10-phys-ch1-moments',
            orderIndex: 1,
            title: 'Moment of Force & Principle of Moments',
            description: 'Apply Torque = F * d and Principle of Moments (Sum of Anticlockwise Moments = Sum of Clockwise Moments).',
            lessonContent: 'The turning effect of a force about a pivot is called the Moment of Force or Torque. Moment = Force * Perpendicular distance of line of action from axis of rotation (tau = F * d), measured in N*m. Anticlockwise moments are conventionally positive (+); clockwise moments are negative (-). Under the Principle of Moments, a body in rotational equilibrium satisfies: Sum of Anticlockwise Moments = Sum of Clockwise Moments.',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'explorer',
            durationMinutes: 20,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Calculate moment of force given applied force and perpendicular arm distance',
              'Balance metre scales and levers using the Principle of Moments',
            ],
            practiceQuestions: [
              {
                question: 'A force of 5 N is applied perpendicular to a spanner 0.2 m long. What is the torque produced?',
                options: ['1.0 N m', '25 N m', '0.04 N m', '5.2 N m'],
                correctIndex: 0,
                hint: 'Torque = Force * Perpendicular distance = 5 * 0.2.',
                explanation: '5 N * 0.2 m = 1.0 N m.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'A uniform half-metre rule (50 cm) balances horizontally on a knife edge at 29 cm when a weight of 20 gf is suspended at one end (50 cm). What is the weight of the rule?',
                options: ['105 gf', '20 gf', '50 gf', '80 gf'],
                correctAnswer: '105 gf',
                marks: 3,
                explanation: 'The rule\'s center of gravity is at 25 cm. Distance from pivot (29 cm) to C.G. = 29 - 25 = 4 cm (anticlockwise). Distance to 20 gf weight at 50 cm = 50 - 29 = 21 cm (clockwise). By Principle of Moments: W * 4 = 20 * 21 => 4W = 420 => W = 105 gf.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G10-P1.1',
                bloomLevel: 'apply',
                description: 'Solve rotational equilibrium problems using the Principle of Moments.',
              },
            ],
          },
          {
            id: 'icse-g10-phys-ch1-machines',
            orderIndex: 2,
            title: 'Machines: Pulleys, Mechanical Advantage & Efficiency',
            description: 'Analyze single fixed, movable, and block-and-tackle pulley systems with MA, VR, and efficiency eta = MA / VR.',
            lessonContent: 'A machine allows work to be done with ease by multiplying force or changing direction. Mechanical Advantage MA = Load / Effort. Velocity Ratio VR = Distance moved by effort / Distance moved by load. Efficiency eta = Work Output / Work Input = MA / VR. For an ideal pulley system, MA = VR = n (number of pulleys). In real systems, friction and pulley weight cause efficiency to be less than 100% (eta < 1).',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'adventurer',
            durationMinutes: 25,
            prerequisites: ['icse-g10-phys-ch1-moments'],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Draw labeled schematics of block-and-tackle pulley systems',
              'Calculate Mechanical Advantage, Velocity Ratio, and Efficiency under real vs ideal friction',
            ],
            practiceQuestions: [
              {
                question: 'What is the Velocity Ratio (VR) of a block and tackle system containing 5 pulleys in total?',
                options: ['5', '2.5', '10', '1'],
                correctIndex: 0,
                hint: 'For a block and tackle system with n pulleys, the Velocity Ratio VR always equals n.',
                explanation: 'In a block and tackle system, VR equals the total number of pulleys supporting the load strings, which is 5.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'A pulley system has a Velocity Ratio of 4 and an efficiency of 75%. What effort is needed to lift a load of 300 N?',
                options: ['100 N', '75 N', '120 N', '300 N'],
                correctAnswer: '100 N',
                marks: 3,
                explanation: 'Efficiency eta = MA / VR => 0.75 = MA / 4 => MA = 3. Since MA = Load / Effort => 3 = 300 / Effort => Effort = 100 N.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G10-P1.2',
                bloomLevel: 'apply',
                description: 'Compute Mechanical Advantage, Velocity Ratio, and Efficiency for pulley systems.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 2,
        title: 'Chapter 2: Light – Refraction at Plane Surfaces & Total Internal Reflection',
        description: 'Snell\'s laws of refraction, refractive index, real and apparent depth, critical angle, and total internal reflection through 45°-45°-90° and 60°-60°-60° prisms.',
        officialReference: 'CISCE ICSE Class 10 Regulations and Syllabuses, Physics Paper 1, Section 2: Light',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: 'CISCE-ICSE-2025-26',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g10-phys-ch2-tir',
            orderIndex: 1,
            title: 'Critical Angle & Total Internal Reflection in Prisms',
            description: 'Apply conditions for Total Internal Reflection (i > C) and trace rays through right-angled isosceles prisms.',
            lessonContent: 'When light travels from an optically denser medium to a rarer medium, it bends away from the normal. The angle of incidence in the denser medium for which the angle of refraction in rarer medium is 90° is the Critical Angle C: sin(C) = 1 / mu. When angle of incidence i exceeds C, the ray reflects entirely back into the denser medium without any loss of intensity — Total Internal Reflection (TIR). Totally reflecting 45°-45°-90° prisms turn rays by 90° or 180° in periscopes and binoculars.',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'champion',
            durationMinutes: 25,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Derive relationship between refractive index and critical angle sin(C) = 1/mu',
              'Trace 90° and 180° light deviation through glass prisms using total internal reflection',
            ],
            practiceQuestions: [
              {
                question: 'What are the two essential conditions for Total Internal Reflection (TIR) to occur?',
                options: ['Light must travel from denser to rarer medium, and angle of incidence must be greater than critical angle', 'Light must travel from rarer to denser medium', 'Angle of incidence must equal 0°', 'Light must be monochromatic red only'],
                correctIndex: 0,
                hint: 'Denser to rarer + angle i > critical angle C.',
                explanation: 'TIR occurs exclusively when light moves from a denser toward a rarer medium and the incidence angle exceeds the critical angle.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'If the refractive index of glass is 1.5, what is its approximate critical angle?',
                options: ['42 degrees', '30 degrees', '45 degrees', '60 degrees'],
                correctAnswer: '42 degrees',
                marks: 2,
                explanation: 'sin(C) = 1 / 1.5 = 2/3 = 0.6667 => C is approximately 41.8° (~42°).',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G10-P2.1',
                bloomLevel: 'apply',
                description: 'Solve critical angle problems and trace ray paths in totally reflecting prisms.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 3,
        title: 'Chapter 3: Calorimetry & Latent Heat',
        description: 'Heat capacity, specific heat capacity (Q = mc*delta_T), principle of method of mixtures, and specific latent heat of fusion of ice.',
        officialReference: 'CISCE ICSE Class 10 Regulations and Syllabuses, Physics Paper 1, Section 5: Heat',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: 'CISCE-ICSE-2025-26',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g10-phys-ch3-calorimetry',
            orderIndex: 1,
            title: 'Principle of Mixtures & Latent Heat of Fusion',
            description: 'Apply Heat Lost = Heat Gained and calculate ice melting using Q = mL + mc*delta_T.',
            lessonContent: 'Specific heat capacity c is the amount of heat energy required to raise temperature of 1 kg of a substance by 1 K: Q = m * c * delta_T (for water, c = 4200 J/kg*K). Principle of Calorimetry (conservation of thermal energy): In an insulated calorimeter, Heat Lost by hot body = Heat Gained by cold body. Latent heat is energy absorbed or released during phase transition without temperature change: Q = m * L (for fusion of ice, L = 336,000 J/kg).',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'champion',
            durationMinutes: 25,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'State why water is used as an effective coolant in car radiators due to high specific heat capacity',
              'Calculate final equilibrium temperatures in calorimeter mixture experiments',
            ],
            practiceQuestions: [
              {
                question: 'How much heat is required to melt 50 g of ice at 0°C to water at 0°C? (Specific latent heat of ice = 336 J/g)',
                options: ['16,800 J', '336 J', '6,720 J', '4,200 J'],
                correctIndex: 0,
                hint: 'Q = m * L = 50 g * 336 J/g.',
                explanation: 'Q = 50 * 336 = 16,800 Joules.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Why does the climate near large oceans and coastal regions remain moderate throughout the year?',
                options: ['Water has an exceptionally high specific heat capacity (4200 J/kg K), warming and cooling slowly', 'Ocean water reflects 100% of sun rays', 'Salt creates chemical cooling', 'Ocean breezes contain ozone'],
                correctAnswer: 'Water has an exceptionally high specific heat capacity (4200 J/kg K), warming and cooling slowly',
                marks: 2,
                explanation: 'Due to water\'s very high specific heat capacity, large ocean bodies absorb and release immense heat with minimal temperature change, tempering coastal climates.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G10-P3.1',
                bloomLevel: 'apply',
                description: 'Solve thermal energy exchange problems using calorimetry and latent heat equations.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CLASS 10 ICSE — CHEMISTRY (Science Paper 2 - Subject Code 52)
  // CISCE Official Regulations and Syllabuses: ICSE Class X Chemistry
  // =========================================================================
  {
    code: 'chemistry',
    name: 'Class 10 Chemistry (ICSE Science Paper 2)',
    gradeLevel: 'grade-10',
    boardCode: 'ICSE',
    icon: '🧪',
    color: 'amber',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Periodic Properties and Variations',
        description: 'Periodic table trends: atomic size, metallic/non-metallic character, ionization potential, electron affinity, and electronegativity down groups and across periods.',
        officialReference: 'CISCE ICSE Class 10 Regulations and Syllabuses, Chemistry Paper 2, Unit 1: Periodic Properties',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: 'CISCE-ICSE-2025-26',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g10-chem-ch1-periodic-variations',
            orderIndex: 1,
            title: 'Ionization Potential & Electron Affinity Trends',
            description: 'Analyze energy requirements for removing and adding electrons across periods and groups.',
            lessonContent: 'Ionization Potential (IP) is the energy required to remove the most loosely bound valence electron from an isolated gaseous atom: M(g) + IE -> M+(g) + e-. It increases across a period due to increasing effective nuclear charge and smaller atomic radius, and decreases down a group. Electron Affinity (EA) is energy released when an electron is added to an isolated gaseous atom. Electronegativity is the tendency of an atom in a molecule to attract shared electron pairs towards itself.',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'explorer',
            durationMinutes: 20,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Define Ionization Potential, Electron Affinity, and Electronegativity',
              'Explain periodic trend variations using effective nuclear charge and screening effect',
            ],
            practiceQuestions: [
              {
                question: 'Which of the following halogens has the highest electron affinity in Group 17?',
                options: ['Chlorine (Cl)', 'Fluorine (F)', 'Bromine (Br)', 'Iodine (I)'],
                correctIndex: 0,
                hint: 'Chlorine has higher electron affinity than fluorine due to lower inter-electronic repulsion in its 3p subshell.',
                explanation: 'Although fluorine has higher electronegativity, compact 2p repulsions lower its electron affinity slightly below chlorine (Cl = 349 kJ/mol).',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Across a period from left to right in the Periodic Table, how does the metallic character of elements vary?',
                options: ['Metallic character decreases and non-metallic character increases', 'Metallic character increases', 'Remains strictly unchanged', 'Fluctuates randomly'],
                correctAnswer: 'Metallic character decreases and non-metallic character increases',
                marks: 2,
                explanation: 'As nuclear charge rises and atomic size shrinks, atoms hold electrons tighter and lose electrons with greater difficulty, diminishing metallic behavior.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G10-C1.1',
                bloomLevel: 'analyze',
                description: 'Correlate periodic trends with atomic structure and effective nuclear charge.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 2,
        title: 'Chapter 2: Chemical Bonding (Coordinate Covalent Bonds)',
        description: 'Electrovalent, covalent, and coordinate (dative) bonds, with detailed orbital electron dot structures of Hydronium (H3O+) and Ammonium (NH4+) ions.',
        officialReference: 'CISCE ICSE Class 10 Regulations and Syllabuses, Chemistry Paper 2, Unit 2: Chemical Bonding',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: 'CISCE-ICSE-2025-26',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g10-chem-ch2-coordinate-bond',
            orderIndex: 1,
            title: 'Coordinate Bonding in H3O+ and NH4+ Ions',
            description: 'Understand lone pair donation in forming coordinate covalent bonds in hydronium and ammonium ions.',
            lessonContent: 'A Coordinate (or Dative) Bond is a type of covalent bond where both shared electrons are provided by one atom alone (the donor) to an electron-deficient species (the acceptor). For example, ammonia (NH3) has a lone pair on nitrogen. When an H+ ion approaches, nitrogen donates its lone pair to form the ammonium ion (NH4+), which contains 3 normal covalent bonds and 1 coordinate bond. Similarly, water (H2O) donates a lone pair to H+ to form the hydronium ion (H3O+).',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'adventurer',
            durationMinutes: 20,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Draw electron dot diagrams for NH4+, H3O+, and carbon monoxide',
              'Identify compounds exhibiting electrovalent, covalent, and coordinate bonds simultaneously',
            ],
            practiceQuestions: [
              {
                question: 'How many covalent bonds and coordinate bonds are present in an ammonium ion (NH4+)?',
                options: ['3 covalent bonds and 1 coordinate bond', '4 coordinate bonds', '2 covalent and 2 coordinate bonds', '4 ionic bonds'],
                correctIndex: 0,
                hint: 'Nitrogen forms 3 normal single covalent bonds with H and donates its lone pair to the 4th H+.',
                explanation: 'In NH4+, three N-H bonds are normal covalent and one is a dative/coordinate bond from the nitrogen lone pair.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which of the following compounds contains all three types of bonds: ionic, covalent, and coordinate?',
                options: ['Ammonium chloride (NH4Cl)', 'Water (H2O)', 'Sodium chloride (NaCl)', 'Methane (CH4)'],
                correctAnswer: 'Ammonium chloride (NH4Cl)',
                marks: 2,
                explanation: 'In NH4Cl: Covalent and coordinate bonds exist inside the NH4+ cation, while an ionic bond binds NH4+ and Cl-.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G10-C2.1',
                bloomLevel: 'understand',
                description: 'Explain coordinate covalent bonding mechanisms and identify multi-bond compounds.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 3,
        title: 'Chapter 3: Mole Concept and Stoichiometry',
        description: 'Gay-Lussac\'s Law of Combining Volumes, Avogadro\'s Law, mole calculations, empirical and molecular formulas, and stoichiometric mass-volume calculations.',
        officialReference: 'CISCE ICSE Class 10 Regulations and Syllabuses, Chemistry Paper 2, Unit 5: Mole Concept',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: 'CISCE-ICSE-2025-26',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g10-chem-ch3-mole-concept',
            orderIndex: 1,
            title: 'Gay-Lussac\'s Law & Empirical Formula Calculations',
            description: 'Solve gas volume ratios using Gay-Lussac\'s Law and deduce molecular formulas from percentage compositions.',
            lessonContent: 'Gay-Lussac\'s Law states that when gases react, they do so in volumes which bear a simple whole number ratio to one another and to products (if gaseous) under identical temperature and pressure. Avogadro\'s Law: Equal volumes of all gases under identical conditions contain equal numbers of molecules (1 mole of any gas at STP occupies 22.4 litres). Empirical formula shows the simplest whole-number ratio of atoms; Molecular formula = (Empirical formula)_n, where n = Molecular Weight / Empirical Formula Weight.',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'champion',
            durationMinutes: 25,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Solve reacting gas volume stoichiometry using Gay-Lussac coefficients',
              'Derive empirical and molecular formulas from elemental percentage data and vapor density',
            ],
            practiceQuestions: [
              {
                question: 'What volume of oxygen at STP is required to burn completely 200 cm^3 of acetylene (C2H2)? (Reaction: 2C2H2 + 5O2 -> 4CO2 + 2H2O)',
                options: ['500 cm^3', '200 cm^3', '400 cm^3', '1000 cm^3'],
                correctIndex: 0,
                hint: 'Volume ratio from balanced equation: 2 volumes C2H2 require 5 volumes O2.',
                explanation: 'By Gay-Lussac\'s Law: Volume of O2 = 200 * (5/2) = 500 cm^3.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'If the vapor density of an organic compound is 30 and its empirical formula is CH2O, what is its molecular formula? (C=12, H=1, O=16)',
                options: ['C2H4O2 (Acetic acid)', 'CH2O (Formaldehyde)', 'C3H6O3', 'C6H12O6'],
                correctAnswer: 'C2H4O2 (Acetic acid)',
                marks: 3,
                explanation: 'Molecular Mass = 2 * Vapor Density = 2 * 30 = 60. Empirical Formula Mass (CH2O) = 12 + 2(1) + 16 = 30. n = 60 / 30 = 2. Molecular Formula = (CH2O)_2 = C2H4O2.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G10-C3.1',
                bloomLevel: 'apply',
                description: 'Perform stoichiometric calculations involving gas volumes, mole relationships, and molecular formulas.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CLASS 10 ICSE — BIOLOGY (Science Paper 3 - Subject Code 52)
  // CISCE Official Regulations and Syllabuses: ICSE Class X Biology
  // =========================================================================
  {
    code: 'biology',
    name: 'Class 10 Biology (ICSE Science Paper 3)',
    gradeLevel: 'grade-10',
    boardCode: 'ICSE',
    icon: '🧬',
    color: 'emerald',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Basic Biology – Cell Cycle, Mitosis & Genetics',
        description: 'Stages of cell division (interphase, prophase, metaphase, anaphase, telophase), chromosome structure, DNA double helix, and Mendel\'s laws of inheritance.',
        officialReference: 'CISCE ICSE Class 10 Regulations and Syllabuses, Biology Paper 3, Unit 1: Basic Biology',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: 'CISCE-ICSE-2025-26',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g10-bio-ch1-mitosis-genetics',
            orderIndex: 1,
            title: 'Mitosis Stages & Mendel\'s Monohybrid Cross',
            description: 'Identify mitotic phases under microscope and construct Punnett squares for Mendel\'s 3:1 phenotypic ratios.',
            lessonContent: 'Mitosis produces two genetically identical diploid daughter cells for growth and repair: (1) Prophase: chromatin condenses into duplicated chromosomes; nuclear membrane vanishes. (2) Metaphase: chromosomes align along equatorial plate attached by spindle fibers at the centromere. (3) Anaphase: sister chromatids split and migrate to opposite poles. (4) Telophase: nuclear envelopes reform. In genetics, Mendel\'s Law of Segregation states that allele pairs separate during gamete formation, yielding a 3:1 phenotypic and 1:2:1 genotypic ratio in F2 monohybrid generation.',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'explorer',
            durationMinutes: 20,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Differentiate chromosome arrangement in metaphase vs anaphase from diagrams',
              'Determine genotypic and phenotypic ratios in monohybrid genetic crosses using Punnett squares',
            ],
            practiceQuestions: [
              {
                question: 'During which stage of mitosis do sister chromatids pull apart and move toward opposite spindle poles?',
                options: ['Anaphase', 'Metaphase', 'Prophase', 'Telophase'],
                correctIndex: 0,
                hint: 'Centromeres split and daughter chromosomes move "apart".',
                explanation: 'During anaphase, centromeres divide and spindle fibers pull sister chromatids to opposite poles.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'In a monohybrid cross between two heterozygous tall pea plants (Tt x Tt), what proportion of offspring will be dwarf (tt)?',
                options: ['25% (1 in 4)', '50% (1 in 2)', '75% (3 in 4)', '0%'],
                correctAnswer: '25% (1 in 4)',
                marks: 2,
                explanation: 'Punnett square yields TT (25%), Tt (50%), and tt (25%). Homozygous recessive dwarf phenotype represents 1/4 or 25%.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G10-B1.1',
                bloomLevel: 'apply',
                description: 'Identify mitotic cell division stages and predict Mendelian genetic inheritance ratios.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 2,
        title: 'Chapter 2: Plant Physiology – Absorption by Roots & Transpiration',
        description: 'Diffusion, osmosis, imbibition, turgor pressure, wall pressure, plasmolysis, root hair structure, and transpiration pull.',
        officialReference: 'CISCE ICSE Class 10 Regulations and Syllabuses, Biology Paper 3, Unit 2: Plant Physiology',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: 'CISCE-ICSE-2025-26',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g10-bio-ch2-osmosis-transpiration',
            orderIndex: 1,
            title: 'Osmosis, Turgidity & Transpiration Pull',
            description: 'Differentiate endosmosis from exosmosis, explain plasmolysis, and understand stomatal transpiration.',
            lessonContent: 'Osmosis is the diffusion of water molecules across a semi-permeable membrane from a dilute solution (higher water potential) to a concentrated solution. In a hypotonic solution, endosmosis occurs, creating Turgor Pressure (TP) against the cell wall, providing mechanical stiffness to herbaceous stems. In a hypertonic solution, exosmosis causes Plasmolysis (shrinkage of protoplasm away from cell wall). Transpiration is the loss of water vapor from aerial plant parts, generating suction force (transpiration pull) that drives the ascent of sap through xylem vessels.',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'adventurer',
            durationMinutes: 20,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Explain how root hairs absorb soil water through osmosis',
              'Illustrate plasmolysis and deplasmolysis in plant cells under hypertonic vs hypotonic solutions',
            ],
            practiceQuestions: [
              {
                question: 'What happens to a fresh plant cell when placed in a hypertonic (concentrated salt) solution?',
                options: ['Plasmolysis occurs as water leaves the cell by exosmosis', 'The cell bursts due to endosmosis', 'The cell becomes highly turgid', 'No change occurs'],
                correctIndex: 0,
                hint: 'Water moves from higher water concentration inside the cell out into the salty solution.',
                explanation: 'Water moves out by exosmosis, causing the protoplast to shrink away from the cell wall (plasmolysis).',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which instrument is commonly used in laboratory experiments to measure the rate of water intake during transpiration?',
                options: ['Ganong\'s Potometer', 'Sphygmomanometer', 'Barometer', 'Hydrometer'],
                correctAnswer: 'Ganong\'s Potometer',
                marks: 2,
                explanation: 'Ganong\'s potometer measures the rate of water absorption by a cut leafy twig as an index of transpiration rate.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G10-B2.1',
                bloomLevel: 'understand',
                description: 'Explain water absorption mechanisms, osmotic dynamics, and transpiration in vascular plants.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 3,
        title: 'Chapter 3: Human Anatomy – Circulatory and Excretory Systems',
        description: 'Double circulation, structure of human heart, cardiac cycle, blood vessels (arteries, veins, capillaries), and nephron ultrafiltration.',
        officialReference: 'CISCE ICSE Class 10 Regulations and Syllabuses, Biology Paper 3, Unit 3: Human Anatomy and Physiology',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: 'CISCE-ICSE-2025-26',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g10-bio-ch3-circulation-excretion',
            orderIndex: 1,
            title: 'Heart Anatomy, Double Circulation & Nephron Function',
            description: 'Trace pulmonary and systemic circulations and explain ultrafiltration and selective reabsorption in Bowman\'s capsule.',
            lessonContent: 'The human heart is a 4-chambered muscular pump: right atrium/ventricle pump deoxygenated blood to lungs (pulmonary circuit), while left atrium/ventricle pump oxygenated blood to the body tissues (systemic circuit) — this separation prevents mixing of oxygenated and deoxygenated blood. In excretion, kidneys filter metabolic nitrogenous wastes (urea). Each kidney contains approximately 1 million nephrons. In Bowman\'s capsule, high hydrostatic pressure forces water and solutes out of glomerulus capillaries (ultrafiltration); essential glucose and water are subsequently reabsorbed along the renal tubule.',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'champion',
            durationMinutes: 25,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Trace blood flow through cardiac chambers, tricuspid/bicuspid valves, and major vessels',
              'Explain the three stages of urine formation: ultrafiltration, selective reabsorption, and tubular secretion',
            ],
            practiceQuestions: [
              {
                question: 'Which blood vessel carries oxygenated blood from the lungs into the left atrium of the heart?',
                options: ['Pulmonary vein', 'Pulmonary artery', 'Vena cava', 'Aorta'],
                correctIndex: 0,
                hint: 'Most veins carry deoxygenated blood, but the pulmonary vein is the unique exception carrying oxygenated blood.',
                explanation: 'Pulmonary veins carry freshly oxygenated blood from the lungs directly into the heart\'s left atrium.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Why does blood entering the glomerulus experience unusually high hydrostatic pressure?',
                options: ['The afferent arteriole is wider in diameter than the narrower efferent arteriole', 'The heart beats faster near the kidney', 'Urine pushes blood back', 'Renal veins lack valves'],
                correctAnswer: 'The afferent arteriole is wider in diameter than the narrower efferent arteriole',
                marks: 2,
                explanation: 'The difference in diameter between the wider afferent arteriole and narrower efferent arteriole creates high filtration pressure in glomerular capillaries.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G10-B3.1',
                bloomLevel: 'analyze',
                description: 'Explain cardiac double circulation pathways and renal nephron filtration mechanisms.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CLASS 9 ICSE — SEPARATE SUBJECT TRACKS (Math, Physics, Chemistry, Biology)
  // CISCE Official Regulations and Syllabuses: ICSE Class IX
  // =========================================================================
  {
    code: 'math',
    name: 'Class 9 Mathematics (ICSE / CISCE)',
    gradeLevel: 'grade-9',
    boardCode: 'ICSE',
    icon: '📐',
    color: 'indigo',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Rational and Irrational Numbers & Compound Interest',
        description: 'Surds rationalisation, proofs of irrationality, and compound interest using annual/semi-annual formulas A = P(1 + r/100)^n.',
        officialReference: 'CISCE ICSE Class 9 Regulations and Syllabuses, Mathematics Paper',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: 'CISCE-ICSE-2025-26',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g9-math-ch1-compound-interest',
            orderIndex: 1,
            title: 'Compound Interest Computations',
            description: 'Calculate compound interest without formula (year by year) and using A = P(1 + r/100)^n.',
            lessonContent: 'Compound Interest (CI) is interest computed on the accumulated principal amount from previous periods. In Class 9 ICSE, students learn both the step-by-step method (calculating SI for each year and adding it to principal) and the formula method: Amount A = P * (1 + r/100)^n, and CI = A - P. When compounded half-yearly, rate becomes r/2 and period becomes 2n.',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'explorer',
            durationMinutes: 20,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Calculate compound interest year-by-year and using formula',
              'Adjust rate and compounding periods for semi-annual terms',
            ],
            practiceQuestions: [
              {
                question: 'Find the compound interest on Rs 10,000 for 2 years at 10% per annum compounded annually.',
                options: ['Rs 2,100', 'Rs 2,000', 'Rs 1,000', 'Rs 12,100'],
                correctIndex: 0,
                hint: 'Year 1: 10% of 10,000 = 1,000 => P2 = 11,000. Year 2: 10% of 11,000 = 1,100. Total CI = 1,000 + 1,100.',
                explanation: 'A = 10,000 * (1.1)^2 = 12,100. CI = 12,100 - 10,000 = Rs 2,100.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is the principal if compound interest at 5% p.a. for 2 years compounded annually is Rs 820?',
                options: ['Rs 8,000', 'Rs 8,200', 'Rs 10,000', 'Rs 7,500'],
                correctAnswer: 'Rs 8,000',
                marks: 3,
                explanation: 'A = P(1 + 5/100)^2 = P(21/20)^2 = 441P/400. CI = 441P/400 - P = 41P/400 = 820 => P = 820 * 400 / 41 = Rs 8,000.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G9-M1.1',
                bloomLevel: 'apply',
                description: 'Solve annual and semi-annual compound interest problems.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'physics',
    name: 'Class 9 Physics (ICSE Science Paper 1)',
    gradeLevel: 'grade-9',
    boardCode: 'ICSE',
    icon: '⚡',
    color: 'blue',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Measurements & Simple Pendulum',
        description: 'Vernier callipers, screw gauge, least count, zero error, and time period of simple pendulum T = 2*pi*sqrt(l/g).',
        officialReference: 'CISCE ICSE Class 9 Regulations and Syllabuses, Physics Paper 1, Unit 1: Measurements',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: 'CISCE-ICSE-2025-26',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g9-phys-ch1-pendulum-measurements',
            orderIndex: 1,
            title: 'Simple Pendulum & Vernier Least Count',
            description: 'Calculate least count of instruments and investigate factors affecting pendulum period T = 2*pi*sqrt(l/g).',
            lessonContent: 'Least Count (LC) is the smallest value that can be measured directly by an instrument: For Vernier calliper, LC = 1 MSD - 1 VSD. For screw gauge, LC = Pitch / Number of circular scale divisions. A simple pendulum executes periodic oscillatory motion: Time period T = 2*pi*sqrt(l/g), where l is effective length and g is acceleration due to gravity. The period is independent of bob mass and amplitude (for small swings), but proportional to sqrt(l). A seconds pendulum has a time period of exactly 2 seconds.',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'explorer',
            durationMinutes: 20,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Calculate least count and corrected readings with positive/negative zero errors',
              'Explain laws of simple pendulum and plot T^2 vs l straight line graphs',
            ],
            practiceQuestions: [
              {
                question: 'What is the time period of a "seconds pendulum"?',
                options: ['2 seconds', '1 second', '0.5 second', '4 seconds'],
                correctIndex: 0,
                hint: 'A seconds pendulum takes 1 second for each swing (half oscillation), so 1 complete oscillation takes 2 seconds.',
                explanation: 'A seconds pendulum is defined as having a complete time period T of exactly 2.0 seconds (frequency 0.5 Hz).',
              },
            ],
            assessmentQuestions: [
              {
                question: 'If the length of a simple pendulum is quadrupled (multiplied by 4), what happens to its time period?',
                options: ['Time period doubles', 'Time period quadruples', 'Time period is halved', 'Time period remains unchanged'],
                correctAnswer: 'Time period doubles',
                marks: 2,
                explanation: 'Since T is proportional to sqrt(l), quadrupling length gives T_new = sqrt(4)*T = 2T.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G9-P1.1',
                bloomLevel: 'apply',
                description: 'Determine measurement least count and evaluate simple pendulum oscillation parameters.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'chemistry',
    name: 'Class 9 Chemistry (ICSE Science Paper 2)',
    gradeLevel: 'grade-9',
    boardCode: 'ICSE',
    icon: '🧪',
    color: 'amber',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Gas Laws (Boyle\'s Law & Charles\' Law)',
        description: 'Behavior of gases, Boyle\'s Law (P1V1 = P2V2), Charles\' Law (V1/T1 = V2/T2), Kelvin absolute temperature scale, and gas equation P1V1/T1 = P2V2/T2.',
        officialReference: 'CISCE ICSE Class 9 Regulations and Syllabuses, Chemistry Paper 2, Unit 2: Gas Laws',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: 'CISCE-ICSE-2025-26',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g9-chem-ch1-gas-laws',
            orderIndex: 1,
            title: 'Boyle\'s Law, Charles\' Law & Combined Gas Equation',
            description: 'Apply P1V1/T1 = P2V2/T2 using absolute temperature in Kelvin (T = t + 273).',
            lessonContent: 'Boyle\'s Law: At constant temperature, the volume of a given mass of dry gas is inversely proportional to its pressure: P1*V1 = P2*V2. Charles\' Law: At constant pressure, the volume of a dry gas is directly proportional to its absolute temperature in Kelvin: V1/T1 = V2/T2. Combining both yields the Combined Gas Equation: (P1 * V1) / T1 = (P2 * V2) / T2. Absolute zero (-273°C or 0 K) is the theoretical temperature at which molecular motion ceases and ideal gas volume becomes zero.',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'adventurer',
            durationMinutes: 20,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Convert temperatures between Celsius and Kelvin scales',
              'Solve pressure, volume, and temperature numericals using the combined gas equation',
            ],
            practiceQuestions: [
              {
                question: 'If a gas occupies 100 cm^3 at 1 atm pressure, what volume will it occupy at 2 atm pressure at constant temperature?',
                options: ['50 cm^3', '200 cm^3', '100 cm^3', '25 cm^3'],
                correctIndex: 0,
                hint: 'By Boyle\'s Law: P1*V1 = P2*V2 => 1 * 100 = 2 * V2.',
                explanation: 'V2 = 100 / 2 = 50 cm^3.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is the value of Absolute Zero on the Celsius scale?',
                options: ['-273°C', '0°C', '100°C', '-100°C'],
                correctAnswer: '-273°C',
                marks: 1,
                explanation: '0 Kelvin corresponds to -273.15°C (~ -273°C), the lowest theoretically attainable temperature.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G9-C1.1',
                bloomLevel: 'apply',
                description: 'Solve gas law problems using Boyle\'s, Charles\', and combined gas equations.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'biology',
    name: 'Class 9 Biology (ICSE Science Paper 3)',
    gradeLevel: 'grade-9',
    boardCode: 'ICSE',
    icon: '🧬',
    color: 'emerald',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Cell – The Unit of Life & Tissues',
        description: 'Plant and animal cell organelles (nucleus, mitochondria, endoplasmic reticulum, chloroplast, vacuoles) and plant/animal tissues.',
        officialReference: 'CISCE ICSE Class 9 Regulations and Syllabuses, Biology Paper 3, Unit 1: Basic Biology',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: 'CISCE-ICSE-2025-26',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g9-bio-ch1-cell-tissues',
            orderIndex: 1,
            title: 'Cell Organelles & Plant vs Animal Tissues',
            description: 'Compare mitochondria, plastids, ribosomes, and meristematic vs permanent plant tissues.',
            lessonContent: 'The cell is the basic structural and functional unit of life. Key organelles include: Mitochondria (powerhouses generating ATP through cellular respiration), Ribosomes (protein synthesis factories), and Chloroplasts (site of photosynthesis in plants). Plant cells are bounded by a rigid cellulose cell wall and contain large central vacuoles, whereas animal cells have only a plasma membrane and small vacuoles. Plant tissues divide into Meristematic (actively dividing) and Permanent (parenchyma, collenchyma, sclerenchyma, and vascular xylem/phloem).',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'explorer',
            durationMinutes: 20,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Differentiate plant from animal cell structures under light and electron microscopy',
              'Relate functions of xylem (water transport) and phloem (food translocation) to their anatomical structures',
            ],
            practiceQuestions: [
              {
                question: 'Which cell organelle is known as the "powerhouse of the cell" for synthesizing ATP?',
                options: ['Mitochondria', 'Golgi apparatus', 'Ribosome', 'Lysosome'],
                correctIndex: 0,
                hint: 'It carries out cellular respiration and produces energy currency ATP.',
                explanation: 'Mitochondria generate cellular energy in the form of ATP via the Krebs cycle and oxidative phosphorylation.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which complex permanent plant tissue is responsible for conducting water and dissolved minerals upward from roots to leaves?',
                options: ['Xylem', 'Phloem', 'Parenchyma', 'Collenchyma'],
                correctAnswer: 'Xylem',
                marks: 1,
                explanation: 'Xylem vessels and tracheids form hollow tubular pathways transporting water and dissolved soil minerals upward.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G9-B1.1',
                bloomLevel: 'understand',
                description: 'Compare cell organelle functions and specialized plant and animal tissue types.',
              },
            ],
          },
        ],
      },
    ],
  },
];
