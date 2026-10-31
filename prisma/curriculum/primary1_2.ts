import { SubjectSeedData } from './types';

export const PRIMARY_1_2_CURRICULUM: SubjectSeedData[] = [
  // =========================================================================
  // CLASS 1 (GRADE 1)
  // =========================================================================
  // 1. Class 1 Mathematics: NCERT Joyful Mathematics
  {
    code: 'math',
    name: 'Class 1 Joyful Mathematics (NCERT)',
    gradeLevel: 'grade-1',
    boardCode: 'CBSE',
    icon: '🐱',
    color: 'amber',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Finding the Furry Cat (Shapes & Space)',
        description: 'Exploring spatial relationships: inside, outside, top, bottom, on, under, nearer, and farther.',
        officialReference: 'NCERT Class 1 Joyful Mathematics, Chapter 1: Finding the Furry Cat',
        sourceProvenance: 'VERIFIED_NCERT',
        lessons: [
          {
            id: 'cbse-g1-math-ch1-spatial-words',
            orderIndex: 1,
            title: 'Inside, Outside, On, and Under',
            description: 'Help the little furry cat find cozy spots using spatial location words.',
            lessonContent: 'Welcome to Class 1 Math! Look at the playful cat. When the cat is in the basket, it is INSIDE. When it leaps onto the table, it is ON the table. When it hides beneath the chair, it is UNDER the chair. Learning spatial positions helps us describe where everything is in our world!',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'explorer',
            durationMinutes: 12,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Use spatial terms: inside, outside, on, under, top, bottom accurately',
              'Follow multi-step directions involving spatial placement',
            ],
            practiceQuestions: [
              {
                question: 'If a kitten is sleeping beneath your bed, where is the kitten?',
                options: ['On top of the bed', 'Under the bed', 'Inside the cupboard', 'Outside the house'],
                correctIndex: 1,
                hint: 'Beneath means below the bed!',
                explanation: 'Under means beneath or below an object.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Where is an apple placed when it rests on a desk plate?',
                options: ['Under the desk', 'On the plate', 'Behind the room', 'Inside the book'],
                correctAnswer: 'On the plate',
                marks: 1,
                explanation: 'When an object rests on top of a surface, it is ON that surface.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G1-M1.1',
                bloomLevel: 'understand',
                description: 'Differentiate between inside, outside, on, and under in pictorial scenes.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 3,
        title: 'Chapter 3: Mango Treat (Numbers 1 to 9 & Zero)',
        description: 'Counting sets of objects up to 9, writing numerals, and understanding Zero as an empty set.',
        officialReference: 'NCERT Class 1 Joyful Mathematics, Chapter 3: Mango Treat',
        sourceProvenance: 'VERIFIED_NCERT',
        lessons: [
          {
            id: 'cbse-g1-math-ch3-mango-counting',
            orderIndex: 1,
            title: 'Juicy Mangoes & The Story of Zero (0)',
            description: 'Count ripe mangoes in a basket and discover what happens when all mangoes are eaten.',
            lessonContent: 'Imagine you have 3 sweet yellow mangoes in your picnic basket 🥭 🥭 🥭. You eat one: 2 are left. You eat another: 1 is left. You eat the last one: no mangoes are left! In mathematics, when nothing is left, we write the number Zero (0)!',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: ['cbse-g1-math-ch1-spatial-words'],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Count quantities 1 to 9 with accuracy',
              'Understand Zero (0) as the absence of objects in a collection',
            ],
            practiceQuestions: [
              {
                question: 'If there are 5 birds on a tree branch and all 5 fly away, how many birds remain?',
                options: ['5', '1', '0', '10'],
                correctIndex: 2,
                hint: 'None are left on the branch!',
                explanation: 'When all items leave, zero (0) items remain.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which numeral represents "Zero"?',
                options: ['1', '0', '10', '9'],
                correctAnswer: '0',
                marks: 1,
                explanation: '0 is the digit for zero.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G1-M3.1',
                bloomLevel: 'understand',
                description: 'Demonstrate the concept of zero through real-world decreasing quantity models.',
              },
            ],
          },
          {
            id: 'cbse-g1-math-ch4-making-ten',
            orderIndex: 2,
            title: 'Making Ten: Number Pairs that Add to 10',
            description: 'Discover the friendly pairs of numbers that together make a complete bundle of 10.',
            lessonContent: 'Ten is a magic milestone in math! Look at your 10 fingers. 5 on your left hand + 5 on your right hand = 10! Other pairs that make 10: 9 + 1 = 10, 8 + 2 = 10, 7 + 3 = 10, and 6 + 4 = 10. Knowing these pairs makes addition super fast!',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'adventurer',
            durationMinutes: 15,
            prerequisites: ['cbse-g1-math-ch3-mango-counting'],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Identify all number bonds to 10 (e.g. 7+3, 6+4, 8+2)',
              'Apply the ten-frame visual model to solve mental additions',
            ],
            practiceQuestions: [
              {
                question: 'What number must you add to 7 to make 10?',
                options: ['2', '3', '4', '5'],
                correctIndex: 1,
                hint: 'Count up from 7: 8, 9, 10! That is 3 steps.',
                explanation: '7 + 3 = 10.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which pair of numbers adds up to exactly 10?',
                options: ['6 and 3', '5 and 4', '6 and 4', '7 and 2'],
                correctAnswer: '6 and 4',
                marks: 1,
                explanation: '6 + 4 = 10.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G1-M4.1',
                bloomLevel: 'apply',
                description: 'Compose and decompose the number 10 using two addends.',
              },
            ],
          },
        ],
      },
    ],
  },

  // 2. Class 1 English: NCERT Mridang
  {
    code: 'english',
    name: 'Class 1 English Language (NCERT Mridang)',
    gradeLevel: 'grade-1',
    boardCode: 'NCERT',
    icon: '📖',
    color: 'emerald',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Unit 1: Two Little Hands (Rhymes & Greetings)',
        description: 'Action songs, body movement rhymes, polite greetings, and self-introduction.',
        officialReference: 'NCERT Class 1 English Mridang, Unit 1: Two Little Hands',
        sourceProvenance: 'VERIFIED_NCERT',
        lessons: [
          {
            id: 'cbse-g1-eng-u1-two-hands',
            orderIndex: 1,
            title: 'Two Little Hands Go Clap, Clap, Clap!',
            description: 'Sing along, clap your hands, stomp your feet, and learn action verbs.',
            lessonContent: 'Two little hands go clap, clap, clap! Two little feet go tap, tap, tap! Two little eyes are open wide, and one little head goes side to side! In this poem, we learn action words: clap, tap, open, and turn!',
            contentType: 'rhyme',
            gameId: 'reading-fluency',
            difficulty: 'explorer',
            durationMinutes: 10,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Recite action rhymes with expression and rhythm',
              'Identify action verbs: clap, tap, run, jump, smile',
            ],
            practiceQuestions: [
              {
                question: 'What action do our hands do when they make a happy sound together?',
                options: ['Sleep', 'Clap', 'Blink', 'Stomp'],
                correctIndex: 1,
                hint: 'Clap your hands!',
                explanation: 'Our hands clap to make a rhythmic sound.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which of these is an action word (verb)?',
                options: ['Jump', 'Table', 'Shoe', 'Chair'],
                correctAnswer: 'Jump',
                marks: 1,
                explanation: 'Jump is an action that someone can perform.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G1-E1.1',
                bloomLevel: 'understand',
                description: 'Identify and demonstrate common action words in verses.',
              },
            ],
          },
          {
            id: 'cbse-g1-eng-u2-greetings',
            orderIndex: 2,
            title: 'Greetings & My Family: Good Morning, Friends!',
            description: 'Practicing polite conversational phrases: Good morning, please, thank you, and introducing yourself.',
            lessonContent: 'When we meet someone in the morning, we smile and say "Good Morning!". When someone helps us or gives us a crayon, we say "Thank you!". When we ask for something, we say "Please". These polite magic words make our classroom and home happy places!',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 12,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Use courteous everyday greetings in social dialogue',
              'Introduce oneself clearly: "My name is..."',
            ],
            practiceQuestions: [
              {
                question: 'What polite word should you say when someone gives you a gift?',
                options: ['Go away', 'Thank you', 'Goodbye', 'Stop'],
                correctIndex: 1,
                hint: 'It shows gratitude and happiness!',
                explanation: 'We always say "Thank you" when receiving something.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What greeting is appropriate when arriving at school at 8:00 AM?',
                options: ['Good night', 'Good morning', 'Good evening', 'Sweet dreams'],
                correctAnswer: 'Good morning',
                marks: 1,
                explanation: 'In the morning hours before noon, we greet others with "Good morning".',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G1-E2.1',
                bloomLevel: 'apply',
                description: 'Apply appropriate greetings and courtesy words in daily conversational settings.',
              },
            ],
          },
        ],
      },
    ],
  },

  // 3. Class 1 Environmental Awareness: The World Around Us
  {
    code: 'science',
    name: 'Class 1 Environmental Studies: Our World',
    gradeLevel: 'grade-1',
    boardCode: 'CBSE',
    icon: '🌍',
    color: 'teal',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Unit 1: The Sky, Sun, and Day & Night',
        description: 'Observing the sky during day and night: the bright sun, glowing stars, and nocturnal animals.',
        officialReference: 'CBSE Primary Science Framework, Unit 1: Sky and Seasons',
        sourceProvenance: 'LUMINA_SUPPLEMENTARY',
        lessons: [
          {
            id: 'cbse-g1-sci-u1-day-and-night',
            orderIndex: 1,
            title: 'Day and Night: Why Does the Sun Rise and Set?',
            description: 'Discover how the sun gives us light and heat during the day, and where stars shine at night.',
            lessonContent: 'During daytime, the bright Sun lights up the sky, wakes up singing birds, and helps plants grow. At nighttime, the sun sets, the sky turns dark and velvety, and the Moon and twinkling stars appear. Owls and fireflies wake up at night!',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 12,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Differentiate day and night based on light, temperature, and activities',
              'Recognize the Sun as our primary source of natural light and warmth',
            ],
            practiceQuestions: [
              {
                question: 'What heavenly body lights up our day sky and gives us warmth?',
                options: ['The Moon', 'The Sun', 'A cloud', 'A rainbow'],
                correctIndex: 1,
                hint: 'It is a giant glowing star in daytime!',
                explanation: 'The Sun gives our Earth daylight and warmth.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which bird is famous for staying awake and hunting at night?',
                options: ['Pigeon', 'Sparrow', 'Owl', 'Peacock'],
                correctAnswer: 'Owl',
                marks: 1,
                explanation: 'Owls are nocturnal birds that stay awake during the night.',
              },
            ],
            objectives: [
              {
                code: 'LO-CBSE-G1-S1.1',
                bloomLevel: 'understand',
                description: 'Explain differences between diurnal and nocturnal conditions.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CLASS 2 (GRADE 2)
  // =========================================================================
  // 4. Class 2 Mathematics: NCERT Joyful Mathematics
  {
    code: 'math',
    name: 'Class 2 Joyful Mathematics (NCERT)',
    gradeLevel: 'grade-2',
    boardCode: 'CBSE',
    icon: '🏖️',
    color: 'amber',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: A Day at the Beach (Counting in Groups of 10)',
        description: 'Bundling items into tens and ones, skip counting by 10s, and place value foundations.',
        officialReference: 'NCERT Class 2 Joyful Mathematics, Chapter 1: A Day at the Beach',
        sourceProvenance: 'VERIFIED_NCERT',
        lessons: [
          {
            id: 'cbse-g2-math-ch1-counting-tens',
            orderIndex: 1,
            title: 'Seashell Bundles: Tens and Ones',
            description: 'Collect seashells and bundle them into groups of 10 to count faster and easier.',
            lessonContent: 'Welcome to Class 2 Math! When you have a big pile of 34 seashells, counting one by one takes a long time. But if you make bundles of 10 shells, you get: 3 bundles of ten (30) + 4 loose shells (4) = 34! The 3 is in the Tens place, and the 4 is in the Ones place!',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'adventurer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Represent two-digit numbers as bundles of tens and loose ones',
              'Read and write two-digit numbers up to 99 in standard notation',
            ],
            practiceQuestions: [
              {
                question: 'What number has 4 tens and 7 ones?',
                options: ['40', '74', '47', '70'],
                correctIndex: 2,
                hint: '4 tens is 40, plus 7 ones is 47!',
                explanation: '4 tens (40) + 7 ones (7) = 47.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'In the number 58, which digit is in the Tens place?',
                options: ['8', '5', '50', '13'],
                correctAnswer: '5',
                marks: 1,
                explanation: 'In 58, 5 represents five tens (50).',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G2-M1.1',
                bloomLevel: 'apply',
                description: 'Decompose 2-digit numbers into tens and ones place values.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 4,
        title: 'Chapter 4: Shadow Stories (Measurement & Length)',
        description: 'Measuring lengths with non-standard units: footsteps, handspans, and paperclips.',
        officialReference: 'NCERT Class 2 Joyful Mathematics, Chapter 4: Shadow Stories',
        sourceProvenance: 'VERIFIED_NCERT',
        lessons: [
          {
            id: 'cbse-g2-math-ch4-handspans',
            orderIndex: 1,
            title: 'Footsteps, Handspans & Measuring Shadows',
            description: 'Estimate and measure table lengths and tree shadows using handspans and strides.',
            lessonContent: 'Before rulers and tapes were invented, people measured length using their own bodies! A Handspan is the distance from your stretched thumb to pinky finger. A Pace is one walking step. Let us measure how many handspans long your study desk is!',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'adventurer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Measure and compare lengths using non-standard body units',
              'Understand why standard rulers provide consistent measurements across people',
            ],
            practiceQuestions: [
              {
                question: 'Why might your teacher count fewer footsteps across the classroom than you?',
                options: ['The teacher walks slower', 'The teacher has longer feet and strides', 'The room shrunk', 'The teacher counted wrong'],
                correctIndex: 1,
                hint: 'An adult has bigger shoes and steps!',
                explanation: 'Because an adult has longer strides, fewer steps are needed to cover the distance.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is the span between the tip of your thumb and little finger on an open hand called?',
                options: ['Handspan', 'Footstep', 'Inch', 'Kilometer'],
                correctAnswer: 'Handspan',
                marks: 1,
                explanation: 'A stretched hand from thumb to little finger is called a handspan.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G2-M4.1',
                bloomLevel: 'understand',
                description: 'Demonstrate non-standard measurement of everyday objects.',
              },
            ],
          },
        ],
      },
    ],
  },

  // 5. Class 2 English: NCERT Mridang
  {
    code: 'english',
    name: 'Class 2 English Language (NCERT Mridang)',
    gradeLevel: 'grade-2',
    boardCode: 'NCERT',
    icon: '🚲',
    color: 'emerald',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Unit 1: My Bicycle & Outdoor Adventures',
        description: 'Poems on riding bicycles, road safety awareness, and descriptive adjectives.',
        officialReference: 'NCERT Class 2 English Mridang, Unit 1: My Bicycle',
        sourceProvenance: 'VERIFIED_NCERT',
        lessons: [
          {
            id: 'cbse-g2-eng-u1-my-bicycle',
            orderIndex: 1,
            title: 'Ring-a-Ring: My Shiny Red Bicycle',
            description: 'Read the poem, discover descriptive words (colors, speeds), and learn safe riding rules.',
            lessonContent: 'I have a little bicycle, I bought it from the shop! It has two wheels that turn around, and brakes that make it stop! In this poem, we look for adjectives (describing words): shiny, red, fast, safe, and round. Describing words paint pictures in our readers minds!',
            contentType: 'interactive_lesson',
            gameId: 'reading-fluency',
            difficulty: 'adventurer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Identify descriptive words (adjectives) in simple sentences',
              'Read with proper pauses at commas and periods',
            ],
            practiceQuestions: [
              {
                question: 'In the phrase "The shiny red bicycle", which words are adjectives (describing words)?',
                options: ['Bicycle and the', 'Shiny and red', 'Shop and stop', 'Two and turn'],
                correctIndex: 1,
                hint: 'They describe what the bicycle looks like!',
                explanation: '"Shiny" and "red" tell us about the appearance of the bicycle.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which word in "The rabbit hopped into a dark burrow" describes the burrow?',
                options: ['Hopped', 'Rabbit', 'Dark', 'Into'],
                correctAnswer: 'Dark',
                marks: 1,
                explanation: '"Dark" is an adjective describing the burrow.',
              },
            ],
            objectives: [
              {
                code: 'LO-NCERT-G2-E1.1',
                bloomLevel: 'apply',
                description: 'Identify and apply descriptive adjectives in short sentence constructions.',
              },
            ],
          },
        ],
      },
    ],
  },

  // 6. Class 2 Environmental Studies: Our Community & Nature
  {
    code: 'science',
    name: 'Class 2 Environmental Studies: Community & Nature',
    gradeLevel: 'grade-2',
    boardCode: 'CBSE',
    icon: '🚒',
    color: 'teal',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Unit 1: Community Helpers: The People Who Serve Us',
        description: 'Doctors, nurses, teachers, police officers, sanitation workers, and firefighters.',
        officialReference: 'CBSE Class 2 EVS Curriculum, Unit: Helpers in Our Neighbourhood',
        sourceProvenance: 'LUMINA_SUPPLEMENTARY',
        lessons: [
          {
            id: 'cbse-g2-sci-u1-community-helpers',
            orderIndex: 1,
            title: 'Heroes Without Capes: Our Neighbourhood Helpers',
            description: 'Learn how different community workers keep our towns safe, healthy, and clean.',
            lessonContent: 'A neighbourhood is a team! Doctors and nurses care for us when we are sick. Teachers help us read, discover science, and play fair. Firefighters bravely put out dangerous fires. Sanitation workers keep our streets sparkling clean. Every worker deserves our deepest respect and gratitude!',
            contentType: 'interactive_lesson',
            difficulty: 'adventurer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Identify essential community roles and the tools they use',
              'Express respect and appreciation for all essential service workers',
            ],
            practiceQuestions: [
              {
                question: 'Who helps put out dangerous building fires and rescues people in emergencies?',
                options: ['Tailor', 'Firefighter', 'Carpenter', 'Baker'],
                correctIndex: 1,
                hint: 'They drive a big red truck with sirens and water hoses!',
                explanation: 'Firefighters respond to fire emergencies and rescue people.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What tool does a doctor commonly use to listen to a patient\'s heartbeat?',
                options: ['Thermometer', 'Stethoscope', 'Microscope', 'Telescope'],
                correctAnswer: 'Stethoscope',
                marks: 1,
                explanation: 'A stethoscope is used by doctors to listen to internal heart and lung sounds.',
              },
            ],
            objectives: [
              {
                code: 'LO-CBSE-G2-S1.1',
                bloomLevel: 'understand',
                description: 'Relate community professions to their respective services and equipment.',
              },
            ],
          },
        ],
      },
    ],
  },
];
