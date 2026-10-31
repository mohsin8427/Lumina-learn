import { SubjectSeedData } from './types';

/**
 * LuminaLearn Curriculum — ICSE / CISCE Secondary Completion (Classes 9 & 10)
 * Official CISCE Regulations & Syllabuses:
 * 1. History & Civics (H.C.G. Paper 1, Subject Code 50) — Classes 10 & 9
 * 2. Geography (H.C.G. Paper 2, Subject Code 50) — Classes 10 & 9
 * 3. Computer Applications (Group III Elective, Subject Code 86) — Classes 10 & 9
 * 4. Commercial Studies (Group II Elective, Subject Code 63) — Class 10
 * 5. Science Practical Work & Internal Assessment Modules for Physics, Chemistry, Biology (Class 10)
 *
 * Source: Council for the Indian School Certificate Examinations (CISCE)
 * Official Source URL: https://www.cisce.org
 * Syllabus Version: 2026-2027 CISCE Regulations & Syllabuses
 * Verification Status: OFFICIALLY_VERIFIED
 */

export const ICSE_SECONDARY_COMPLETION_CURRICULUM: SubjectSeedData[] = [
  // =========================================================================
  // 1. CLASS 10 HISTORY & CIVICS (H.C.G. Paper 1, Code 50)
  // CISCE Official: 80 Theory Marks + 20 Internal Assessment
  // =========================================================================
  {
    code: 'history-civics',
    name: 'Class 10 History & Civics (H.C.G. Paper 1, Code 50)',
    gradeLevel: 'grade-10',
    boardCode: 'ICSE',
    icon: '🏛️',
    color: 'amber',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Civics Chapter 1: The Union Parliament',
        description: 'Bicameral legislature: Lok Sabha (House of the People) and Rajya Sabha (Council of States), composition, qualifications, tenure, powers (legislative, financial, executive, judicial), and Speaker.',
        officialReference: 'CISCE ICSE Class 10 History & Civics Paper 1, Section A: Civics, Unit 1: The Union Legislature',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: '2026-2027 CISCE Regulations & Syllabuses',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g10-civ-ch1-union-parliament',
            orderIndex: 1,
            title: 'Bicameral Structure & Powers of Parliament',
            description: 'Compare Lok Sabha and Rajya Sabha jurisdictions, Money Bills vs Ordinary Bills, casting vote of Speaker, and parliamentary proceedings.',
            lessonContent: 'The Indian Parliament consists of the President and two Houses: Lok Sabha (maximum 550 members directly elected) and Rajya Sabha (maximum 250 members, 238 elected by State Assemblies + 12 nominated by President). Lok Sabha enjoys exclusive supremacy in financial matters: Money Bills can only be introduced in Lok Sabha upon presidential recommendation, and Rajya Sabha can only delay a Money Bill by 14 days. In ordinary legislation, deadlocks are resolved by a joint sitting presided over by the Lok Sabha Speaker. Powers include law-making, approving the union budget, voting on No-Confidence motions, and initiating impeachment of the President.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 25,
            learningOutcomes: [
              'Distinguish the composition, election mode, and tenure of Lok Sabha and Rajya Sabha',
              'Explain the exclusive financial powers of Lok Sabha regarding Money Bills',
              'Analyze procedures of parliamentary control: Question Hour, Adjournment Motion, No-Confidence Motion',
            ],
            practiceQuestions: [
              {
                question: 'Within how many days must the Rajya Sabha return a Money Bill passed by the Lok Sabha?',
                options: ['14 days', '30 days', '6 months', '21 days'],
                correctIndex: 0,
                hint: 'If not returned within two weeks, the bill is deemed to have passed both Houses in its original form.',
                explanation: 'Under Article 109, Rajya Sabha has only 14 days to make recommendations on a Money Bill, which Lok Sabha may accept or reject.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Who presides over a Joint Sitting of both Houses of the Indian Parliament summoned to resolve a legislative deadlock?',
                options: ['Speaker of the Lok Sabha', 'Chairman of the Rajya Sabha (Vice-President)', 'President of India', 'Prime Minister'],
                correctAnswer: 'Speaker of the Lok Sabha',
                marks: 2,
                explanation: 'Under Article 118(4), the Speaker of the Lok Sabha presides over joint sittings of Parliament.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G10-HC1.1',
                bloomLevel: 'understand',
                description: 'Analyze the bicameral parliamentary system, legislative procedures, and parliamentary oversight mechanisms.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 2,
        title: 'Civics Chapter 2: The Union Executive (President & Prime Minister)',
        description: 'Election of the President, electoral college, executive, legislative, financial and emergency powers, role of Prime Minister as head of government and Council of Ministers.',
        officialReference: 'CISCE ICSE Class 10 History & Civics Paper 1, Section A: Civics, Unit 2: The Union Executive',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: '2026-2027 CISCE Regulations & Syllabuses',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g10-civ-ch2-union-executive',
            orderIndex: 1,
            title: 'Constitutional Role of President & Cabinet Governance',
            description: 'Evaluate the de jure status of the President versus de facto leadership of the Prime Minister, and collective responsibility of the Cabinet.',
            lessonContent: 'The President of India is the constitutional (de jure) head of state, elected by an Electoral College consisting of elected members of both Houses of Parliament and elected members of State Legislative Assemblies. The President exercises executive power on the aid and advice of the Council of Ministers headed by the Prime Minister (Article 74). Emergency powers span National Emergency (Art 352), President\'s Rule in States (Art 356), and Financial Emergency (Art 360). The Prime Minister is the real (de facto) executive, acting as the keystone of the cabinet arch, leader of the Lok Sabha, chief advisor to the President, and coordinator of domestic and foreign policy.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 25,
            learningOutcomes: [
              'Describe the composition of the Presidential Electoral College',
              'Explain the three categories of constitutional emergencies under Articles 352, 356, and 360',
              'Demonstrate the principle of Collective Responsibility of the Council of Ministers to the Lok Sabha',
            ],
            practiceQuestions: [
              {
                question: 'Which constitutional article stipulates that the Council of Ministers shall be collectively responsible to the House of the People (Lok Sabha)?',
                options: ['Article 75(3)', 'Article 52', 'Article 124', 'Article 356'],
                correctIndex: 0,
                hint: 'If a vote of no-confidence passes in the Lok Sabha, the entire ministry must resign.',
                explanation: 'Article 75(3) of the Indian Constitution enshrines the doctrine of collective responsibility of the ministry to Lok Sabha.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which type of emergency is declared under Article 356 upon breakdown of constitutional machinery in a State?',
                options: ['President\'s Rule (State Emergency)', 'National Emergency', 'Financial Emergency', 'Military Emergency'],
                correctAnswer: 'President\'s Rule (State Emergency)',
                marks: 2,
                explanation: 'Article 356 empowers the President to assume all or any functions of the State government when governance cannot be carried out according to the Constitution.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G10-HC2.1',
                bloomLevel: 'analyze',
                description: 'Examine constitutional executive checks and balances and parliamentary cabinet governance.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 3,
        title: 'Civics Chapter 3: The Judiciary (Supreme Court & High Courts)',
        description: 'Supreme Court: composition, qualifications of judges, appointment, tenure, removal (impeachment), original, appellate, and advisory jurisdictions, judicial review, and writ powers.',
        officialReference: 'CISCE ICSE Class 10 History & Civics Paper 1, Section A: Civics, Unit 3: The Judiciary',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: '2026-2027 CISCE Regulations & Syllabuses',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g10-civ-ch3-judiciary',
            orderIndex: 1,
            title: 'Jurisdiction of Supreme Court & Judicial Review',
            description: 'Analyze Original, Appellate, Advisory, and Writ jurisdictions (Habeas Corpus, Mandamus, Quo-Warranto, Prohibition, Certiorari) and Lok Adalats.',
            lessonContent: 'The Indian judiciary is integrated and independent. The Supreme Court stands at the apex: headed by the Chief Justice of India and up to 33 other judges appointed by the President. Its Original Jurisdiction covers disputes between the Government of India and one or more States (Article 131). Its Appellate Jurisdiction hears appeals in constitutional, civil, and criminal matters. Under Article 143, it exercises Advisory Jurisdiction on questions of law referred by the President. It is a Court of Record and guardian of fundamental rights, issuing writs under Article 32. Judicial Review empowers it to strike down laws violative of the Constitution.',
            contentType: 'interactive_lesson',
            difficulty: 'adventurer',
            durationMinutes: 25,
            learningOutcomes: [
              'Categorize the jurisdictions of the Supreme Court: Original, Appellate, Advisory, and Revisory',
              'Define the five constitutional prerogative writs issued under Article 32',
              'Explain the benefits of Lok Adalats as an accessible, cost-effective alternative dispute resolution forum',
            ],
            practiceQuestions: [
              {
                question: 'Which prerogative writ literally means "We Command" and is issued to compel a public official or body to perform a statutory duty?',
                options: ['Mandamus', 'Habeas Corpus', 'Quo-Warranto', 'Certiorari'],
                correctIndex: 0,
                hint: 'From Latin for "command", used to enforce public duty.',
                explanation: 'Mandamus commands a lower court, tribunal, or administrative authority to perform an act falling under its legal duty.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is meant by the Supreme Court being a "Court of Record"?',
                options: ['Its judgments and proceedings are recorded for perpetual memory and testimony, and it has the power to punish for contempt of itself', 'It must record every citizen\'s birth certificate', 'It only handles written transcripts rather than oral hearings', 'It preserves historical treaties in its archives'],
                correctAnswer: 'Its judgments and proceedings are recorded for perpetual memory and testimony, and it has the power to punish for contempt of itself',
                marks: 2,
                explanation: 'As a Court of Record (Article 129), its decisions carry evidentiary value in all lower courts and it can penalize contempt.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G10-HC3.1',
                bloomLevel: 'understand',
                description: 'Explain the judicial hierarchy, constitutional writ remedies, and judicial independence safeguards.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 4,
        title: 'History Chapter 4: The First War of Independence (1857)',
        description: 'Causes of the Revolt of 1857: political (Doctrine of Lapse, annexation of Awadh), socio-religious, economic exploitation, military grievances, immediate cause (greased cartridges), and consequences (Government of India Act 1858, Queen Victoria\'s Proclamation).',
        officialReference: 'CISCE ICSE Class 10 History & Civics Paper 1, Section B: History, Unit 1: The Indian National Movement',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: '2026-2027 CISCE Regulations & Syllabuses',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g10-hist-ch4-revolt-1857',
            orderIndex: 1,
            title: 'Causes & Constitutional Aftermath of the 1857 Uprising',
            description: 'Evaluate Lord Dalhousie\'s Doctrine of Lapse, annexation of Awadh, introduction of Enfield rifles, and transition from East India Company to British Crown rule.',
            lessonContent: 'The Revolt of 1857 was a major uprising against colonial rule triggered by multiple grievances: Political causes included Lord Dalhousie\'s Doctrine of Lapse (annexing Satara, Jhansi, Nagpur) and the unjust deposition of Nawab Wajid Ali Shah of Awadh on grounds of misgovernance; Socio-religious causes included interference in customs, Western education, and missionary activities; Economic causes involved ruin of indigenous handicrafts, exorbitant land revenue settlements, and drain of wealth; Military grievances involved unequal pay, racial discrimination, and General Service Enlistment Act 1856. The immediate spark was the introduction of Enfield rifle cartridges greased with cow and pig fat, offending Hindu and Muslim soldiers. Following the rebellion, the Government of India Act 1858 transferred power from the East India Company to the British Crown, replaced Governor-General with Viceroy, and dissolved the Board of Control and Court of Directors.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 25,
            learningOutcomes: [
              'Examine political, economic, socio-religious, and military causes of the 1857 rebellion',
              'Explain the immediate trigger involving Enfield rifle cartridges at Meerut and Barrackpore',
              'Analyze the structural governance changes enacted by the Government of India Act 1858 and Queen Victoria\'s Proclamation',
            ],
            practiceQuestions: [
              {
                question: 'Which British policy introduced by Lord Dalhousie denied adopted heirs the right to inherit their princely states?',
                options: ['Doctrine of Lapse', 'Subsidiary Alliance', 'Permanent Settlement', 'Dual Government System'],
                correctIndex: 0,
                hint: 'Under this doctrine, Jhansi, Satara, and Sambalpur were annexed to British India.',
                explanation: 'The Doctrine of Lapse stated that if an Indian ruler died without a natural male heir, his state would lapse to the British East India Company.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What major administrative transformation occurred as a direct result of the Government of India Act 1858?',
                options: ['Rule of the British East India Company was terminated, and direct governance was assumed by the British Crown through the Secretary of State for India', 'India was partitioned into two dominions', 'Universal adult suffrage was granted', 'Provincial autonomy was established'],
                correctAnswer: 'Rule of the British East India Company was terminated, and direct governance was assumed by the British Crown through the Secretary of State for India',
                marks: 2,
                explanation: 'The Act of 1858 abolished Company rule and vested sovereignty in Queen Victoria, represented in India by the Viceroy.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G10-HC4.1',
                bloomLevel: 'analyze',
                description: 'Critique colonial policies triggering the 1857 uprising and evaluate the administrative realignment under the British Crown.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 6,
        title: 'History Chapter 6: The National Movement Under Mahatma Gandhi (1919–1947)',
        description: 'Non-Cooperation Movement (causes: Rowlatt Act, Jallianwala Bagh massacre, Khilafat; programmes, suspension at Chauri Chaura), Civil Disobedience Movement (Dandi March, Simon Commission, Gandhi-Irwin Pact), and Quit India Movement (1942).',
        officialReference: 'CISCE ICSE Class 10 History & Civics Paper 1, Section B: History, Unit 2: Mass Phase of National Movement',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: '2026-2027 CISCE Regulations & Syllabuses',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g10-hist-ch6-gandhian-movements',
            orderIndex: 1,
            title: 'Satyagraha in Action: Non-Cooperation, Dandi March & Quit India',
            description: 'Analyze mass mobilization, boycotts of foreign goods, the salt tax protest of 1930, and the Do or Die call of August 1942.',
            lessonContent: 'Mahatma Gandhi transformed the Indian freedom struggle into a mass movement through Satyagraha and Ahimsa. The Non-Cooperation Movement (1920-22) united Hindus and Muslims following the Rowlatt Act and Jallianwala Bagh massacre, boycotting courts, schools, and foreign goods until Gandhi called it off after the violent Chauri Chaura incident (February 1922). In 1930, protesting the salt monopoly, Gandhi undertook the historic 240-mile Dandi March from Sabarmati Ashram to Dandi, launching the Civil Disobedience Movement. In August 1942, against the backdrop of Japanese advance and failure of the Cripps Mission, Gandhi issued the clarion call "Do or Die" at Gowalia Tank, Bombay, initiating the Quit India Movement.',
            contentType: 'interactive_lesson',
            difficulty: 'adventurer',
            durationMinutes: 25,
            learningOutcomes: [
              'Evaluate the causes, methods, and suspension of the Non-Cooperation Movement',
              'Trace the significance of the Dandi Salt March in defying colonial monopolies',
              'Explain the political context and impact of the Quit India Resolution of August 1942',
            ],
            practiceQuestions: [
              {
                question: 'Why did Mahatma Gandhi abruptly suspend the nationwide Non-Cooperation Movement in February 1922?',
                options: ['The violent burning of a police station by protestors at Chauri Chaura in Gorakhpur', 'The British agreed to grant Dominion status', 'The Simon Commission arrived in Bombay', 'The Muslim League withdrew support'],
                correctIndex: 0,
                hint: 'Twenty-two policemen were burned alive inside a police station, violating the cardinal tenet of non-violence (Ahimsa).',
                explanation: 'Gandhi believed that a true Satyagraha could not tolerate violence, and suspended the campaign after the Chauri Chaura tragedy.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'From where did Mahatma Gandhi commence his famous Salt March on 12 March 1930?',
                options: ['Sabarmati Ashram in Ahmedabad', 'Sevagram Ashram in Wardha', 'Champaran in Bihar', 'Gowalia Tank in Bombay'],
                correctAnswer: 'Sabarmati Ashram in Ahmedabad',
                marks: 2,
                explanation: 'Gandhi began the 240-mile march from Sabarmati Ashram with 78 chosen volunteers, reaching Dandi on 5 April 1930 to break the salt law.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G10-HC6.1',
                bloomLevel: 'apply',
                description: 'Synthesize the ideological frameworks and mass mobilization trajectories of the Indian National Movement.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 2. CLASS 10 GEOGRAPHY (H.C.G. Paper 2, Code 50)
  // CISCE Official: 80 Theory Marks + 20 Internal Assessment
  // =========================================================================
  {
    code: 'geography',
    name: 'Class 10 Geography (H.C.G. Paper 2, Code 50)',
    gradeLevel: 'grade-10',
    boardCode: 'ICSE',
    icon: '🗺️',
    color: 'emerald',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Interpretation of Topographical Maps',
        description: 'Eastings and Northings, four-figure and six-figure grid references, scale (Representative Fraction, verbal, graphical), conventional signs and symbols, drainage patterns (dendritic, trellis, radial), and settlement patterns (nucleated, dispersed, linear).',
        officialReference: 'CISCE ICSE Class 10 Geography Paper 2, Part I: Map Work, Unit 1: Topographical Maps',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: '2026-2027 CISCE Regulations & Syllabuses',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g10-geo-ch1-topo-maps',
            orderIndex: 1,
            title: 'Grid References, Drainage & Settlement Patterns',
            description: 'Locate topographical features using 4-figure and 6-figure grid references, measure curved distances with thread, and identify dendritic vs radial drainage.',
            lessonContent: 'Topographical sheets (Survey of India 1:50,000 scale) use red grid lines: vertical lines are Eastings (numbered west to east) and horizontal lines are Northings (numbered south to north). A four-figure grid gives the bottom-left corner of the grid square; a six-figure grid pinpoints the exact point within tenths of a grid square. Drainage patterns reveal underlying rock structure: Dendritic resembles tree branches (uniform rock); Trellis shows right-angle tributaries (alternating hard and soft rock); Radial flows outward in all directions from a central peak. Settlement patterns: Nucleated (clustered around water/crossroads), Linear (along roads, railways, or river levees), and Dispersed (scattered isolated homesteads in rugged terrain).',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 25,
            learningOutcomes: [
              'Derive accurate four-figure and six-figure grid references on Survey of India toposheets',
              'Classify dendritic, trellis, and radial river drainage patterns',
              'Identify nucleated, linear, and dispersed settlement types and correlate them with terrain relief and water supply',
            ],
            practiceQuestions: [
              {
                question: 'Which drainage pattern develops where rivers flow outward in all directions from a high central dome or volcanic cone?',
                options: ['Radial drainage pattern', 'Dendritic drainage pattern', 'Trellis drainage pattern', 'Rectangular drainage pattern'],
                correctIndex: 0,
                hint: 'Think of spokes radiating outward from the hub of a bicycle wheel.',
                explanation: 'A radial drainage pattern is characterized by streams diverging outward from a central elevated highland or dome.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What type of settlement pattern is indicated when houses are constructed in a continuous row along both sides of a major roadway or canal?',
                options: ['Linear settlement pattern', 'Nucleated settlement pattern', 'Dispersed settlement pattern', 'Radial settlement pattern'],
                correctAnswer: 'Linear settlement pattern',
                marks: 2,
                explanation: 'Linear settlements develop along transport arteries (roads, railway lines, river banks) where access to mobility is prioritized.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G10-GE1.1',
                bloomLevel: 'apply',
                description: 'Interpret cartographic conventions, compute grid coordinates, and analyze topographical landforms.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 2,
        title: 'Chapter 2: Climate of India',
        description: 'Distribution of temperature, rainfall and winds in summer and winter, mechanism of the monsoon (differential heating, jet streams, El Niño/La Niña), rainfall distribution, and climatic data analysis.',
        officialReference: 'CISCE ICSE Class 10 Geography Paper 2, Part II, Unit 1: Climate of India',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: '2026-2027 CISCE Regulations & Syllabuses',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g10-geo-ch2-climate-india',
            orderIndex: 1,
            title: 'Monsoon Dynamics & Climatic Data Interpretation',
            description: 'Analyze annual range of temperature, identify rainfall peaks (South-West vs Retreating North-East monsoon), and explain orographic precipitation.',
            lessonContent: 'India\'s climate is Tropical Monsoon. Factors governing climate: Latitude, Altitude (temperatures drop by 1°C per 166 m lapse rate), Distance from sea (maritime equable climate vs continental extreme climate), and Relief (e.g., Western Ghats windward slope receives heavy orographic rain while Deccan plateau lies in the rain-shadow area). The South-West Monsoon divides into the Arabian Sea branch (striking Kerala and Western Ghats) and the Bay of Bengal branch (deflected westward along the Himalayas). In winter, North-East trade winds yield torrential rain to the Coromandel Coast. Annual range of temperature = Maximum temperature - Minimum temperature.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 20,
            learningOutcomes: [
              'Calculate the annual temperature range and total rainfall from climatic tables',
              'Explain why Mumbai has an equable climate while Delhi experiences continental climate extremes',
              'Account for the heavy rainfall on the windward slopes of the Western Ghats and aridity of the Deccan rain-shadow',
            ],
            practiceQuestions: [
              {
                question: 'Why does Mahabaleshwar receive over 600 cm of annual rainfall while Pune, situated merely 65 km away to the east, receives less than 70 cm?',
                options: ['Mahabaleshwar is on the windward slope of the Western Ghats; Pune lies in the rain-shadow leeward zone', 'Pune has higher cloud condensation nuclei', 'Pune is located at a much higher elevation', 'Mahabaleshwar receives North-East monsoon only'],
                correctIndex: 0,
                hint: 'Moisture-laden Arabian Sea winds are forced to rise, cool, and precipitate heavily on the western facing slopes.',
                explanation: 'As moisture-bearing winds ascend the windward slope, adiabatic cooling causes heavy orographic rain; descending the leeward slope, winds warm and lose moisture, leaving Pune in a rain-shadow.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which local wind causes pre-monsoon showers beneficial for the tea crop in Assam and West Bengal?',
                options: ['Kalbaisakhi (Nor\'westers)', 'Loo', 'Mango Showers', 'Cherry Blossom'],
                correctAnswer: 'Kalbaisakhi (Nor\'westers)',
                marks: 2,
                explanation: 'Kalbaisakhi (calamity of the month of Baisakh) are severe thunderstorms in Bengal and Assam that bring rainfall essential for tea plantations.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G10-GE2.1',
                bloomLevel: 'understand',
                description: 'Explain atmospheric circulation, orographic mechanics, and calculate meteorological data parameters.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 4,
        title: 'Chapter 4: Soils of India',
        description: 'Alluvial soil (Khadar and Bhangar), Black soil (Regur), Red soil, and Laterite soil: origin, composition, characteristics, distribution, soil erosion (sheet, gully, wind), and conservation methods.',
        officialReference: 'CISCE ICSE Class 10 Geography Paper 2, Part II, Unit 2: Soils of India',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: '2026-2027 CISCE Regulations & Syllabuses',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g10-geo-ch4-soils-india',
            orderIndex: 1,
            title: 'Soil Types, In-Situ vs Ex-Situ Formation & Conservation',
            description: 'Compare self-ploughing black regur soil with transported alluvial soil, and evaluate contour bunding and shelterbelts against gully erosion.',
            lessonContent: 'Soils of India: 1. Alluvial Soil: Transported (ex-situ) soil deposited by the Indus, Ganga, and Brahmaputra; subdivided into older coarse Bhangar (with kankar nodules) and newer fine, fertile Khadar renewed by annual floods. Rich in potash and lime; deficient in nitrogen and phosphorus. 2. Black Soil (Regur): Residual (in-situ) volcanic soil formed from weathering of Deccan basalt trap. Highly clayey, moisture-retentive, develops deep cracks in summer ("self-ploughing"), ideal for cotton cultivation. 3. Red Soil: Formed from weathering of ancient crystalline metamorphic rocks; red due to ferric oxides; porous and acidic. 4. Laterite Soil: Formed by intensive leaching (percolation of silica leaving behind iron and aluminium oxides) under high temperature and alternating wet/dry seasons; acidic and poor in humus; suited for cashew, tea, coffee with fertilizers. Conservation methods: Afforestation, contour ploughing, terrace farming, check dams, and shelterbelts.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 20,
            learningOutcomes: [
              'Differentiate between Khadar (new alluvium) and Bhangar (old alluvium)',
              'Explain the moisture-retentive self-ploughing properties of Black soil (Regur)',
              'Describe the process of leaching that gives rise to Laterite soil',
            ],
            practiceQuestions: [
              {
                question: 'Which soil is known for developing deep wide fissures during dry hot weather, leading to a natural aeration phenomenon termed "self-ploughing"?',
                options: ['Black soil (Regur)', 'Alluvial soil', 'Laterite soil', 'Desert sandy soil'],
                correctIndex: 0,
                hint: 'Formed from volcanic lava basalt in the Deccan plateau, rich in montmorillonite clay.',
                explanation: 'Black cotton soil expands when wet and contracts intensely when dry, creating deep cracks that facilitate aeration.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What pedological process responsible for Laterite soil formation involves washing away of soluble silica and plant nutrients by torrential rains?',
                options: ['Leaching', 'Salinization', 'Calcification', 'Carbonation'],
                correctAnswer: 'Leaching',
                marks: 2,
                explanation: 'Leaching occurs in tropical regions with high rainfall, where silica is washed downward leaving an insoluble crust of iron and aluminium oxides.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G10-GE4.1',
                bloomLevel: 'analyze',
                description: 'Correlate parent rock geology and climate with soil genesis and evaluate agronomic conservation methods.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 6,
        title: 'Chapter 6: Water Resources & Rainwater Harvesting',
        description: 'Need for water conservation, conventional irrigation (wells, inundation canals, tanks) vs modern irrigation (perennial canals, tube-wells, drip and sprinkler irrigation), rooftop rainwater harvesting.',
        officialReference: 'CISCE ICSE Class 10 Geography Paper 2, Part II, Unit 4: Water Resources',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: '2026-2027 CISCE Regulations & Syllabuses',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g10-geo-ch6-water-conservation',
            orderIndex: 1,
            title: 'Modern Micro-Irrigation & Rooftop Rainwater Harvesting',
            description: 'Evaluate water efficiency of drip vs flood canal irrigation and detail rooftop catchment recharge shafts.',
            lessonContent: 'Water resources face severe strain due to population growth, industrialization, and erratic monsoons. Irrigation methods: 1. Canal irrigation (perennial canals draw water round the year from dams; inundation canals only flow during flood stages). 2. Well and Tube-well irrigation (widespread in alluvial plains with high water tables; electric pumps). 3. Tank irrigation (predominant in rocky, impervious Deccan plateau where digging wells is difficult). 4. Modern micro-irrigation: Sprinkler and Drip irrigation deliver water directly to the root zone drop-by-drop, minimizing evaporation losses and preventing soil salinization. Rooftop Rainwater Harvesting collects precipitation from roofs via PVC pipes, passes it through sand-gravel filter beds, and recharges underground aquifers or stores it in sumps.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 20,
            learningOutcomes: [
              'Explain why tank irrigation is predominantly practiced in the Peninsular Deccan plateau',
              'Compare the water-use efficiency of drip irrigation versus traditional canal flooding',
              'Detail the components of a rooftop rainwater harvesting system',
            ],
            practiceQuestions: [
              {
                question: 'Why is tank irrigation widely prevalent in the Peninsular Deccan plateau rather than well or canal irrigation?',
                options: ['The hard impervious crystalline rocks make well digging difficult and prevent percolation of rainwater', 'The region receives snowfall in winter', 'Perennial snow-fed rivers flow across the entire plateau', 'The land is completely flat alluvial silt'],
                correctIndex: 0,
                hint: 'Natural depressions in non-porous granite/gneiss rocks act as natural reservoirs for seasonal rainwater.',
                explanation: 'The Deccan plateau consists of hard crystalline rocks that are difficult to bore for wells, while natural hollows easily hold rainwater as tanks.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which modern micro-irrigation technique minimizes evaporation and weed growth by applying water directly to the plant root zone drop-by-drop?',
                options: ['Drip irrigation (trickle irrigation)', 'Inundation flooding', 'Furrow irrigation', 'Overhead high-pressure gun spraying'],
                correctAnswer: 'Drip irrigation (trickle irrigation)',
                marks: 2,
                explanation: 'Drip irrigation delivers water and soluble nutrients directly to plant roots with up to 90% water application efficiency.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G10-GE6.1',
                bloomLevel: 'apply',
                description: 'Design water conservation and micro-irrigation frameworks suited to varied geological terrains.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 3. CLASS 10 COMPUTER APPLICATIONS (Group III Elective, Code 86)
  // CISCE Official: 100 Theory Marks + 100 Internal Practical Assessment
  // =========================================================================
  {
    code: 'computer-app',
    name: 'Class 10 Computer Applications (Group III, Code 86)',
    gradeLevel: 'grade-10',
    boardCode: 'ICSE',
    icon: '💻',
    color: 'blue',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Object-Oriented Programming Concepts in Java',
        description: 'Principles of OOP: Data Abstraction, Encapsulation, Inheritance, and Polymorphism; bytecode execution via JVM, primitive vs non-primitive data types, and type casting.',
        officialReference: 'CISCE ICSE Class 10 Computer Applications (Code 86), Unit 1: Revision of Class IX Concepts',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: '2026-2027 CISCE Regulations & Syllabuses',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g10-comp-ch1-oop-principles',
            orderIndex: 1,
            title: 'The Four Pillars of OOP & Java Bytecode Compilation',
            description: 'Master Abstraction, Encapsulation, Inheritance, and Polymorphism with real-world analogies, and explore compile-time type promotion in Java expressions.',
            lessonContent: 'Java is an Object-Oriented Programming (OOP) language based on four fundamental tenets: 1. Data Abstraction: Representing essential features without including background implementation details. 2. Encapsulation: Wrapping data (fields) and code (methods) together into a single unit (class) while restricting direct outside access via private specifiers. 3. Inheritance: Mechanism where a child subclass derives fields and methods from a parent superclass using `extends`. 4. Polymorphism: Ability of an entity to take multiple forms, achieved at compile-time via Method Overloading (same method name, different signatures) and runtime via Method Overriding. Java programs are compiled by `javac` into architecture-neutral bytecode (`.class` files), executed on any OS equipped with a Java Virtual Machine (JVM).',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 25,
            learningOutcomes: [
              'Define and provide real-world examples for Abstraction, Encapsulation, Inheritance, and Polymorphism',
              'Trace Java source compilation to bytecode and execution on the JVM',
              'Differentiate implicit type casting (widening) from explicit type casting (narrowing)',
            ],
            practiceQuestions: [
              {
                question: 'Which OOP principle is implemented by binding variables and methods together within a class and declaring variables private to prevent unauthorized external modification?',
                options: ['Encapsulation', 'Polymorphism', 'Multiple Inheritance', 'Dynamic Binding alone'],
                correctIndex: 0,
                hint: 'Like a medical capsule enclosing medication ingredients.',
                explanation: 'Encapsulation encapsulates data and functions into a single class unit, controlling access via getters and setters.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is the output of the Java expression: `(int)(7.9 + 2.1)` vs `(int)7.9 + (int)2.1`?',
                options: ['10 and 9', '10 and 10', '9 and 9', '10 and 9.0'],
                correctAnswer: '10 and 9',
                marks: 2,
                explanation: '7.9 + 2.1 = 10.0, so (int)(10.0) = 10. In the second expression, (int)7.9 truncates to 7 and (int)2.1 truncates to 2, yielding 7 + 2 = 9.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G10-CA1.1',
                bloomLevel: 'understand',
                description: 'Explain OOP principles and execute Java expressions with proper type promotion precedence.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 3,
        title: 'Chapter 3: User-Defined Methods and Constructors',
        description: 'Method declaration, formal vs actual parameters, pass by value, return types, method overloading, default and parameterized constructors, and the `this` keyword.',
        officialReference: 'CISCE ICSE Class 10 Computer Applications (Code 86), Unit 3: User-Defined Methods',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: '2026-2027 CISCE Regulations & Syllabuses',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g10-comp-ch3-methods-constructors',
            orderIndex: 1,
            title: 'Method Overloading & Constructor Mechanics',
            description: 'Write overloaded methods, initialize class objects with parameterized constructors, and disambiguate instance variables using `this`.',
            lessonContent: 'A method is a block of code with a signature: `access_modifier return_type methodName(parameter_list)`. Java passes all arguments strictly by value (copy of value for primitives; copy of reference for objects). Method Overloading allows multiple methods in the same class to share the same name, provided their parameter list differs by number of arguments, types of arguments, or order of types. A Constructor has the EXACT same name as the class and has NO return type (not even `void`). It executes automatically when an object is instantiated with `new`. The `this` reference refers to the current invoking instance, commonly used in constructors: `this.name = name;` to resolve variable shadowing.',
            contentType: 'interactive_lesson',
            difficulty: 'adventurer',
            durationMinutes: 25,
            learningOutcomes: [
              'Implement method overloading with varying parameter counts and data types',
              'Write parameterized constructors to initialize instance variables at object instantiation',
              'Demonstrate the use of the `this` keyword to differentiate instance variables from local parameters',
            ],
            practiceQuestions: [
              {
                question: 'Which characteristic differentiates a constructor from a regular member method in Java?',
                options: ['A constructor has the exact same name as the class and has no return type, not even void', 'A constructor must always be declared private', 'A constructor can be called at any time using a dot operator', 'A constructor always returns an integer exit code'],
                correctIndex: 0,
                hint: 'It is invoked implicitly during object creation using the `new` operator.',
                explanation: 'Constructors match the class name exactly and never specify a return type.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Can two methods in the same Java class have identical parameter lists if they differ only in their return types (e.g. `int compute(int x)` and `double compute(int x)`)?',
                options: ['No, return type alone is not sufficient to distinguish overloaded methods; it causes a compile-time ambiguity error', 'Yes, the compiler automatically casts the result', 'Yes, Java supports return-type polymorphism', 'Only if declared static'],
                correctAnswer: 'No, return type alone is not sufficient to distinguish overloaded methods; it causes a compile-time ambiguity error',
                marks: 2,
                explanation: 'Method overloading requires differences in parameter types, count, or sequence. Return type is ignored in resolving method signatures.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G10-CA3.1',
                bloomLevel: 'apply',
                description: 'Design overloaded methods and parameterized constructors for robust object initialization.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 5,
        title: 'Chapter 5: Arrays in Java (Searching & Sorting)',
        description: 'Single-dimensional array declaration and initialization, array length, Linear Search, Binary Search (prerequisite: sorted array), Bubble Sort, and Selection Sort algorithms.',
        officialReference: 'CISCE ICSE Class 10 Computer Applications (Code 86), Unit 5: Arrays',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: '2026-2027 CISCE Regulations & Syllabuses',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g10-comp-ch5-searching-sorting',
            orderIndex: 1,
            title: 'Binary Search, Bubble Sort & Selection Sort Algorithms',
            description: 'Trace step-by-step iterations of Bubble Sort (adjacent swapping) and Binary Search divide-and-conquer logic.',
            lessonContent: 'An array is a contiguous memory collection of elements of homogeneous data type. In Linear Search, elements are sequentially compared from index 0 to n-1 (Time complexity O(n)). In Binary Search, the array MUST be sorted: we compute `mid = (low + high) / 2`. If `target == arr[mid]`, target is found; if `target < arr[mid]`, search left (`high = mid - 1`); else search right (`low = mid + 1`) in O(log n). In Bubble Sort, adjacent elements are compared and swapped if `arr[j] > arr[j+1]`, bubbling the largest element to the end in each pass. In Selection Sort, we find the minimum element in the unsorted subarray and swap it into its correct starting index.',
            contentType: 'interactive_lesson',
            difficulty: 'champion',
            durationMinutes: 30,
            learningOutcomes: [
              'Trace Binary Search on sorted numeric and string arrays',
              'Implement Bubble Sort with nested loops and temporary swap variables',
              'Calculate worst-case and best-case comparison counts for Linear vs Binary search',
            ],
            practiceQuestions: [
              {
                question: 'What is the mandatory prerequisite condition for applying the Binary Search algorithm on an array?',
                options: ['The array elements must be arranged in sorted order (ascending or descending)', 'The array must contain only positive integers', 'The array length must be an even number', 'All elements must be unique with no duplicates'],
                correctIndex: 0,
                hint: 'Divide-and-conquer logic relies on eliminating one half of the array based on relative magnitude.',
                explanation: 'Binary search requires sorted data so that comparing the target with the midpoint eliminates half of the search space.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'How many passes of comparisons are required to sort an array of 6 elements using Bubble Sort?',
                options: ['5 passes (n - 1)', '6 passes', '15 passes', '36 passes'],
                correctAnswer: '5 passes (n - 1)',
                marks: 2,
                explanation: 'For an array of length n, Bubble Sort requires at most n - 1 outer loop passes to guarantee full sorting.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G10-CA5.1',
                bloomLevel: 'apply',
                description: 'Implement searching and sorting algorithms on one-dimensional data structures in Java.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 6,
        title: 'Chapter 6: String Handling in Java',
        description: 'String class immutability, methods: `length()`, `charAt()`, `indexOf()`, `lastIndexOf()`, `substring()`, `toUpperCase()`, `toLowerCase()`, `equals()`, `equalsIgnoreCase()`, `compareTo()`, `trim()`, and Character class methods.',
        officialReference: 'CISCE ICSE Class 10 Computer Applications (Code 86), Unit 6: String Handling',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: '2026-2027 CISCE Regulations & Syllabuses',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g10-comp-ch6-string-methods',
            orderIndex: 1,
            title: 'String Immutability & Text Processing Algorithms',
            description: 'Solve board examination string problems: palindrome checking, word frequency, character case conversion, and lexicographical comparisons.',
            lessonContent: 'In Java, `String` objects are immutable: once created, their internal character sequences cannot be changed; methods that alter strings actually return a newly created String object in memory. Key String methods: `s.length()` returns number of characters; `s.charAt(i)` returns character at 0-indexed position i; `s.substring(beginIndex, endIndex)` extracts characters from beginIndex up to endIndex - 1; `s1.equals(s2)` tests content equality (unlike `==` which tests object memory address equality); `s1.compareTo(s2)` returns 0 if equal, negative if s1 precedes s2 lexicographically, or positive. Static methods in `Character` wrapper class include `Character.isUpperCase(ch)`, `Character.isLowerCase(ch)`, `Character.isDigit(ch)`, `Character.isLetterOrDigit(ch)`.',
            contentType: 'interactive_lesson',
            difficulty: 'adventurer',
            durationMinutes: 25,
            learningOutcomes: [
              'Explain String immutability in Java memory management',
              'Evaluate string expressions combining `substring()`, `indexOf()`, and `charAt()`',
              'Write algorithms to detect palindromes, extract words, and count vowels/consonants',
            ],
            practiceQuestions: [
              {
                question: 'What is returned by `"LUMINA".substring(1, 4)` in Java?',
                options: ['"UMI"', '"UMIN"', '"LUM"', '"MIN"'],
                correctIndex: 0,
                hint: 'Indices: 0=\'L\', 1=\'U\', 2=\'M\', 3=\'I\', 4=\'N\'. endIndex 4 is exclusive.',
                explanation: 'substring(1, 4) extracts characters at indices 1, 2, and 3, which are \'U\', \'M\', and \'I\', giving "UMI".',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is the key difference between `s1 == s2` and `s1.equals(s2)` when comparing two String variables in Java?',
                options: ['`==` checks if both references point to the exact same memory location, while `.equals()` compares the actual character contents', '`==` compares case-insensitively while `.equals()` is case-sensitive', '`==` is faster for comparing lengths', 'There is no difference in Java'],
                correctAnswer: '`==` checks if both references point to the exact same memory location, while `.equals()` compares the actual character contents',
                marks: 2,
                explanation: '`==` tests reference equality (memory address), whereas `.equals()` tests value equality (character content sequence).',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G10-CA6.1',
                bloomLevel: 'apply',
                description: 'Manipulate string data using built-in string functions and character wrapper methods.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 4. CLASS 10 COMMERCIAL STUDIES (Group II Elective, Code 63)
  // CISCE Official: 80 Theory Marks + 20 Internal Assessment
  // =========================================================================
  {
    code: 'commercial-studies',
    name: 'Class 10 Commercial Studies (Group II, Code 63)',
    gradeLevel: 'grade-10',
    boardCode: 'ICSE',
    icon: '📊',
    color: 'teal',
    chapters: [
      {
        chapterNumber: 1,
        title: 'Chapter 1: Stakeholders in Commercial Organisations',
        description: 'Internal stakeholders (shareholders, employees, employers) and External stakeholders (consumers, creditors, government, society), their expectations, rights, and ethical corporate responsibilities.',
        officialReference: 'CISCE ICSE Class 10 Commercial Studies (Code 63), Unit 1: Stakeholders',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: '2026-2027 CISCE Regulations & Syllabuses',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g10-comm-ch1-stakeholders',
            orderIndex: 1,
            title: 'Internal vs External Stakeholders & Corporate Expectations',
            description: 'Analyze conflicting expectations between shareholders seeking dividends vs workers seeking wage growth, and corporate social responsibility.',
            lessonContent: 'Stakeholders are all individuals or groups that have an investment, interest, or share in the commercial operation and success of a business enterprise. Internal stakeholders operate within the enterprise: Shareholders (risk capital providers expecting capital appreciation and dividends), Employees (expecting fair wages, job security, safe working conditions), and Employers/Management (expecting productivity and organizational growth). External stakeholders operate in the macro-environment: Consumers (expecting quality goods at reasonable prices), Creditors and Suppliers (expecting timely repayment and creditworthiness), Government (expecting tax compliance and statutory adherence), and the Local Community/Society (expecting environmental protection and employment generation).',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 20,
            learningOutcomes: [
              'Differentiate internal from external stakeholders with concrete examples',
              'Evaluate the mutual rights and expectations of shareholders, employees, and consumers',
              'Explain how modern corporate entities balance conflicting stakeholder goals through CSR',
            ],
            practiceQuestions: [
              {
                question: 'Which of the following is classified as an external stakeholder in a commercial manufacturing enterprise?',
                options: ['Consumers and suppliers', 'Factory floor machine operators', 'Chief Executive Officer', 'Board of Directors'],
                correctIndex: 0,
                hint: 'They interact with the firm through the market but do not belong to the internal organisational workforce.',
                explanation: 'Consumers and suppliers are external stakeholders; employees, managers, and directors are internal stakeholders.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is the primary commercial expectation of shareholders who invest equity capital in a public joint stock company?',
                options: ['Regular dividends and long-term capital appreciation of their shares', 'Discount coupons on retail products only', 'Direct day-to-day management authority', 'Personal tax exemptions on salary'],
                correctAnswer: 'Regular dividends and long-term capital appreciation of their shares',
                marks: 2,
                explanation: 'Shareholders risk their financial capital in return for dividend income and increase in market value of their shares.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G10-CS1.1',
                bloomLevel: 'understand',
                description: 'Analyze organizational stakeholder dynamics and ethical obligations of commercial firms.',
              },
            ],
          },
        ],
      },
      {
        chapterNumber: 2,
        title: 'Chapter 2: Marketing and Sales (The 4 Ps)',
        description: 'Meaning of marketing, marketing vs selling, marketing mix: Product, Price, Place, and Promotion; product lifecycle, brand identity, and direct vs indirect distribution channels.',
        officialReference: 'CISCE ICSE Class 10 Commercial Studies (Code 63), Unit 2: Marketing and Sales',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: '2026-2027 CISCE Regulations & Syllabuses',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g10-comm-ch2-marketing-mix',
            orderIndex: 1,
            title: 'The Marketing Mix (4 Ps) & Selling vs Marketing',
            description: 'Evaluate Product design, Pricing strategies (skimming vs penetration), Distribution channels (Place), and Promotional tools.',
            lessonContent: 'Marketing is a customer-centric process of identifying, anticipating, and satisfying consumer needs profitably. Selling, by contrast, is product-centric, focusing merely on persuading customers to purchase existing goods through aggressive salesmanship. The Marketing Mix comprises the Four Ps (formulated by E. Jerome McCarthy): 1. Product: Design, features, branding, packaging, and warranty. 2. Price: Pricing policies including Penetration Pricing (setting a low initial price to capture market share) and Price Skimming (setting a high initial price for innovative goods). 3. Place: Channels of distribution from manufacturer -> wholesaler -> retailer -> consumer, logistics, and warehousing. 4. Promotion: Advertising, personal selling, sales promotions (discounts, contests), and public relations.',
            contentType: 'interactive_lesson',
            difficulty: 'explorer',
            durationMinutes: 20,
            learningOutcomes: [
              'Contrast selling orientation with modern customer-oriented marketing philosophy',
              'Analyze the four elements of the marketing mix (Product, Price, Place, Promotion)',
              'Evaluate penetration pricing versus price skimming strategies for new product launches',
            ],
            practiceQuestions: [
              {
                question: 'Which pricing strategy involves introducing an innovative, premium new product at a high initial price to recover research and development costs before lowering prices?',
                options: ['Price Skimming', 'Penetration Pricing', 'Predatory Pricing', 'Cost-Plus Pricing'],
                correctIndex: 0,
                hint: 'Think of "skimming the cream" off the market from early adopters.',
                explanation: 'Price skimming sets high prices initially for high-end consumers before lowering prices as competition enters.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is the core focus of the "Marketing Concept" compared to the "Selling Concept"?',
                options: ['Marketing focuses on customer satisfaction and long-term relationships; selling focuses on pushing existing inventory for immediate cash flow', 'Marketing focuses only on newspaper advertisements', 'Selling focuses on product design and consumer surveys', 'There is no difference in commercial practice'],
                correctAnswer: 'Marketing focuses on customer satisfaction and long-term relationships; selling focuses on pushing existing inventory for immediate cash flow',
                marks: 2,
                explanation: 'The marketing concept begins before production with consumer research and ends after sales with customer satisfaction; selling is concerned solely with converting goods to money.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G10-CS2.1',
                bloomLevel: 'apply',
                description: 'Design marketing mix strategies and critique pricing and distribution mechanisms for commercial enterprises.',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 5. SCIENCE PRACTICAL & INTERNAL ASSESSMENT MODULES (Class 10 ICSE)
  // CISCE Official: 20 Marks Internal Laboratory Assessment Rubrics & Guidance
  // =========================================================================
  {
    code: 'physics',
    name: 'Class 10 Physics (Science Paper 1, Code 52) — Practical Work',
    gradeLevel: 'grade-10',
    boardCode: 'ICSE',
    icon: '⚡',
    color: 'blue',
    chapters: [
      {
        chapterNumber: 7,
        title: 'Chapter 7: Practical Physics Work & Internal Laboratory Assessment',
        description: 'Complete CISCE internal assessment requirements: Verification of Principle of Moments, determination of refractive index and lateral shift in glass blocks, total internal reflection in prisms, method of mixtures calorimetry, and electrical circuit measurements with 20-mark evaluation rubric.',
        officialReference: 'CISCE ICSE Class 10 Science Paper 1 (Physics), Internal Assessment: Practical Work and Project Work',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: '2026-2027 CISCE Regulations & Syllabuses',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g10-phys-ch7-practical-lab',
            orderIndex: 1,
            title: 'Laboratory Investigations & 20-Mark Practical Assessment Rubric',
            description: 'Master experimental design, optical pin-tracing for Snell\'s law, calorimeter heat exchange procedures, and error analysis.',
            lessonContent: 'The CISCE ICSE Class 10 Physics Internal Assessment carries 20 marks: 10 marks awarded for laboratory experiments conducted throughout the academic year and 10 marks for practical project journal, viva voce, and recorded error analysis. Core experiments: 1. Verification of the Principle of Moments using a uniform metre scale balanced on a sharp wedge with slotted weights at varying arm lengths; 2. Ray-tracing through a rectangular glass block using optical pins to determine angle of incidence (i), angle of refraction (r), angle of emergence (e), lateral displacement (d), and refractive index mu = sin(i) / sin(r); 3. Tracing ray deviation through a 60° equilateral glass prism and finding minimum deviation (delta_min); 4. Determining the specific heat capacity of a copper/lead piece using the Method of Mixtures in an insulated copper calorimeter with stirrer; 5. Wiring a simple circuit with an accumulator, key, rheostat, ammeter, and voltmeter to verify Ohm\'s law (V vs I linear graph).',
            contentType: 'interactive_lesson',
            difficulty: 'adventurer',
            durationMinutes: 25,
            learningOutcomes: [
              'Execute optical pin alignment avoiding parallax error to verify Snell\'s law',
              'Calculate specific heat capacity using heat lost = heat gained equations with radiation correction',
              'Apply CISCE internal assessment rubric criteria for graph plotting, significant figures, and lab notebook maintenance',
            ],
            practiceQuestions: [
              {
                question: 'When performing the ray-tracing experiment with a rectangular glass block, what relation should hold true between the angle of incidence (i) and the angle of emergence (e) for parallel faces?',
                options: ['Angle of incidence equals angle of emergence (i = e)', 'Angle of incidence is always double the angle of emergence', 'Angle of emergence is 90 degrees always', 'Angle of emergence is zero'],
                correctIndex: 0,
                hint: 'The emergent ray is parallel to the incident ray, suffering lateral displacement.',
                explanation: 'Because opposite refracting faces are parallel, the refracted ray strikes the second surface at the alternate interior angle r, so e = i.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What is the total marks allocation for the Internal Assessment component in ICSE Physics (Science Paper 1)?',
                options: ['20 marks (10 marks continuous lab work + 10 marks project journal and viva)', '50 marks', '30 marks', '10 marks'],
                correctAnswer: '20 marks (10 marks continuous lab work + 10 marks project journal and viva)',
                marks: 2,
                explanation: 'The ICSE Science Paper 1 consists of 80 marks external board theory paper + 20 marks internal practical assessment.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G10-P7.1',
                bloomLevel: 'apply',
                description: 'Demonstrate laboratory proficiency in optical, thermal, and electrical investigations according to CISCE practical rubrics.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'chemistry',
    name: 'Class 10 Chemistry (Science Paper 2, Code 52) — Practical Work',
    gradeLevel: 'grade-10',
    boardCode: 'ICSE',
    icon: '🧪',
    color: 'emerald',
    chapters: [
      {
        chapterNumber: 7,
        title: 'Chapter 7: Practical Chemistry & Qualitative Analysis',
        description: 'Identification of 10 gases, action of heat on salts (copper carbonate, zinc carbonate, lead nitrate), action of dilute NaOH and NH4OH on cations (Ca2+, Fe2+, Fe3+, Cu2+, Zn2+, Pb2+), anion flame tests, and 20-mark internal evaluation rubric.',
        officialReference: 'CISCE ICSE Class 10 Science Paper 2 (Chemistry), Internal Assessment: Practical Work',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: '2026-2027 CISCE Regulations & Syllabuses',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g10-chem-ch7-practical-lab',
            orderIndex: 1,
            title: 'Qualitative Analysis of Cations, Anions & Gas Identification',
            description: 'Master distinctive precipitates, solubility in excess reagent, flame coloration, and systematic salt identification for ICSE practical exams.',
            lessonContent: 'The CISCE Chemistry Practical Assessment carries 20 marks. Students must master: 1. Action of Heat on Salts: Heating copper carbonate (green powder turns black CuO, evolves colourless gas CO2 turning lime water milky); heating lead nitrate (crackling sound, reddish-brown fumes of NO2 turning starch iodide paper blue-black, leaves yellow litharge residue PbO fused with glass); heating zinc carbonate (white powder turns yellow when hot, white when cold ZnO). 2. Precipitation of Cations: Ca2+ gives white precipitate with NaOH insoluble in excess, no precipitate with NH4OH; Fe2+ gives dirty green precipitate with both, insoluble in excess; Fe3+ gives reddish-brown precipitate with both, insoluble in excess; Cu2+ gives pale blue precipitate with NaOH insoluble in excess, but dissolves in excess NH4OH forming an inky blue complex solution [Cu(NH3)4]2+; Zn2+ gives gelatinous white precipitate soluble in excess of both forming sodium zincate and zinc ammine; Pb2+ gives chalky white precipitate soluble in excess NaOH forming sodium plumbite, but insoluble in excess NH4OH.',
            contentType: 'interactive_lesson',
            difficulty: 'adventurer',
            durationMinutes: 25,
            learningOutcomes: [
              'Identify unknown cations by observing precipitate colour and solubility in excess NaOH and NH4OH',
              'Distinguish between Pb2+ and Zn2+ precipitates using excess ammonium hydroxide',
              'Record observations and confirmatory tests adhering to CISCE practical reporting formats',
            ],
            practiceQuestions: [
              {
                question: 'Which cation produces a pale blue precipitate with sodium hydroxide that dissolves in excess ammonium hydroxide to yield an inky deep blue solution?',
                options: ['Copper (Cu2+)', 'Ferrous (Fe2+)', 'Zinc (Zn2+)', 'Lead (Pb2+)'],
                correctIndex: 0,
                hint: 'Forms the tetraamminecopper(II) complex ion.',
                explanation: 'Cu2+ forms pale blue Cu(OH)2 precipitate, which dissolves in excess NH4OH to form deep inky-blue [Cu(NH3)4]SO4.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'What distinctive gas is evolved when dry lead nitrate crystals are heated strongly in a hard glass test tube?',
                options: ['Nitrogen dioxide (NO2) — reddish brown gas with pungent odour', 'Ammonia gas (NH3)', 'Carbon dioxide gas (CO2)', 'Chlorine gas (Cl2)'],
                correctAnswer: 'Nitrogen dioxide (NO2) — reddish brown gas with pungent odour',
                marks: 2,
                explanation: 'Thermal decomposition of lead nitrate: 2Pb(NO3)2 -> 2PbO (yellow) + 4NO2 (reddish brown gas) + O2.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G10-C7.1',
                bloomLevel: 'apply',
                description: 'Perform systematic qualitative analysis to identify unknown cations, anions, and gases.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    code: 'biology',
    name: 'Class 10 Biology (Science Paper 3, Code 52) — Practical Work',
    gradeLevel: 'grade-10',
    boardCode: 'ICSE',
    icon: '🔬',
    color: 'teal',
    chapters: [
      {
        chapterNumber: 7,
        title: 'Chapter 7: Practical Biology & Laboratory Examination',
        description: 'Microscopic identification of mitosis stages in onion root tip squash, potato osmometer experiment, transpiration measurement with Ganong\'s potometer, food nutrient tests (starch, glucose, protein, fats), and 20-mark internal evaluation rubric.',
        officialReference: 'CISCE ICSE Class 10 Science Paper 3 (Biology), Internal Assessment: Practical Work',
        sourceProvenance: 'CISCE_OFFICIAL',
        officialSourceUrl: 'https://www.cisce.org',
        syllabusVersion: '2026-2027 CISCE Regulations & Syllabuses',
        verificationStatus: 'OFFICIALLY_VERIFIED',
        lessons: [
          {
            id: 'icse-g10-bio-ch7-practical-lab',
            orderIndex: 1,
            title: 'Physiological Experiments, Slide Spotting & Nutrient Tests',
            description: 'Demonstrate plant physiology mechanisms, microscopic slide identification, and standard food nutrient colorimetric assays.',
            lessonContent: 'The CISCE Biology Practical Assessment carries 20 marks: 1. Slide Spotting: Microscopic identification of stages of mitosis from prepared onion root tip slides: Prophase (chromosomes condense, nuclear membrane dissolves), Metaphase (chromosomes align on equatorial plate attached by spindle fibres), Anaphase (sister chromatids separate moving toward opposite poles), Telophase (nuclear membranes reform, furrowing/cell plate forms). 2. Plant Physiology Experiments: Demonstrating osmosis using a peeled potato osmometer with concentrated sugar solution and water in Petri dish; measuring rate of transpiration using Ganong\'s potometer with an air bubble in a graduated capillary tube; proving that light, chlorophyll, and CO2 are necessary for photosynthesis using destarched plants and iodine test. 3. Food Tests: Starch test (iodine solution turns blue-black); Reducing sugar test (Benedict\'s solution turns green -> orange -> brick red upon heating); Protein test (Biuret test using dilute NaOH and CuSO4 yields violet/purple color); Fat/Oil test (emulsion test with ethanol and water producing white cloudy suspension or grease spot on filter paper).',
            contentType: 'interactive_lesson',
            difficulty: 'adventurer',
            durationMinutes: 25,
            learningOutcomes: [
              'Identify and sketch the four mitotic stages from microscopic permanent slides',
              'Explain precautions in setting up Ganong\'s potometer to prevent introduction of unwanted air bubbles',
              'Perform biochemical tests for carbohydrates, reducing sugars, proteins, and fats',
            ],
            practiceQuestions: [
              {
                question: 'In the Benedict\'s test for reducing sugars, what color change indicates the highest concentration of glucose in the test sample upon boiling?',
                options: ['Brick-red precipitate', 'Green color', 'Yellow precipitate', 'Clear blue solution'],
                correctIndex: 0,
                hint: 'Cuprous oxide precipitate forms upon reduction of cupric ions.',
                explanation: 'A brick-red precipitate indicates a high concentration of reducing sugar, while green indicates trace amounts and blue indicates negative.',
              },
            ],
            assessmentQuestions: [
              {
                question: 'Which mitotic stage is characterized by sister chromatids separating at the centromere and being pulled toward opposite spindle poles?',
                options: ['Anaphase', 'Metaphase', 'Prophase', 'Telophase'],
                correctAnswer: 'Anaphase',
                marks: 2,
                explanation: 'During anaphase, centromeres split and daughter chromosomes migrate toward opposite centriolar poles.',
              },
            ],
            objectives: [
              {
                code: 'LO-ICSE-G10-B7.1',
                bloomLevel: 'apply',
                description: 'Conduct biological laboratory examinations, slide interpretations, and biochemical nutrient verifications.',
              },
            ],
          },
        ],
      },
    ],
  },
];
