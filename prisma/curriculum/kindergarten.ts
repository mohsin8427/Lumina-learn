import { SubjectSeedData } from './types';

export const KINDERGARTEN_CURRICULUM: SubjectSeedData[] = [
  // 1. Kindergarten Early Numeracy & Star Math
  {
    code: 'math',
    name: 'Balvatika Early Numeracy & Star Math',
    gradeLevel: 'kindergarten',
    boardCode: 'EYFS',
    icon: '🔢',
    color: 'amber',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Unit 1: Numbers Around Me (1 to 10)',
        description: 'Counting objects, identifying groups, subitizing, and number formation with interactive objects.',
        officialReference: 'NCF-FS Balvatika Module 2: Foundational Numeracy & Jaadui Pitara',
        sourceProvenance: 'EYFS_FRAMEWORK',
        lessons: [
          {
            id: 'eyfs-kg-math-u1-counting', // PRESERVED STABLE ID
            orderIndex: 1,
            title: 'Star Bubble Counting (1 to 5)',
            description: 'Count floating star bubbles and match each bubble to its spoken number name.',
            lessonContent: 'Welcome Little Star! When we count things around us, each object gets one number tag. Let us count: 1 (one star), 2 (two twinkling stars), 3 (three shiny stars), 4 (four stars), and 5 (five bright stars in the sky)!',
            contentType: 'game',
            gameId: 'math-core',
            difficulty: 'explorer',
            durationMinutes: 10,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Identify quantities 1 to 5 using one-to-one correspondence',
              'Recognize numerals 1 through 5',
            ],
            practiceQuestions: [
              {
                question: 'How many apples do you see: 🍎 🍎 🍎 ?',
                options: ['2', '3', '4', '5'],
                correctIndex: 1,
                hint: 'Count with your finger: one, two, three!',
                explanation: 'There are 3 apples in the picture.',
              },
              {
                question: 'Which number comes right after 4 when counting?',
                options: ['3', '5', '6', '2'],
                correctIndex: 1,
                hint: '1, 2, 3, 4, ... what comes next?',
                explanation: 'Number 5 comes right after number 4.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Count the stars: ⭐ ⭐ ⭐ ⭐. What is the correct number?',
                options: ['3', '4', '5', '6'],
                correctAnswer: '4',
                marks: 1,
                explanation: 'Counting 1, 2, 3, 4 gives 4 stars.',
              },
            ],
            objectives: [
              {
                code: 'LO-EYFS-KG-M1.1',
                bloomLevel: 'remember',
                description: 'Point and count up to 5 items in a playful visual array.',
              },
            ],
          },
          {
            id: 'eyfs-kg-math-u1-subitizing',
            orderIndex: 2,
            title: 'Quick Glance: Seeing Numbers 1 to 5 without Counting',
            description: 'Learn to recognize small groups instantly like dots on dice or fingers on a hand.',
            lessonContent: 'Did you know your superhero eyes can see numbers without counting one by one? Look at your fingers: 2 bunny ears ✌️ is two! A traffic light has 3 colors. That quick magic is called subitizing!',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'explorer',
            durationMinutes: 10,
            prerequisites: ['eyfs-kg-math-u1-counting'],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Instantly recognize dot patterns 1 to 5 without serial counting',
              'Connect dot patterns to number cards',
            ],
            practiceQuestions: [
              {
                question: 'How many dots are on this dice face: ⚁ ?',
                options: ['1', '2', '3', '4'],
                correctIndex: 1,
                hint: 'Two dots side by side like two eyes!',
                explanation: 'The dice face shows 2 dots.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'How many dots do you see in a dice face showing ⚂ ?',
                options: ['2', '3', '4', '5'],
                correctAnswer: '3',
                marks: 1,
                explanation: 'The diagonal row shows 3 dots.',
              },
            ],
            objectives: [
              {
                code: 'LO-EYFS-KG-M1.2',
                bloomLevel: 'understand',
                description: 'Subitize visual arrays of 1 to 5 dots with instant recognition.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 2,
        title: 'Unit 2: Shapes & Patterns in Nature',
        description: 'Explore circles, triangles, squares, and repeating visual patterns in daily surroundings.',
        officialReference: 'NCF-FS Balvatika Module 3: Space, Shapes and Movement',
        sourceProvenance: 'EYFS_FRAMEWORK',
        lessons: [
          {
            id: 'eyfs-kg-math-u2-shapes',
            orderIndex: 1,
            title: 'The Shape Adventure: Round, Cornered, and Pointy',
            description: 'Discover round suns (circles), slice-of-pizza triangles, and window squares.',
            lessonContent: 'Look around you! The Sun is a glowing Circle 🟡 with no corners. A slice of watermelon is a Triangle 🔺 with 3 sharp corners. A gift box is a Square 🟦 with 4 equal sides!',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 12,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Identify Circle, Triangle, Square, and Rectangle in real-world objects',
              'Differentiate shapes with curved borders versus straight edges',
            ],
            practiceQuestions: [
              {
                question: 'Which shape looks like a round coin or the full moon?',
                options: ['Triangle', 'Circle', 'Square', 'Rectangle'],
                correctIndex: 1,
                hint: 'It has no corners at all!',
                explanation: 'A circle is round and curved without corners.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'How many sides does a triangle have?',
                options: ['2', '3', '4', '5'],
                correctAnswer: '3',
                marks: 1,
                explanation: 'A triangle always has 3 sides and 3 corners.',
              },
            ],
            objectives: [
              {
                code: 'LO-EYFS-KG-M2.1',
                bloomLevel: 'remember',
                description: 'Name and sort 2D geometric shapes in daily environments.',
              },
            ],
          },
        ],
      },
    ],
  },

  // 2. Kindergarten Early Literacy & Phonics
  {
    code: 'english',
    name: 'Phonics & Letter Sounds (Balvatika)',
    gradeLevel: 'kindergarten',
    boardCode: 'EYFS',
    icon: '🔤',
    color: 'emerald',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Unit 1: Letter Sounds & Beginning Phonics',
        description: 'Phonemic awareness, letter sounds (A to Z), and beginning sound identification.',
        officialReference: 'NCF-FS Balvatika Module 1: Foundational Language & Literacy',
        sourceProvenance: 'EYFS_FRAMEWORK',
        lessons: [
          {
            id: 'eyfs-kg-eng-u1-letter-sounds',
            orderIndex: 1,
            title: 'Magic Letter Sounds: /s/, /a/, /t/, /p/',
            description: 'Listen to the slithering snake /s/ and crunchy apple /a/ sounds.',
            lessonContent: 'Letters are secret codes for sounds! Letter S says /sss/ like a snake in the grass. Letter A says /aaa/ like an ant on your arm. Letter T says /t-t-t/ like ticking clock. Letter P says /p-p-p/ like popping popcorn!',
            contentType: 'interactive_lesson',
            gameId: 'reading-fluency',
            difficulty: 'explorer',
            durationMinutes: 12,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Isolate and pronounce initial phonemes /s/, /a/, /t/, /p/',
              'Match letters to their corresponding phonetic sounds',
            ],
            practiceQuestions: [
              {
                question: 'What sound does the word "Sun" begin with?',
                options: ['/p/', '/s/', '/t/', '/m/'],
                correctIndex: 1,
                hint: 'Listen closely: Sssss-un!',
                explanation: 'Sun begins with the /s/ sound written with letter S.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which word starts with the /a/ sound?',
                options: ['Tiger', 'Apple', 'Pen', 'Snake'],
                correctAnswer: 'Apple',
                marks: 1,
                explanation: 'Apple begins with the short /a/ vowel sound.',
              },
            ],
            objectives: [
              {
                code: 'LO-EYFS-KG-E1.1',
                bloomLevel: 'understand',
                description: 'Identify the beginning sound of simple familiar words.',
              },
            ],
          },
          {
            id: 'eyfs-kg-eng-u1-word-families',
            orderIndex: 2,
            title: 'Rhyme Time: The -at Family (Cat, Hat, Mat)',
            description: 'Blend sounds together to read first CVC words ending in -at.',
            lessonContent: 'When we put sounds together, they make real words! Listen: /k/ + /at/ = Cat! /h/ + /at/ = Hat! /m/ + /at/ = Mat! The fat cat sat on the mat in a hat!',
            contentType: 'interactive_lesson',
            gameId: 'reading-fluency',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: ['eyfs-kg-eng-u1-letter-sounds'],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Blend onset and rime for the -at family',
              'Recognize rhyming words in poems and chants',
            ],
            practiceQuestions: [
              {
                question: 'Which word rhymes with "Cat"?',
                options: ['Dog', 'Hat', 'Sun', 'Pig'],
                correctIndex: 1,
                hint: 'Listen to the ending sound: C-at and H-at!',
                explanation: 'Cat and Hat both end with the -at sound.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What word do you get when you blend /b/ + /at/?',
                options: ['Bat', 'Bed', 'Box', 'Bug'],
                correctAnswer: 'Bat',
                marks: 1,
                explanation: '/b/ + /at/ blends into the word Bat.',
              },
            ],
            objectives: [
              {
                code: 'LO-EYFS-KG-E1.2',
                bloomLevel: 'apply',
                description: 'Blend consonant-vowel-consonant (CVC) sounds to decode words.',
              },
            ],
          },
        ],
      },
    ],
  },

  // 3. Kindergarten Environmental Awareness & World Around Me
  {
    code: 'science',
    name: 'Balvatika Environmental Awareness & Senses',
    gradeLevel: 'kindergarten',
    boardCode: 'EYFS',
    icon: '🌱',
    color: 'teal',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Unit 1: My Wonderful Senses & Body',
        description: 'Discovering how eyes, ears, nose, tongue, and skin help us explore our world.',
        officialReference: 'NCF-FS Balvatika Module 4: Understanding the World',
        sourceProvenance: 'EYFS_FRAMEWORK',
        lessons: [
          {
            id: 'eyfs-kg-sci-u1-five-senses',
            orderIndex: 1,
            title: 'The Five Super Senses Safari',
            description: 'Explore the world using your five superpower senses: see, hear, smell, taste, touch.',
            lessonContent: 'You have five incredible superpower tools on your body! 1. Eyes to see bright rainbows. 2. Ears to hear birds chirping. 3. Nose to smell sweet flowers. 4. Tongue to taste yummy mangoes. 5. Skin to touch soft kittens!',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 12,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Name the five human senses and their sense organs',
              'Match sense organs to everyday sensations',
            ],
            practiceQuestions: [
              {
                question: 'Which sense organ do you use to listen to music?',
                options: ['Eyes', 'Ears', 'Nose', 'Tongue'],
                correctIndex: 1,
                hint: 'They are on the sides of your head!',
                explanation: 'We hear sounds and music with our ears.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which body part helps us taste sweet and sour fruits?',
                options: ['Nose', 'Ears', 'Tongue', 'Hands'],
                correctAnswer: 'Tongue',
                marks: 1,
                explanation: 'The tongue has taste buds that tell us if food is sweet, sour, or salty.',
              },
            ],
            objectives: [
              {
                code: 'LO-EYFS-KG-S1.1',
                bloomLevel: 'remember',
                description: 'Identify the five sensory organs and their primary functions.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 2,
        title: 'Unit 2: Animals, Plants & Weather',
        description: 'Observing birds, domestic animals, trees, sunny days, and rain showers.',
        officialReference: 'NCF-FS Balvatika Module 4: Environmental Discovery',
        sourceProvenance: 'EYFS_FRAMEWORK',
        lessons: [
          {
            id: 'eyfs-kg-sci-u2-weather',
            orderIndex: 1,
            title: 'Sun, Clouds, and Puddle Jumping!',
            description: 'Learn about sunny, cloudy, rainy, and windy weather.',
            lessonContent: 'Look outside your window! Is the yellow sun smiling? That is a Sunny Day! Do you see grey clouds and raindrops splashing? That is a Rainy Day! When leaves dance on trees, that is Windy weather!',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 10,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Identify sunny, rainy, and windy weather types',
              'Choose appropriate clothes and activities for different weather',
            ],
            practiceQuestions: [
              {
                question: 'What do we carry to stay dry on a rainy day?',
                options: ['Sunglasses', 'Umbrella', 'Woolen cap', 'Swimsuit'],
                correctIndex: 1,
                hint: 'It opens like a colorful dome above your head!',
                explanation: 'We use an umbrella or raincoat to stay dry in the rain.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'On a sunny hot day, which clothes keep us cool and comfortable?',
                options: ['Heavy jacket', 'Cotton clothes', 'Woolen sweater', 'Raincoat'],
                correctAnswer: 'Cotton clothes',
                marks: 1,
                explanation: 'Light cotton clothes absorb sweat and keep us cool in warm sunshine.',
              },
            ],
            objectives: [
              {
                code: 'LO-EYFS-KG-S2.1',
                bloomLevel: 'understand',
                description: 'Relate weather patterns to clothing, habits, and outdoor safety.',
              },
            ],
          },
        ],
      },
    ],
  },
];
