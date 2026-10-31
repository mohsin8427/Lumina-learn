import { SubjectSeedData } from './types';

/**
 * LuminaLearn Curriculum — CBSE / NCERT Secondary Completion (Classes 9 & 10)
 * Official NCERT & CBSE:
 * 1. Social Science (Code: social-science) — History, Geography, Political Science, Economics
 * 2. English Language & Literature (Code: english) — First Flight & Footprints Without Feet
 * 3. Information Technology (Skill Subject Code 402, Code: information-technology) — Employability & Digital Skills
 *
 * Source: National Council of Educational Research and Training (NCERT) & CBSE Academic
 * Official Source URL: https://ncert.nic.in / https://cbseacademic.nic.in
 * Syllabus Version: 2026-2027 CBSE Secondary Curriculum
 * Verification Status: OFFICIALLY_VERIFIED
 */

export const CBSE_SECONDARY_COMPLETION_CURRICULUM: SubjectSeedData[] = [
  // =========================================================================
  // 1. CLASS 10 SOCIAL SCIENCE (CBSE Subject Code 087)
  // 80 Theory Marks + 20 Internal Assessment
  // =========================================================================
  {
    code: 'social-science',
    name: 'Class 10 Social Science (NCERT)',
    gradeLevel: 'grade-10',
    boardCode: 'CBSE',
    icon: '🌍',
    color: 'emerald',
    chapters: [
      {
        chapterNumber: 1,
        title: 'History: The Rise of Nationalism in Europe',
        description: 'French Revolution and the idea of the Nation, Napoleonic Code 1804, Romanticism, Revolutions of 1848, Unification of Germany (Otto von Bismarck) and Italy (Mazzini, Cavour, Garibaldi).',
        officialReference: 'NCERT Class 10 History: India and the Contemporary World - II, Chapter 1',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: '2026-2027 CBSE Secondary Curriculum',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g10-his-ch1-nationalism-europe',
            orderIndex: 1,
            title: 'Unification of Germany & Italy and the Napoleonic Code',
            description: 'Analyze Frederic Sorrieu\'s utopian vision of democratic republics, Napoleonic administrative rationalization, and Bismarck\'s Blood and Iron policy.',
            lessonContent: 'Nationalism in 19th-century Europe transformed multi-national dynastic empires into sovereign nation-states. Napoleon\'s Civil Code of 1804 (Napoleonic Code) abolished feudal privileges based on birth, established equality before the law, and secured the right to property. Liberal nationalism advocated representative government and freedom of markets (symbolized by the Zollverein customs union of 1834). In Germany, the middle-class Frankfurt Parliament of 1848 failed, after which Otto von Bismarck unified Germany through three wars over seven years with Denmark, Austria, and France, culminating in the proclamation of Prussian King William I as German Emperor at Versailles in January 1871. In Italy, Giuseppe Mazzini\'s Young Italy, Count Cavour\'s diplomatic alliances, and Giuseppe Garibaldi\'s Red Shirts achieved Italian unification under Victor Emmanuel II in 1861.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 25,
            learningOutcomes: [
              'Explain the administrative reforms and civil rights established by the Napoleonic Code 1804',
              'Trace the stages of German unification directed by Otto von Bismarck',
              'Contrast the contributions of Mazzini, Cavour, and Garibaldi in Italian unification',
            ],
            practiceQuestions: [
              {
                question: 'Which customs union formed in 1834 at the initiative of Prussia abolished tariff barriers and reduced currency types from over thirty to two?',
                options: ['Zollverein', 'Frankfurt Diet', 'Carbonari League', 'Congress of Vienna'],
                correctIndex: 0,
                hint: 'A commercial customs union uniting German states economically.',
                explanation: 'Zollverein helped create national economic unity among fragmented German states, paving the way for political unification.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Who was proclaimed the Emperor of unified Germany at the Palace of Versailles in January 1871?',
                options: ['Kaiser William I of Prussia', 'Otto von Bismarck', 'Victor Emmanuel II', 'Napoleon III'],
                correctAnswer: 'Kaiser William I of Prussia',
                marks: 2,
                explanation: 'Prussian King William I was crowned German Emperor in the Hall of Mirrors at Versailles following the Franco-Prussian War.',
              },
            ],
            objectives: [
              {
                code: 'LO-CBSE-G10-SS1.1',
                bloomLevel: 'understand',
                description: 'Analyze the historical forces and ideological movements shaping 19th-century European nation-states.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 2,
        title: 'Geography: Resources and Development',
        description: 'Classification of resources, sustainable development, Rio de Janeiro Earth Summit 1992, Agenda 21, resource planning in India, land use pattern, and soil erosion.',
        officialReference: 'NCERT Class 10 Geography: Contemporary India - II, Chapter 1',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: '2026-2027 CBSE Secondary Curriculum',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g10-geo-ch1-resources-development',
            orderIndex: 1,
            title: 'Sustainable Resource Planning & Soil Conservation',
            description: 'Evaluate Rio 1992 Agenda 21, three stages of Indian resource planning, and soil erosion remediation via terrace farming and strip cropping.',
            lessonContent: 'Resources are technologically accessible, economically feasible, and culturally acceptable elements in nature. The Rio de Janeiro Earth Summit (1992) endorsed Agenda 21 to combat environmental degradation, poverty, and disease through global cooperation. Resource planning in India comprises three steps: 1. Identification and inventory through surveying, mapping, and qualitative estimation; 2. Evolving a planning structure endowed with appropriate technology and institutions; 3. Matching resource development plans with national development goals. Soil erosion—running water cutting deep gullies in badlands like the Chambal basin—is combated by contour ploughing, terrace farming, and strip cropping.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 20,
            learningOutcomes: [
              'Classify resources on the basis of origin, exhaustibility, ownership, and status of development',
              'Outline the three procedural stages of resource planning in India',
              'Evaluate soil conservation techniques including contour bunding and shelterbelts',
            ],
            practiceQuestions: [
              {
                question: 'What global environmental declaration was signed by world leaders in 1992 at the UN Conference on Environment and Development (UNCED) in Rio de Janeiro?',
                options: ['Agenda 21', 'Kyoto Protocol', 'Paris Accord', 'Montreal Protocol'],
                correctIndex: 0,
                hint: 'A comprehensive action plan for achieving sustainable development in the 21st century.',
                explanation: 'Agenda 21 was adopted at Rio 1992 to promote sustainable development through global, national, and local community action.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is deep erosion caused by running water cutting through clayey soil to form deep channels called?',
                options: ['Gully erosion (creating badlands / ravines)', 'Sheet erosion', 'Wind deflation', 'Glacial plucking'],
                correctAnswer: 'Gully erosion (creating badlands / ravines)',
                marks: 2,
                explanation: 'Running water cuts through clayey soils making deep channels called gullies, rendering land unfit for cultivation (badland).',
              },
            ],
            objectives: [
              {
                code: 'LO-CBSE-G10-SS2.1',
                bloomLevel: 'apply',
                description: 'Apply sustainable resource management principles to environmental planning and soil conservation.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 3,
        title: 'Political Science: Power Sharing and Federalism',
        description: 'Comparative case studies of Belgium and Sri Lanka, majoritarianism vs accommodation, forms of power sharing (horizontal, vertical, community, coalitions), and Indian federal architecture.',
        officialReference: 'NCERT Class 10 Political Science: Democratic Politics - II, Chapters 1 & 2',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: '2026-2027 CBSE Secondary Curriculum',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g10-pol-ch1-power-sharing-federalism',
            orderIndex: 1,
            title: 'Accommodation in Belgium vs Majoritarianism & 3-Tier Federalism',
            description: 'Examine ethnic accommodation in Belgium, catastrophic civil war in Sri Lanka under 1956 Sinhala Act, and 73rd/74th Panchayati Raj decentralization.',
            lessonContent: 'Power sharing is the essence of democracy. Belgium avoided civil conflict by amending its constitution four times between 1970 and 1993, establishing equal Dutch and French ministerial representation in central government, autonomous regional governments, and cultural community governments. Conversely, Sri Lanka\'s 1956 Sinhala Only Act fostered majoritarian alienation among Sri Lankan Tamils, precipitating a decades-long civil war. In India, power is shared horizontally between Legislature, Executive, and Judiciary (checks and balances) and vertically between Union, State, and Local governments (Panchayats and Municipalities introduced by the 73rd and 74th Constitutional Amendments in 1992).',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 25,
            learningOutcomes: [
              'Contrast Belgian constitutional accommodation with Sri Lankan majoritarianism',
              'Differentiate horizontal separation of powers from vertical federal devolution',
              'Explain the features of Indian democratic decentralization enacted in 1992',
            ],
            practiceQuestions: [
              {
                question: 'Which constitutional mechanism represents horizontal division of power sharing?',
                options: ['Separation of powers between Legislature, Executive, and Judiciary', 'Division between Union and State governments', 'Reservation of seats for Panchayats', 'Community government in linguistic councils'],
                correctIndex: 0,
                hint: 'Organs of government placed at the same level exercising different powers with mutual checks and balances.',
                explanation: 'Horizontal distribution places the legislature, executive, and judiciary at the same level to check one another.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which constitutional amendment in India granted constitutional status to rural local self-governing bodies (Panchayati Raj)?',
                options: ['73rd Constitutional Amendment Act, 1992', '42nd Constitutional Amendment Act, 1976', '44th Constitutional Amendment Act, 1978', '86th Constitutional Amendment Act, 2002'],
                correctAnswer: '73rd Constitutional Amendment Act, 1992',
                marks: 2,
                explanation: 'The 73rd Amendment created a constitutionally mandated three-tier Panchayati Raj system with regular elections and one-third reservation for women.',
              },
            ],
            objectives: [
              {
                code: 'LO-CBSE-G10-SS3.1',
                bloomLevel: 'analyze',
                description: 'Critique institutional arrangements for power sharing, ethnic accommodation, and federal decentralization.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 4,
        title: 'Economics: Sectors of the Indian Economy & Money and Credit',
        description: 'Primary, secondary, and tertiary sectors, disguised unemployment, MGNREGA 2005, barter system vs money, modern forms of money, commercial banks, formal vs informal credit sources, and Self-Help Groups (SHGs).',
        officialReference: 'NCERT Class 10 Economics: Understanding Economic Development, Chapters 2 & 3',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: '2026-2027 CBSE Secondary Curriculum',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g10-eco-ch1-money-credit-sectors',
            orderIndex: 1,
            title: 'Formal vs Informal Credit, SHGs & MGNREGA 2005',
            description: 'Evaluate collateral traps in informal moneylender borrowing, the micro-credit revolution of Self-Help Groups, and the statutory right to work under MGNREGA.',
            lessonContent: 'Credit is crucial for economic development. Credit sources are divided into: 1. Formal Sector (Commercial banks and cooperatives) supervised by the Reserve Bank of India (RBI), which charges reasonable interest rates and ensures loans are extended to small farmers and entrepreneurs, though requiring collateral (security assets); 2. Informal Sector (moneylenders, traders, relatives) charging exorbitant interest without oversight, trapping borrowers in severe debt traps. Self-Help Groups (SHGs)—consisting of 15-20 rural women pooling savings—provide collateral-free micro-credit, fostering economic independence. To combat rural underemployment, the Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA 2005) legally guarantees 100 days of wage employment annually to every rural household.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 20,
            learningOutcomes: [
              'Examine the supervisory role of the Reserve Bank of India over formal banking operations',
              'Contrast terms of credit between formal banking institutions and informal moneylenders',
              'Explain how Self-Help Groups (SHGs) overcome the absence of collateral for poor women',
            ],
            practiceQuestions: [
              {
                question: 'Which regulatory authority monitors commercial banks to ensure they maintain minimum cash reserves and lend to priority sectors like agriculture?',
                options: ['Reserve Bank of India (RBI)', 'Ministry of Finance', 'State Bank of India', 'Securities and Exchange Board of India (SEBI)'],
                correctIndex: 0,
                hint: 'India\'s central monetary authority.',
                explanation: 'The RBI monitors formal commercial banks to guarantee solvency and ensure equitable distribution of credit beyond profit-maximizing businesses.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Under MGNREGA 2005, what compensation is mandated if the government fails to provide employment within 15 days of application?',
                options: ['Daily unemployment allowance', 'Permanent government job', 'Free agricultural land', 'Exemption from income taxes'],
                correctAnswer: 'Daily unemployment allowance',
                marks: 2,
                explanation: 'MGNREGA makes work a legal entitlement; failure to provide employment within 15 days triggers a statutory daily unemployment allowance.',
              },
            ],
            objectives: [
              {
                code: 'LO-CBSE-G10-SS4.1',
                bloomLevel: 'apply',
                description: 'Evaluate credit access disparities and legislative social security interventions in rural economies.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 2. CLASS 10 ENGLISH LANGUAGE & LITERATURE (CBSE Code 184)
  // Textbook: First Flight & Footprints Without Feet
  // =========================================================================
  {
    code: 'english',
    name: 'Class 10 English Language & Literature (NCERT)',
    gradeLevel: 'grade-10',
    boardCode: 'CBSE',
    icon: '📖',
    color: 'blue',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: A Letter to God & Dust of Snow',
        description: 'G.L. Fuentes\' story of Lencho\'s unshakeable faith and irony of human benevolence, alongside Robert Frost\'s transformative nature poems.',
        officialReference: 'NCERT Class 10 English: First Flight, Chapter 1',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: '2026-2027 CBSE Secondary Curriculum',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g10-eng-ch1-letter-to-god',
            orderIndex: 1,
            title: 'Irony and Faith in "A Letter to God"',
            description: 'Analyze Lencho\'s absolute faith, situational irony regarding the post office employees, and Frostian symbolism in "Dust of Snow".',
            lessonContent: 'In "A Letter to God" by G.L. Fuentes, peasant farmer Lencho loses his entire ripe corn crop to a catastrophic hailstorm. With complete, naive faith in God, he writes a letter requesting 100 pesos. The kind-hearted postmaster, moved by this profound faith, collects 70 pesos from his salary and colleagues to send back signed "God". Situational irony strikes when Lencho, counting only 70 pesos, believes God could never make a mistake and concludes the post office staff are a "bunch of crooks" who embezzled 30 pesos. The story masterfully juxtaposes naive faith with human altruism and cynicism.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 20,
            learningOutcomes: [
              'Analyze the narrative situational irony in Lencho\'s reaction to the postmaster\'s charity',
              'Explain the central theme of faith versus human fallibility',
              'Write analytical character sketches using textual evidence',
            ],
            practiceQuestions: [
              {
                question: 'What is the situational irony at the conclusion of "A Letter to God"?',
                options: ['The very post office staff who sacrificed their money to help Lencho are accused by him of being a "bunch of crooks"', 'Lencho finds 1,000 pesos instead of 100', 'The postmaster steals the letter', 'Lencho discovers the letter was never sent'],
                correctIndex: 0,
                hint: 'The outcome is the exact opposite of what the altruistic postmaster expected.',
                explanation: 'Lencho assumed the shortage was due to post office theft, calling his secret benefactors crooks.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'In Robert Frost\'s poem "Dust of Snow", what action by a crow changes the poet\'s melancholy mood?',
                options: ['Shaking down dust of snow from a poisonous hemlock tree onto the poet', 'Singing a sweet melody', 'Flying away with a twig', 'Building a nest'],
                correctAnswer: 'Shaking down dust of snow from a poisonous hemlock tree onto the poet',
                marks: 2,
                explanation: 'Frost shows how ordinary, unglamorous nature elements (a crow and hemlock tree) can lift despondency and save a day from despair.',
              },
            ],
            objectives: [
              {
                code: 'LO-CBSE-G10-ENG1.1',
                bloomLevel: 'understand',
                description: 'Analyze literary irony, character psychology, and poetic symbolism in modern English literature.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 2,
        title: 'Chapter 2: Nelson Mandela: Long Walk to Freedom',
        description: 'Excerpts from Nelson Mandela\'s autobiography on the historic inauguration at Union Buildings, Pretoria, the victory over apartheid, and twin obligations of human dignity.',
        officialReference: 'NCERT Class 10 English: First Flight, Chapter 2',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://ncert.nic.in/textbook.php',
        syllabusVersion: '2026-2027 CBSE Secondary Curriculum',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g10-eng-ch2-nelson-mandela',
            orderIndex: 1,
            title: 'Courage, Freedom & Twin Obligations of Man',
            description: 'Reflect on Mandela\'s definition of courage as the triumph over fear, rainbow nation inauguration, and liberation of both the oppressed and the oppressor.',
            lessonContent: 'On 10 May 1994, Nelson Mandela was sworn in as South Africa\'s first Black President at the Union Buildings in Pretoria, ending the brutal system of Apartheid. Mandela reflects that "courage was not the absence of fear, but the triumph over it. The brave man is not he who does not feel afraid, but he who conquers that fear." He articulates man\'s twin obligations: obligation to family and parents, and obligation to community and country. True freedom must emancipate not only the oppressed from chains, but also the oppressor from the prison of hatred and prejudice.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 20,
            learningOutcomes: [
              'Summarize Nelson Mandela\'s philosophical perspective on courage and freedom',
              'Explain the concept of "twin obligations" every individual possesses',
              'Interpret rhetorical devices used in historic political speeches',
            ],
            practiceQuestions: [
              {
                question: 'How did Nelson Mandela define true courage in his autobiography "Long Walk to Freedom"?',
                options: ['Not the absence of fear, but the triumph over it', 'Being physically stronger than one\'s adversaries', 'Never experiencing doubt', 'Refusing all negotiation with authorities'],
                correctIndex: 0,
                hint: 'Courage is overcoming fear rather than having no fear at all.',
                explanation: 'Mandela learned that courage is not feeling fearless, but having the resolve to conquer fear in the face of peril.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'According to Mandela, why must the oppressor be liberated alongside the oppressed?',
                options: ['The oppressor is locked behind bars of prejudice and narrow-mindedness, robbed of his own humanity', 'The oppressor needs economic restitution', 'The oppressor always surrenders voluntarily', 'Apartheid was beneficial to international diplomacy'],
                correctAnswer: 'The oppressor is locked behind bars of prejudice and narrow-mindedness, robbed of his own humanity',
                marks: 2,
                explanation: 'Mandela recognized that a man who takes away another\'s freedom is a prisoner of hatred; both are alike robbed of humanity.',
              },
            ],
            objectives: [
              {
                code: 'LO-CBSE-G10-ENG2.1',
                bloomLevel: 'understand',
                description: 'Examine moral philosophy, human rights discourse, and autobiographical narratives.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 3. CLASS 10 INFORMATION TECHNOLOGY (CBSE Skill Subject Code 402)
  // Total Marks: 100 (50 Theory + 50 Practical Assessment)
  // =========================================================================
  {
    code: 'information-technology',
    name: 'Class 10 Information Technology (Code 402, CBSE)',
    gradeLevel: 'grade-10',
    boardCode: 'CBSE',
    icon: '💻',
    color: 'teal',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Unit 1: Digital Documentation (Advanced)',
        description: 'Styles and formatting in LibreOffice Writer / MS Word, inserting and positioning images, text wrapping, creating drawing objects, creating and updating Table of Contents, and Mail Merge.',
        officialReference: 'CBSE Class 10 Information Technology (Subject Code 402), Part B: Subject Specific Skills, Unit 1',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://cbseacademic.nic.in/curriculum_2026.html',
        syllabusVersion: '2026-2027 CBSE Secondary Curriculum',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g10-it-ch1-digital-docs',
            orderIndex: 1,
            title: 'Styles, Table of Contents & Mail Merge Automation',
            description: 'Apply character/paragraph styles, generate hierarchical Table of Contents from heading tags, and execute Mail Merge with recipient data sources.',
            lessonContent: 'Digital documentation proficiency requires: 1. Styles: Reusable format packages (Paragraph, Character, Frame, Page, List styles) that ensure document consistency and enable one-click global updates. 2. Images: Inserting raster and vector graphics, setting alignment, grouping drawing shapes, and configuring text wrapping (Wrap Off, Page Wrap, Optimal Page Wrap, Wrap Through). 3. Table of Contents (TOC): Automatically compiled by the word processor from Heading 1, 2, 3 styles with hyperlink cross-references. 4. Mail Merge: Automates personalized mass mailing by merging a main document (letter/certificate template containing merge fields) with a structured data source (spreadsheet/database containing names, addresses), producing individualized output files with zero repetitive typing.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 25,
            learningOutcomes: [
              'Create custom paragraph and character styles in a digital word processor',
              'Generate and format an automatic Table of Contents based on document heading levels',
              'Execute a multi-recipient Mail Merge workflow linking a main template to a data source table',
            ],
            practiceQuestions: [
              {
                question: 'Which word processing feature merges a standardized form letter template with a database table containing names and addresses to generate customized personalized letters?',
                options: ['Mail Merge', 'Track Changes', 'Format Painter', 'Macro Recorder'],
                correctIndex: 0,
                hint: 'A tool used to send bulk personalized letters or certificates efficiently.',
                explanation: 'Mail Merge combines a main document template with a recipient data source to generate personalized documents.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is the primary advantage of utilizing predefined Styles in a long multi-chapter research report?',
                options: ['Ensures consistent visual formatting across the document and allows instant global updates by modifying style definitions', 'Automatically compresses the file size to zero', 'Disables spell check', 'Removes the need for page numbers'],
                correctAnswer: 'Ensures consistent visual formatting across the document and allows instant global updates by modifying style definitions',
                marks: 2,
                explanation: 'Styles enforce design consistency and allow updating every corresponding heading throughout a 500-page document simply by modifying the style.',
              },
            ],
            objectives: [
              {
                code: 'LO-CBSE-G10-IT1.1',
                bloomLevel: 'apply',
                description: 'Apply digital styling, automated document indexing, and data-driven mail merge workflows.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 3,
        title: 'Unit 3: Database Management System (DBMS & SQL)',
        description: 'Relational Database concepts (RDBMS), tables, records (tuples), fields (attributes), Primary Key and Foreign Key constraints, data types, creating queries using SQL (SELECT, INSERT, UPDATE, DELETE), and forms/reports in LibreOffice Base.',
        officialReference: 'CBSE Class 10 Information Technology (Subject Code 402), Part B: Subject Specific Skills, Unit 3',
        sourceProvenance: 'VERIFIED_NCERT',
        officialSourceUrl: 'https://cbseacademic.nic.in/curriculum_2026.html',
        syllabusVersion: '2026-2027 CBSE Secondary Curriculum',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'cbse-g10-it-ch3-rdbms-sql',
            orderIndex: 1,
            title: 'Relational Keys & SQL Data Querying',
            description: 'Design relational tables, enforce Primary Key uniqueness and Foreign Key referential integrity, and execute SQL statements with WHERE clauses.',
            lessonContent: 'A Relational Database Management System (RDBMS) organizes information into two-dimensional tables consisting of rows (tuples/records) and columns (attributes/fields). A Primary Key is an attribute or combination of attributes that uniquely identifies each record in a table (cannot accept NULL or duplicate values). A Foreign Key is an attribute in one table that references the Primary Key of another table, enforcing referential integrity. Structured Query Language (SQL) commands: Data Definition Language (DDL: `CREATE`, `ALTER`, `DROP`) and Data Manipulation Language (DML: `SELECT`, `INSERT`, `UPDATE`, `DELETE`). Basic query syntax: `SELECT col1, col2 FROM table_name WHERE condition ORDER BY col1 ASC;`.',
            contentType: 'interactive_lesson',
            difficulty: 'adventurer',
            durationMinutes: 25,
            learningOutcomes: [
              'Differentiate between Primary Key and Foreign Key constraints in relational database design',
              'Construct DML SQL queries utilizing SELECT, WHERE, AND, OR, and ORDER BY clauses',
              'Explain referential integrity across linked master and transaction tables',
            ],
            practiceQuestions: [
              {
                question: 'Which constraint ensures that a column cannot have duplicate values and cannot contain NULL values, thereby uniquely identifying every row in a table?',
                options: ['Primary Key constraint', 'Foreign Key constraint', 'Default constraint', 'Check constraint'],
                correctIndex: 0,
                hint: 'The foundational key of relational tables.',
                explanation: 'A Primary Key uniquely identifies each row; by definition it must be unique and cannot be null.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which SQL keyword is used to retrieve only records that satisfy a specified filter condition in a database table?',
                options: ['WHERE', 'GROUP BY', 'HAVING', 'JOIN'],
                correctAnswer: 'WHERE',
                marks: 2,
                explanation: 'The WHERE clause in SQL filters records to select only those rows that fulfill the specified criterion.',
              },
            ],
            objectives: [
              {
                code: 'LO-CBSE-G10-IT3.1',
                bloomLevel: 'apply',
                description: 'Model relational schemas, enforce key integrity constraints, and query databases using SQL.',
              },
            ],
          },
        ],
      },
    ],
  },
];
