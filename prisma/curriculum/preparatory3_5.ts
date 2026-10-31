import { SubjectSeedData } from './types';

export const PREPARATORY_3_5_CURRICULUM: SubjectSeedData[] = [
  // =========================================================================
  // CLASS 3 (GRADE 3)
  // =========================================================================
  // 1. Class 3 Mathematics: NCERT Math-Magic
  {
    code: 'math',
    name: 'Class 3 Mathematics (NCERT Math-Magic)',
    gradeLevel: 'grade-3',
    boardCode: 'CBSE',
    icon: '📐',
    color: 'amber',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Where to Look From (Perspectives & Symmetry)',
        description: 'Viewing objects from top, front, and side angles, line symmetry, and dot grid drawing.',
        officialReference: 'NCERT Class 3 Math-Magic, Chapter 1: Where to Look From',
        sourceProvenance: 'VERIFIED_NCERT',
        lessons: [
          {
            id: 'cbse-g3-math-ch1-perspectives',
            orderIndex: 1,
            title: 'Top, Front, and Side Perspectives',
            description: 'Explore how common objects look completely different depending on your viewing angle.',
            lessonContent: 'Have you ever looked at a car from a high balcony? From above, it looks like a simple rectangle with wheels hidden underneath! But from the side, you see the doors and windows. In this lesson, we practice drawing the Top View, Front View, and Side View of tables, staircases, and teapots.',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Differentiate top, front, and side views of 3D objects',
              'Sketch 2D perspective representations of common classroom items',
            ],
            practiceQuestions: [
              {
                question: 'When looking at a cup from directly above, what shape do you see?',
                options: ['A circle with a small handle loop', 'A tall rectangle', 'A triangle', 'A star'],
                correctIndex: 0,
                hint: 'Look straight down into the cup rim!',
                explanation: 'From directly above, the circular rim and the small projecting handle are visible.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which view of a staircase shows a series of ascending step lines?',
                options: ['Side view', 'Top view', 'Bottom view', 'Inside view'],
                correctAnswer: 'Side view',
                marks: 1,
                explanation: 'The side view clearly reveals the zig-zag rising profile of staircase steps.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G3-M1.1',
                bloomLevel: 'understand',
                description: 'Identify vantage perspectives (top, front, side) of spatial figures.',
              },
            ],
          },
          {
            id: 'cbse-g3-math-ch1-symmetry',
            orderIndex: 2,
            title: 'Mirror Halves & Symmetrical Patterns',
            description: 'Discover lines of symmetry where one half perfectly reflects the other.',
            lessonContent: 'Imagine folding a paper butterfly down the middle: the left wing matches the right wing dot for dot! The dividing line is called a Line of Symmetry. If you place a mirror on this line, the reflection completes the full picture.',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'adventurer',
            durationMinutes: 15,
            prerequisites: ['cbse-g3-math-ch1-perspectives'],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Identify bilateral symmetry in geometric shapes and natural objects',
              'Draw the missing half of a symmetrical figure across a fold line',
            ],
            practiceQuestions: [
              {
                question: 'Which alphabet letter has a vertical line of symmetry?',
                options: ['Letter A', 'Letter F', 'Letter P', 'Letter J'],
                correctIndex: 0,
                hint: 'Divide the letter down the middle: both sides look identical!',
                explanation: 'Letter A can be folded vertically down the center into two identical halves.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'How many lines of symmetry does a regular square have?',
                options: ['1', '2', '4', '8'],
                correctAnswer: '4',
                marks: 1,
                explanation: 'A square has 4 lines of symmetry: 2 through the opposite midpoints and 2 along diagonals.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G3-M1.2',
                bloomLevel: 'apply',
                description: 'Construct symmetrical figures using mirror line reflection.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 2,
        title: 'Chapter 2: Fun with Numbers (Hundreds & Place Value)',
        description: 'Counting in 10s and 50s, 3-digit number notation, and cricket match centuries.',
        officialReference: 'NCERT Class 3 Math-Magic, Chapter 2: Fun with Numbers',
        sourceProvenance: 'VERIFIED_NCERT',
        lessons: [
          {
            id: 'cbse-g3-math-ch2-centuries',
            orderIndex: 1,
            title: 'The Century Chase: Numbers Beyond 100',
            description: 'Master 3-digit place values (Hundreds, Tens, Ones) through cricket match scores.',
            lessonContent: 'In cricket, when a batter scores 100 runs, it is celebrated as a Century! If a batter scores 128 runs, that is: 1 Hundred (100) + 2 Tens (20) + 8 Ones (8) = 128! Let us explore how 3-digit numbers are built and compared.',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'adventurer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Read, write, and order 3-digit numbers up to 999',
              'Decompose 3-digit numbers into Hundreds, Tens, and Ones',
            ],
            practiceQuestions: [
              {
                question: 'A batter is on 96 runs. How many more runs are needed to complete a Century (100)?',
                options: ['2', '3', '4', '6'],
                correctIndex: 2,
                hint: 'Count from 96 to 100: 97, 98, 99, 100!',
                explanation: '100 - 96 = 4 runs needed for a century.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is the place value of the digit 7 in the number 742?',
                options: ['7', '70', '700', '7000'],
                correctAnswer: '700',
                marks: 1,
                explanation: 'In 742, 7 is in the hundreds place, representing 700.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G3-M2.1',
                bloomLevel: 'apply',
                description: 'Calculate place value and face value of digits in 3-digit numbers.',
              },
            ],
          },
        ],
      },
    ],
  },

  // 2. Class 3 Environmental Studies: NCERT Looking Around
  {
    code: 'science',
    name: 'Class 3 Environmental Studies (Looking Around)',
    gradeLevel: 'grade-3',
    boardCode: 'CBSE',
    icon: '🐾',
    color: 'teal',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Poonam\'s Day Out (Animal Diversity)',
        description: 'Observing animal habitats, locomotion (walking, flying, crawling, hopping), and sounds.',
        officialReference: 'NCERT Class 3 Looking Around, Chapter 1: Poonam\'s Day Out',
        sourceProvenance: 'VERIFIED_NCERT',
        lessons: [
          {
            id: 'cbse-g3-evs-ch1-poonams-day-out',
            orderIndex: 1,
            title: 'Hoppers, Crawlers, and Flyers: Animal Safari',
            description: 'Observe different creatures resting on trees, swimming in ponds, and walking on grass.',
            lessonContent: 'Poonam was lying under a neem tree and looked up. She saw pigeons, squirrels, crows, monkeys, butterflies, and ants! Animals move in fascinating ways: birds fly with feathered wings, snakes crawl on their bellies, frogs leap with strong back legs, and fish swim with fins!',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Classify animals based on their modes of movement and habitats',
              'Identify distinctive animal sounds and physical features',
            ],
            practiceQuestions: [
              {
                question: 'Which of these animals moves by hopping on strong hind legs?',
                options: ['Earthworm', 'Frog', 'Crocodile', 'Cow'],
                correctIndex: 1,
                hint: 'It can hop on land and swim in pond water!',
                explanation: 'Frogs have elongated, muscular hind legs adapted for hopping.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Where do squirrels and woodpeckers primarily spend their active day?',
                options: ['Deep under sea water', 'On tree trunks and branches', 'In snow tunnels', 'Under desert rocks'],
                correctAnswer: 'On tree trunks and branches',
                marks: 1,
                explanation: 'Squirrels and woodpeckers are arboreal creatures adapted to life on trees.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G3-E1.1',
                bloomLevel: 'understand',
                description: 'Categorize living creatures by habitat and physical locomotion.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CLASS 4 (GRADE 4)
  // =========================================================================
  // 3. Class 4 Mathematics: NCERT Math-Magic
  {
    code: 'math',
    name: 'Mathematics (NCERT Math-Magic)',
    gradeLevel: 'grade-4',
    boardCode: 'CBSE',
    icon: '🍕',
    color: 'amber',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Building with Bricks',
        description: 'Brick patterns, wall arches, circular floor designs, and 3D architectural symmetry.',
        officialReference: 'NCERT Class 4 Math-Magic, Chapter 1: Building with Bricks',
        sourceProvenance: 'VERIFIED_NCERT',
        lessons: [
          {
            id: 'cbse-g4-math-ch1-brick-patterns',
            orderIndex: 1,
            title: 'Arches, Jharokhas & Wall Geometry',
            description: 'Explore the geometric faces of a brick and how master masons construct strong brick arches.',
            lessonContent: 'Look at a single red building brick! It has 6 rectangular faces, 12 straight edges, and 8 sharp corners (vertices). When masons in Murshidabad built the Jagriti School, they laid bricks in herringbone, basketweave, and circular patterns. A curved brick arch holds great weight without collapsing!',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'adventurer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Identify the geometric properties of a cuboid (faces, edges, vertices)',
              'Analyze repeating brick bonds and decorative arches in architecture',
            ],
            practiceQuestions: [
              {
                question: 'How many flat rectangular faces does a standard brick have?',
                options: ['4', '6', '8', '12'],
                correctIndex: 1,
                hint: 'Top, bottom, front, back, and two ends!',
                explanation: 'A cuboid brick has exactly 6 rectangular faces.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is the curved architectural brick opening often seen in historical monuments called?',
                options: ['An arch', 'A pyramid', 'A cylinder', 'A sphere'],
                correctAnswer: 'An arch',
                marks: 1,
                explanation: 'An arch is a curved symmetrical structure spanning an opening and supporting weight.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G4-M1.1',
                bloomLevel: 'analyze',
                description: 'Examine 3D spatial properties of rectangular cuboids and architectural tessellations.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 4,
        title: 'Chapter 4: Parts and Wholes',
        description: 'Equal sharing, fractional parts of a whole, numerators, denominators, and real-world fractions.',
        officialReference: 'NCERT Class 4 Math-Magic, Chapter 4: Parts and Wholes',
        sourceProvenance: 'VERIFIED_NCERT',
        lessons: [
          {
            id: 'cbse-g4-math-ch4-fractions', // PRESERVED STABLE ID
            orderIndex: 1,
            title: 'Fraction Pizza Slices & Equal Shares',
            description: 'Explore halves, quarters, and thirds by slicing virtual pizzas and sharing evenly.',
            lessonContent: 'When we cut a whole pizza into 4 equal slices, each slice is 1 out of 4 pieces, written as 1/4 (one-fourth or one-quarter). The top number (Numerator) tells how many slices you take. The bottom number (Denominator) tells how many equal pieces make up the whole unit.',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'adventurer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Understand that a fraction denotes equal parts of a single whole unit',
              'Identify 1/2, 1/3, and 1/4 using geometric and circular area models',
            ],
            practiceQuestions: [
              {
                question: 'If you eat 3 slices of an 8-slice whole cake, what fraction did you eat?',
                options: ['3/8', '8/3', '5/8', '1/3'],
                correctIndex: 0,
                hint: 'Parts eaten goes on top, total parts goes on bottom!',
                explanation: '3 slices out of 8 total slices is written as 3/8.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'In the fraction 2/5, what is the denominator?',
                options: ['2', '5', '7', '3'],
                correctAnswer: '5',
                marks: 1,
                explanation: 'The denominator is the bottom number indicating total equal parts.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G4-M4.1',
                bloomLevel: 'understand',
                description: 'Define numerator as parts taken and denominator as total equal pieces.',
              },
            ],
          },
          {
            id: 'cbse-g4-math-ch4-equivalents', // PRESERVED STABLE ID
            orderIndex: 2,
            title: 'Equivalent Fractions: Slicing Pizza in Half Again',
            description: 'Discover why 2/4 and 4/8 represent the exact same amount of pizza as 1/2.',
            lessonContent: 'Imagine having 1/2 of a pizza. If you take each half and slice it into two smaller pieces, you now have 2 out of 4 pieces (2/4). The amount of pizza has not changed at all! Fractions that represent the same value are called Equivalent Fractions.',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'adventurer',
            durationMinutes: 15,
            prerequisites: ['cbse-g4-math-ch4-fractions'],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Recognize equivalent fractions visually',
              'Convert between 1/2, 2/4, and 4/8',
            ],
            practiceQuestions: [
              {
                question: 'Which fraction is equal to 1/2?',
                options: ['2/4', '1/3', '2/5', '3/4'],
                correctIndex: 0,
                hint: 'Multiply both top and bottom by 2!',
                explanation: '1/2 = 2/4 because both represent one half.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is the equivalent fraction of 3/5 when both numerator and denominator are multiplied by 2?',
                options: ['6/10', '5/7', '6/5', '3/10'],
                correctAnswer: '6/10',
                marks: 1,
                explanation: '(3 * 2) / (5 * 2) = 6/10.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G4-M4.2',
                bloomLevel: 'apply',
                description: 'Demonstrate equivalence by multiplying or dividing numerator and denominator by 2.',
              },
            ],
          },
        ],
      },
    ],
  },

  // 4. Class 4 Environmental Studies: NCERT Looking Around
  {
    code: 'science',
    name: 'Environmental Studies (Looking Around)',
    gradeLevel: 'grade-4',
    boardCode: 'CBSE',
    icon: '🌱',
    color: 'teal',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Going to School (Modes of Travel)',
        description: 'How children travel across diverse Indian terrains: bamboo bridges, Vallam boats, trolleys, and camel carts.',
        officialReference: 'NCERT Class 4 Looking Around, Chapter 1: Going to School',
        sourceProvenance: 'VERIFIED_NCERT',
        lessons: [
          {
            id: 'cbse-g4-evs-ch1-going-to-school',
            orderIndex: 1,
            title: 'Bridges of Courage: Traveling to School in India',
            description: 'Explore the ingenious ways Indian children reach school despite torrential rains, mountains, and rivers.',
            lessonContent: 'In Assam, rain floods the roads, so children hold hands and cross bamboo and rope bridges! In Ladakh, students cross wide, roaring rivers in an iron trolley pulley system. In Kerala, children take a small wooden boat called a Vallam across backwaters. Indian children show remarkable determination to learn!',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Describe diverse geographic transport solutions across Indian states',
              'Develop empathy and appreciation for inclusive education challenges',
            ],
            practiceQuestions: [
              {
                question: 'What is the traditional small wooden boat used by children in Kerala to cross backwaters called?',
                options: ['Vallam', 'Shikara', 'Yacht', 'Canoe'],
                correctIndex: 0,
                hint: 'It is a local wooden boat in southern India!',
                explanation: 'In parts of Kerala, children use a Vallam (wooden boat) to reach school.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'In Ladakh, what mechanism is used to transport children safely across deep river gorges?',
                options: ['An iron trolley attached to a strong rope with pulleys', 'A camel cart', 'A hot air balloon', 'A submarine'],
                correctAnswer: 'An iron trolley attached to a strong rope with pulleys',
                marks: 1,
                explanation: 'A trolley attached to a strong wire rope with pulleys transports students across deep river canyons in Ladakh.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G4-E1.1',
                bloomLevel: 'understand',
                description: 'Relate regional Indian terrain and climate to transport adaptations.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 3,
        title: 'Chapter 3: A Day with Nandu (Elephant Herd Life)',
        description: 'The social structure of elephant herds, matriarch leadership, calf care, and wildlife conservation.',
        officialReference: 'NCERT Class 4 Looking Around, Chapter 3: A Day with Nandu',
        sourceProvenance: 'VERIFIED_NCERT',
        lessons: [
          {
            id: 'cbse-g4-evs-ch3-nandu-elephant',
            orderIndex: 1,
            title: 'The Great Elephant Herd: Social Life of Gentle Giants',
            description: 'Discover how baby elephant Nandu lives with his mother and herd in the forest.',
            lessonContent: 'Nandu is a baby elephant who loves splashing cool river water with his cousins! An elephant herd is led by the oldest female elephant called the Matriarch. Elephants communicate using deep rumbles, care for orphaned calves, and protect each other with incredible loyalty.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Understand herd social structures and matriarchal leadership in animal groups',
              'Explain physical adaptations of elephants (ears for cooling, trunk for grasping and drinking)',
            ],
            practiceQuestions: [
              {
                question: 'Who leads an elephant herd on their daily journey through the forest?',
                options: ['The oldest female elephant (matriarch)', 'The youngest baby calf', 'A tiger', 'A lone male tusker'],
                correctIndex: 0,
                hint: 'The wisest and oldest grandmother elephant!',
                explanation: 'Elephant herds are matriarchal, guided by the oldest female elephant.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Why do elephants flap their large fan-like ears on hot sunny afternoons?',
                options: ['To fly like birds', 'To cool their blood vessels and body temperature', 'To scare away small ants', 'To clean their eyes'],
                correctAnswer: 'To cool their blood vessels and body temperature',
                marks: 1,
                explanation: 'Elephant ears contain thousands of capillaries; flapping them cools circulating blood.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G4-E3.1',
                bloomLevel: 'understand',
                description: 'Explain animal social behaviors, collective decision-making, and anatomical thermoregulation.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CLASS 5 (GRADE 5)
  // =========================================================================
  // 5. Class 5 Mathematics: NCERT Math-Magic
  {
    code: 'math',
    name: 'Class 5 Mathematics (NCERT Math-Magic)',
    gradeLevel: 'grade-5',
    boardCode: 'CBSE',
    icon: '🐟',
    color: 'amber',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: The Fish Tale (Large Numbers & Calculations)',
        description: 'Large numbers up to lakhs, speed-distance-time relationships, and commercial word problems.',
        officialReference: 'NCERT Class 5 Math-Magic, Chapter 1: The Fish Tale',
        sourceProvenance: 'VERIFIED_NCERT',
        lessons: [
          {
            id: 'cbse-g5-math-ch1-fish-tale',
            orderIndex: 1,
            title: 'Lakhs, Speeds & The Fishery Market',
            description: 'Navigate coastal fishing boats, calculate speeds, and work with numbers in the Lakhs (1,00,000).',
            lessonContent: 'Welcome to Class 5 Math! Along India’s coast, motor boats travel at about 20 km per hour. If a boat travels for 4 hours, how far does it go? Distance = Speed × Time = 20 × 4 = 80 km! When fisherwomen sell their daily catch, their cooperative bank handles One Lakh Rupees (1,00,000), which has five zeros!',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'adventurer',
            durationMinutes: 18,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Understand and manipulate numbers in the Lakhs place (up to 9,99,999)',
              'Apply the speed, distance, and time formula to practical real-world scenarios',
            ],
            practiceQuestions: [
              {
                question: 'How many zeros are there in One Lakh (1,00,000)?',
                options: ['3', '4', '5', '6'],
                correctIndex: 2,
                hint: '1 followed by two zeros, then three zeros!',
                explanation: 'One Lakh is written as 1,00,000 and has 5 zeros.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'If a motor boat travels at 25 km per hour, how far will it travel in 3 hours?',
                options: ['50 km', '75 km', '100 km', '28 km'],
                correctAnswer: '75 km',
                marks: 1,
                explanation: 'Distance = Speed × Time = 25 km/h × 3 h = 75 km.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G5-M1.1',
                bloomLevel: 'apply',
                description: 'Solve multi-step calculation problems involving speed, rate, and numbers in lakhs.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 2,
        title: 'Chapter 2: Shapes and Angles (Degrees & Geometry)',
        description: 'Acute, right, obtuse, and straight angles; angle testers, and clock hand degree calculations.',
        officialReference: 'NCERT Class 5 Math-Magic, Chapter 2: Shapes and Angles',
        sourceProvenance: 'VERIFIED_NCERT',
        lessons: [
          {
            id: 'cbse-g5-math-ch2-angles',
            orderIndex: 1,
            title: 'Right, Acute & Obtuse Angles in Action',
            description: 'Discover how scissors, yoga postures, and clock hands form different angle degrees.',
            lessonContent: 'An Angle is formed when two rays meet at a common vertex point. When two rays form an exact square corner (like the corner of a book or 3:00 on a clock), it is a Right Angle (90°). An angle smaller than a right angle is Acute (< 90°). An angle larger than a right angle is Obtuse (> 90°)!',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'champion',
            durationMinutes: 18,
            prerequisites: ['cbse-g5-math-ch1-fish-tale'],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Classify angles as Acute, Right, Obtuse, or Straight',
              'Estimate angle measures from analog clock hands and everyday objects',
            ],
            practiceQuestions: [
              {
                question: 'What type of angle do the hands of a clock form at exactly 3:00?',
                options: ['Acute angle', 'Right angle (90°)', 'Obtuse angle', 'Straight angle'],
                correctIndex: 1,
                hint: 'The hour hand is at 3 and minute hand is at 12, forming an L-shape!',
                explanation: 'At 3:00, the perpendicular hands make a 90-degree Right Angle.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'An angle measuring 45 degrees is classified as which type of angle?',
                options: ['Right angle', 'Acute angle', 'Obtuse angle', 'Reflex angle'],
                correctAnswer: 'Acute angle',
                marks: 1,
                explanation: 'Any angle less than 90 degrees is an acute angle.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G5-M2.1',
                bloomLevel: 'analyze',
                description: 'Categorize geometric angles by degree boundaries and benchmark visual prototypes.',
              },
            ],
          },
        ],
      },
    ],
  },

  // 6. Class 5 Environmental Studies: NCERT Looking Around
  {
    code: 'science',
    name: 'Class 5 Environmental Studies (Looking Around)',
    gradeLevel: 'grade-5',
    boardCode: 'CBSE',
    icon: '🦅',
    color: 'teal',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Super Senses (Animal Perceptions)',
        description: 'Extraordinary sensory abilities of ants (pheromones), eagles (vision), and tigers (whiskers & hearing).',
        officialReference: 'NCERT Class 5 Looking Around, Chapter 1: Super Senses',
        sourceProvenance: 'VERIFIED_NCERT',
        lessons: [
          {
            id: 'cbse-g5-evs-ch1-super-senses',
            orderIndex: 1,
            title: 'Animal Super-Sensors: Pheromones, Sharp Eyes & Vibrations',
            description: 'Uncover how ants march in straight lines and how eagles spot tiny mice from kilometers above.',
            lessonContent: 'Animals possess senses that far surpass human abilities! Ants leave an invisible chemical scent trail (pheromone) on the ground so follower ants never get lost. Eagles and hawks can spot a tiny mouse in grass from 2 kilometers high in the sky. Tigers have sensitive whiskers that detect the slightest air vibration of prey moving in dark jungle brush!',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 18,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Examine specialized animal sensory adaptations (scent, vision, echolocation, vibration)',
              'Understand ecological communication channels in wildlife',
            ],
            practiceQuestions: [
              {
                question: 'Why do worker ants walk in a single file line behind each other?',
                options: ['They hold each other\'s feet', 'They follow a scented chemical trail (pheromone) left by leader ants', 'They are afraid of open spaces', 'They are blind'],
                correctIndex: 1,
                hint: 'Leader ants leave a scent marker on the ground!',
                explanation: 'Ants follow invisible pheromone scent trails deposited by scouts.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which sensory adaptation helps a tiger locate prey in complete pitch-black darkness?',
                options: ['Sensitive facial whiskers that detect air vibrations', 'Bright glowing fur', 'Loud roars', 'Cold paws'],
                correctAnswer: 'Sensitive facial whiskers that detect air vibrations',
                marks: 1,
                explanation: 'A tiger\'s whiskers (vibrissae) are extremely sensitive touch sensors that detect movements in dark surroundings.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G5-E1.1',
                bloomLevel: 'analyze',
                description: 'Analyze sensory adaptations that provide evolutionary survival advantages to animals.',
              },
            ],
          },
        ],
      },
    ],
  },
];
