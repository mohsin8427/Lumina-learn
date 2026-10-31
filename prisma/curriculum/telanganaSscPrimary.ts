import { SubjectSeedData } from './types';

export const TELANGANA_SSC_PRIMARY_CURRICULUM: SubjectSeedData[] = [
  // =========================================================================
  // CLASS 5 — TELANGANA SCERT PRIMARY
  // =========================================================================
  {
    code: 'math',
    name: 'Class 5 Mathematics (Telangana Ganitha Deepika)',
    gradeLevel: 'grade-5',
    boardCode: 'TS_SSC',
    icon: '📐',
    color: 'emerald',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Large Numbers & Operations',
        description: 'Reading, writing and comparing 6-digit and 7-digit numbers, place values in Telugu/English bilingual format.',
        officialReference: 'Telangana SCERT Class 5 Mathematics (Ganitha Deepika), Chapter 1',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: 'TS-SCERT-2024-25',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g5-math-ch1-large-numbers',
            orderIndex: 1,
            title: 'Numbers up to 10 Lakhs',
            description: 'Read and write six-digit numbers, compare place values, and perform multi-digit operations.',
            lessonContent: 'In Class 5 Telangana mathematics, we extend numbers beyond 10,000 to Lakhs (1,00,000) and 10 Lakhs (10,00,000). 100 thousands make 1 Lakh. We place commas after hundreds, thousands, and lakhs to solve practical trade and census arithmetic.',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Write expanded form of numbers up to 10,00,000',
              'Compare and order six-digit numbers using <, >, and = signs',
            ],
            practiceQuestions: [
              {
                question: 'What is the place value of digit 7 in 7,45,210?',
                options: ['7,00,000 (7 Lakhs)', '70,000', '7,000', '700'],
                correctIndex: 0,
                hint: 'Count the digits after 7: there are 5 zeroes in 1 Lakh.',
                explanation: 'Digit 7 is in the Lakhs position, so its value is 7 * 1,00,000 = 7,00,000.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which is greater: 5,60,400 or 5,06,400?',
                options: ['5,60,400 is greater', '5,06,400 is greater', 'Both are equal', 'Cannot compare'],
                correctAnswer: '5,60,400 is greater',
                marks: 1,
                explanation: 'Comparing ten-thousands digits: 6 ten-thousands is greater than 0 ten-thousands.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-G5-M1.1',
                bloomLevel: 'understand',
                description: 'Read, write, and compare numbers up to ten lakhs.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'science',
    name: 'Class 5 Environmental Studies (Telangana SCERT)',
    gradeLevel: 'grade-5',
    boardCode: 'TS_SSC',
    icon: '🌿',
    color: 'teal',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Animals – Senses & Habitats',
        description: 'Super senses of animals, nocturnal creatures, wildlife conservation in Telangana (Kawal & Amrabad reserves).',
        officialReference: 'Telangana SCERT Class 5 EVS, Chapter 1: Animals and Their Senses',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: 'TS-SCERT-2024-25',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g5-evs-ch1-senses',
            orderIndex: 1,
            title: 'Animal Senses & Telangana Wildlife',
            description: 'Explore acute smell in ants and dogs, night vision in owls, and tiger conservation in Telangana.',
            lessonContent: 'Animals possess incredible senses that help them survive in nature. Ants leave chemical scent trails called pheromones for colony members to follow. Silkworm moths can detect female partners from kilometers away. In Telangana, tiger conservation reserves like Kawal (Jannaram) and Amrabad protect biodiversity and natural habitats.',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Explain animal sensory adaptations for finding food and sensing danger',
              'Identify prominent wildlife sanctuaries and tiger reserves in Telangana',
            ],
            practiceQuestions: [
              {
                question: 'How do worker ants follow each other in a neat single-file line?',
                options: ['By following chemical scent trails left on the ground', 'By holding legs', 'By listening to whistles', 'By watching red flags'],
                correctIndex: 0,
                hint: 'Ants deposit an invisible scent substance that other ants detect with antennae.',
                explanation: 'As ants walk, they leave a trail of scent (pheromones) that subsequent ants follow with their antennae.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which of the following is a famous tiger reserve located in the Nallamala forest region of Telangana?',
                options: ['Amrabad Tiger Reserve', 'Jim Corbett National Park', 'Kaziranga National Park', 'Gir National Park'],
                correctAnswer: 'Amrabad Tiger Reserve',
                marks: 1,
                explanation: 'Amrabad Tiger Reserve is situated in the Nallamala hills spanning Nagarkurnool and Nalgonda districts in Telangana.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-G5-E1.1',
                bloomLevel: 'understand',
                description: 'Identify specialized sensory adaptations in animals and wildlife heritage of Telangana.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CLASS 4 — TELANGANA SCERT PRIMARY
  // =========================================================================
  {
    code: 'math',
    name: 'Class 4 Mathematics (Telangana Ganitha Deepika)',
    gradeLevel: 'grade-4',
    boardCode: 'TS_SSC',
    icon: '📐',
    color: 'emerald',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Numbers up to 10,000 & Place Values',
        description: 'Counting, reading 4-digit numbers, mental addition and subtraction with Telangana contextual word problems.',
        officialReference: 'Telangana SCERT Class 4 Mathematics, Chapter 1',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: 'TS-SCERT-2024-25',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g4-math-ch1-four-digits',
            orderIndex: 1,
            title: 'Four-Digit Numbers & Place Value',
            description: 'Read and write thousands, hundreds, tens, and units up to 9,999.',
            lessonContent: 'A 4-digit number begins at 1,000 (one thousand) and extends up to 9,999. In Class 4 Telangana math, we practice writing 4-digit values using place-value abacus beads and currency models.',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Represent 4-digit numbers on an abacus spike and in standard numerals',
              'Solve multi-digit addition and subtraction word problems',
            ],
            practiceQuestions: [
              {
                question: 'What is the predecessor of 5,000 (the number just before 5,000)?',
                options: ['4,999', '4,900', '5,001', '4,000'],
                correctIndex: 0,
                hint: 'Subtract 1: 5,000 - 1.',
                explanation: '5,000 - 1 = 4,999.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Write in figures: Three thousand four hundred twenty-eight.',
                options: ['3,428', '3,482', '3,248', '34,028'],
                correctAnswer: '3,428',
                marks: 1,
                explanation: '3 thousands + 4 hundreds + 2 tens + 8 units = 3,428.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-G4-M1.1',
                bloomLevel: 'understand',
                description: 'Read, write, and manipulate four-digit numbers.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'science',
    name: 'Class 4 Environmental Studies (Telangana SCERT)',
    gradeLevel: 'grade-4',
    boardCode: 'TS_SSC',
    icon: '🌿',
    color: 'teal',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Family, Relatives & Community Traditions',
        description: 'Joint and nuclear families, heritage festivals of Telangana (Bonalu, Bathukamma), and village craft traditions.',
        officialReference: 'Telangana SCERT Class 4 EVS, Chapter 1',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: 'TS-SCERT-2024-25',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g4-evs-ch1-culture',
            orderIndex: 1,
            title: 'Festivals & Floral Heritage of Telangana',
            description: 'Discover the cultural significance of the floral festival Bathukamma and communal unity in Telangana.',
            lessonContent: 'Telangana has a vibrant cultural heritage. Bathukamma is a unique floral festival celebrated by women during Navratri using seasonal wildflowers like Gunugu, Tangedu, and Banthi arranged in conical mounds. It celebrates nature, water bodies, and mother goddess Gauri.',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Explain the cultural and seasonal importance of Telangana state festivals',
              'Identify regional flora utilized in traditional festive celebrations',
            ],
            practiceQuestions: [
              {
                question: 'Which traditional festival in Telangana features elaborate conical stacks of seasonal wildflowers?',
                options: ['Bathukamma', 'Diwali', 'Holi', 'Pongal'],
                correctIndex: 0,
                hint: 'It is the official state floral festival celebrated by women.',
                explanation: 'Bathukamma is Telangana\'s renowned floral festival where women arrange vibrant flowers and sing traditional folk songs.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which yellow wildflower is widely used as a key layer in assembling Bathukamma floral towers?',
                options: ['Tangedu flowers', 'Rose', 'Lotus', 'Tulip'],
                correctAnswer: 'Tangedu flowers',
                marks: 1,
                explanation: 'Tangedu (Cassia auriculata) is the state flower of Telangana, prominent in Bathukamma arrangements.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-G4-E1.1',
                bloomLevel: 'understand',
                description: 'Recognize the heritage and natural connections of Telangana cultural festivals.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CLASS 3 — TELANGANA SCERT PRIMARY
  // =========================================================================
  {
    code: 'math',
    name: 'Class 3 Mathematics (Telangana Ganitha Deepika)',
    gradeLevel: 'grade-3',
    boardCode: 'TS_SSC',
    icon: '📐',
    color: 'emerald',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Three-Digit Numbers & Place Value',
        description: 'Numbers from 100 to 999, bundling hundreds, tens, and units, and simple addition and subtraction.',
        officialReference: 'Telangana SCERT Class 3 Mathematics, Chapter 1',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: 'TS-SCERT-2024-25',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g3-math-ch1-three-digits',
            orderIndex: 1,
            title: 'Hundreds, Tens and Units',
            description: 'Count in bundles of 100 and identify place values in 3-digit numbers.',
            lessonContent: 'When we have 10 bundles of 10 sticks, we create 1 bundle of 100 sticks! 100 is the smallest 3-digit number, and 999 is the largest 3-digit number. In Class 3 Telangana math, we use local currency notes (Rs 100, Rs 10, Re 1) to understand place values.',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Form three-digit numbers using base-ten bundles and coins',
              'Compare three-digit numbers using place value reasoning',
            ],
            practiceQuestions: [
              {
                question: 'What is the sum of 5 hundreds + 3 tens + 4 units?',
                options: ['534', '543', '354', '5,034'],
                correctIndex: 0,
                hint: '500 + 30 + 4.',
                explanation: '500 + 30 + 4 = 534.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is the largest 3-digit number?',
                options: ['999', '100', '1,000', '900'],
                correctAnswer: '999',
                marks: 1,
                explanation: '999 is the largest 3-digit number before 1,000 (which is 4 digits).',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-G3-M1.1',
                bloomLevel: 'understand',
                description: 'Count, decompose, and compare three-digit numbers.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'science',
    name: 'Class 3 Environmental Studies (Telangana SCERT)',
    gradeLevel: 'grade-3',
    boardCode: 'TS_SSC',
    icon: '🌿',
    color: 'teal',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Family & People Who Help Us',
        description: 'Family relationships, occupations in our village, and community helpers in Telangana.',
        officialReference: 'Telangana SCERT Class 3 EVS, Chapter 1',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: 'TS-SCERT-2024-25',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g3-evs-ch1-community',
            orderIndex: 1,
            title: 'Our Village Occupations & Helpers',
            description: 'Learn about farmers, weavers, potters, doctors, and teachers who build community life.',
            lessonContent: 'Every community thrives through the teamwork of diverse workers. Farmers grow crops like rice and cotton in Telangana fields. Handloom weavers create beautiful fabrics in Pochampally and Gadwal. Doctors heal the sick, and teachers nurture young minds.',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Appreciate the dignity of labor and diverse community occupations',
              'Identify tools and services provided by essential workers',
            ],
            practiceQuestions: [
              {
                question: 'Which village worker uses a loom to weave cloth and sarees in Telangana?',
                options: ['Weaver', 'Potter', 'Carpenter', 'Blacksmith'],
                correctIndex: 0,
                hint: 'Handloom weaving is famous in Pochampally.',
                explanation: 'Weavers operate handlooms to create cotton and silk fabrics.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Who grows food grains, vegetables, and pulses in our fields?',
                options: ['Farmer', 'Pilot', 'Mechanic', 'Clerk'],
                correctAnswer: 'Farmer',
                marks: 1,
                explanation: 'Farmers cultivate soil and grow crops to nourish our society.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-G3-E1.1',
                bloomLevel: 'understand',
                description: 'Identify community helpers and appreciate the dignity of diverse occupations.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CLASS 2 — TELANGANA SCERT PRIMARY
  // =========================================================================
  {
    code: 'math',
    name: 'Class 2 Mathematics (Telangana SCERT)',
    gradeLevel: 'grade-2',
    boardCode: 'TS_SSC',
    icon: '📐',
    color: 'emerald',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Numbers up to 100 & Counting',
        description: 'Tens and ones, number strips, counting forwards and backwards up to 100.',
        officialReference: 'Telangana SCERT Class 2 Mathematics, Chapter 1',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: 'TS-SCERT-2024-25',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g2-math-ch1-counting-100',
            orderIndex: 1,
            title: 'Tens & Ones up to 100',
            description: 'Group items in bundles of 10 and count numbers up to 100.',
            lessonContent: 'We group ten individual sticks into one neat bundle of 10! Two bundles of ten and four loose sticks make 24 (2 tens and 4 ones). Learning to group in tens helps us count quickly and accurately.',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Decompose two-digit numbers into tens and ones',
              'Count forwards and backwards within 100',
            ],
            practiceQuestions: [
              {
                question: 'How many tens and ones are in the number 47?',
                options: ['4 tens and 7 ones', '7 tens and 4 ones', '40 tens and 7 ones', '47 tens'],
                correctIndex: 0,
                hint: 'The first digit is tens; the second is ones.',
                explanation: 'In 47, digit 4 represents 4 tens (40) and 7 represents 7 ones.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What number comes immediately after 69?',
                options: ['70', '68', '71', '60'],
                correctAnswer: '70',
                marks: 1,
                explanation: '69 + 1 = 70.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-G2-M1.1',
                bloomLevel: 'understand',
                description: 'Decompose numbers up to 100 into tens and ones.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'science',
    name: 'Class 2 Environmental Studies (Telangana SCERT)',
    gradeLevel: 'grade-2',
    boardCode: 'TS_SSC',
    icon: '🌿',
    color: 'teal',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Plants & Trees Around Us',
        description: 'Parts of a plant (roots, stem, leaves, flower), trees, shrubs, and climbers.',
        officialReference: 'Telangana SCERT Class 2 EVS, Chapter 1',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: 'TS-SCERT-2024-25',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g2-evs-ch1-plants',
            orderIndex: 1,
            title: 'Parts of a Green Plant',
            description: 'Observe roots under soil, green stems, leaves making food, and pretty flowers.',
            lessonContent: 'Plants are our green friends! Roots hold the plant firmly in the soil and drink water. The stem carries water upward to branches. Green leaves act as little kitchens cooking food using sunlight. Flowers produce sweet nectar and seeds for new baby plants.',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'explorer',
            durationMinutes: 15,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Identify the primary anatomical parts of a flowering plant',
              'Describe the main function of plant roots and green leaves',
            ],
            practiceQuestions: [
              {
                question: 'Which part of a plant is hidden underneath the soil to absorb water?',
                options: ['Roots', 'Leaves', 'Flowers', 'Fruit'],
                correctIndex: 0,
                hint: 'They anchor the plant and drink water from the soil.',
                explanation: 'Roots grow downward into soil, absorbing water and mineral nutrients.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which part of the plant prepares food using sunlight?',
                options: ['Green leaves', 'Bark', 'Roots', 'Seed coat'],
                correctAnswer: 'Green leaves',
                marks: 1,
                explanation: 'Leaves absorb sunlight through chlorophyll to prepare food for the plant.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-G2-E1.1',
                bloomLevel: 'understand',
                description: 'Identify plant anatomy and functional roles of roots and leaves.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CLASS 1 — TELANGANA SCERT PRIMARY
  // =========================================================================
  {
    code: 'math',
    name: 'Class 1 Mathematics (Telangana SCERT)',
    gradeLevel: 'grade-1',
    boardCode: 'TS_SSC',
    icon: '📐',
    color: 'emerald',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Pre-Math Concepts & Numbers 1 to 20',
        description: 'Big and small, more and less, counting objects, and numbers from 1 to 20.',
        officialReference: 'Telangana SCERT Class 1 Mathematics, Chapter 1',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: 'TS-SCERT-2024-25',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g1-math-ch1-counting-20',
            orderIndex: 1,
            title: 'Counting Joyful Objects (1 to 20)',
            description: 'Count fruits, toys, and stars with one-to-one correspondence up to 20.',
            lessonContent: 'Let\'s count together! One sun, two eyes, three wheels on an auto-rickshaw, four legs on a puppy, and five fingers on your hand! We point to each item once and say the next number. Counting helps us know exactly "how many" things we have.',
            contentType: 'interactive_lesson',
            gameId: 'math-core',
            difficulty: 'explorer',
            durationMinutes: 10,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Count objects with one-to-one correspondence up to 20',
              'Match number names with physical quantities and numerals',
            ],
            practiceQuestions: [
              {
                question: 'Count the stars: ⭐ ⭐ ⭐ ⭐ ⭐. How many stars are there?',
                options: ['5 stars', '4 stars', '6 stars', '3 stars'],
                correctIndex: 0,
                hint: 'Count one by one: 1, 2, 3, 4, 5.',
                explanation: 'There are five stars in the group.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which number comes between 7 and 9?',
                options: ['8', '6', '10', '7'],
                correctAnswer: '8',
                marks: 1,
                explanation: 'Counting sequentially: 7, 8, 9. So 8 is between 7 and 9.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-G1-M1.1',
                bloomLevel: 'remember',
                description: 'Count and sequence numbers from 1 to 20 with one-to-one correspondence.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'science',
    name: 'Class 1 Environmental Studies (Telangana SCERT)',
    gradeLevel: 'grade-1',
    boardCode: 'TS_SSC',
    icon: '🌿',
    color: 'teal',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Myself & My Five Senses',
        description: 'Parts of our body, hygiene, and using our five senses to explore the world.',
        officialReference: 'Telangana SCERT Class 1 EVS, Chapter 1',
        sourceProvenance: 'TELANGANA_SCERT',
        officialSourceUrl: 'https://scert.telangana.gov.in',
        syllabusVersion: 'TS-SCERT-2024-25',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'ts-ssc-g1-evs-ch1-five-senses',
            orderIndex: 1,
            title: 'Our Amazing Five Senses',
            description: 'Explore eyes to see colors, ears to hear birds, nose to smell flowers, tongue to taste, and skin to feel.',
            lessonContent: 'We explore our beautiful world with five wonderful senses! Our eyes see bright rainbows. Our ears hear sweet songs. Our nose smells fresh mangoes. Our tongue tastes sweet jaggery and sour lemons. Our skin feels the warm sun and soft rain.',
            contentType: 'interactive_lesson',
            gameId: 'science-lab',
            difficulty: 'explorer',
            durationMinutes: 10,
            prerequisites: [],
            publicationStatus: 'PUBLISHED',
            learningOutcomes: [
              'Name the five sense organs and match them with their sensory functions',
              'Practice personal cleanliness and self-care routines',
            ],
            practiceQuestions: [
              {
                question: 'Which sense organ do you use to listen to music and the chirping of birds?',
                options: ['Ears', 'Eyes', 'Nose', 'Tongue'],
                correctIndex: 0,
                hint: 'We hear sounds with our two ears.',
                explanation: 'Ears are the sense organs that detect sound waves and allow us to hear.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which sense organ helps you taste sweet ice cream and juicy mangoes?',
                options: ['Tongue', 'Nose', 'Skin', 'Ears'],
                correctAnswer: 'Tongue',
                marks: 1,
                explanation: 'Our tongue has taste buds that identify sweet, salty, sour, and bitter tastes.',
              },
            ],
            objectives: [
              {
                code: 'LO-TS-SSC-G1-E1.1',
                bloomLevel: 'remember',
                description: 'Identify the five sense organs and describe their roles in experiencing the world.',
              },
            ],
          },
        ],
      },
    ],
  },
];
