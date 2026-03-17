import type { Exam } from "@/lib/types";

const sampleExam: Exam = {
  id: "exam-001",
  title: "TOEFL iBT Reading Practice Test 1",
  routingThreshold: 0.6,

  // ===================== ROUTING MODULE =====================
  routingModule: {
    id: "routing-1",
    type: "routing",
    label: "Module 1 of 2",
    timeLimit: 12 * 60, // 12 minutes
    taskGroups: [
      // --- Task 1: Complete the Words ---
      {
        type: "complete-the-words",
        id: "ctw-r1",
        originalPassage:
          "Scientists have long studied the migration patterns of birds. However, recent discoveries suggest that magnetic fields play a more significant role than previously understood. Researchers from several universities conducted experiments showing that birds can detect subtle changes in the Earth's magnetic field, allowing them to navigate across vast distances with remarkable precision.",
        words: [
          "Scientists", "have", "long", "studied", "the", "migration", "patterns", "of", "birds.",
          "However,", "recent", "discoveries", "suggest", "that", "magnetic", "fields", "play",
          "a", "more", "significant", "role", "than", "previously", "understood.",
          "Researchers", "from", "several", "universities", "conducted", "experiments",
          "showing", "that", "birds", "can", "detect", "subtle", "changes", "in", "the",
          "Earth's", "magnetic", "field,", "allowing", "them", "to", "navigate", "across",
          "vast", "distances", "with", "remarkable", "precision."
        ],
        blanks: [
          { wordIndex: 10, visiblePrefix: "rec", answer: "ent", fullWord: "recent" },
          { wordIndex: 11, visiblePrefix: "disc", answer: "overies", fullWord: "discoveries" },
          { wordIndex: 12, visiblePrefix: "sug", answer: "gest", fullWord: "suggest" },
          { wordIndex: 14, visiblePrefix: "mag", answer: "netic", fullWord: "magnetic" },
          { wordIndex: 16, visiblePrefix: "pl", answer: "ay", fullWord: "play" },
          { wordIndex: 19, visiblePrefix: "sig", answer: "nificant", fullWord: "significant" },
          { wordIndex: 22, visiblePrefix: "prev", answer: "iously", fullWord: "previously" },
          { wordIndex: 28, visiblePrefix: "cond", answer: "ucted", fullWord: "conducted" },
          { wordIndex: 34, visiblePrefix: "det", answer: "ect", fullWord: "detect" },
          { wordIndex: 45, visiblePrefix: "nav", answer: "igate", fullWord: "navigate" },
        ],
      },

      // --- Task 2: Daily Life Short ---
      {
        type: "daily-life",
        id: "dl-r1",
        subtype: "short",
        textFormat: "email",
        metadata: {
          from: "Library Services <library@greenfield.edu>",
          to: "All Students",
          subject: "Extended Hours During Finals Week",
          date: "December 2, 2025",
        },
        content:
          "Dear Students,\n\nThe Greenfield University Library will extend its hours during finals week (Dec 8-14). We will be open from 7:00 AM to 2:00 AM daily. The quiet study rooms on the 3rd floor must be reserved through the online portal. Free coffee will be available at the lobby café from 8 PM to midnight.\n\nBest,\nLibrary Services",
        questions: [
          {
            id: "dl-r1-q1",
            stem: "What is the purpose of this email?",
            options: [
              { label: "A", text: "To announce changes to library membership fees" },
              { label: "B", text: "To inform students about extended library hours during finals" },
              { label: "C", text: "To introduce a new online reservation system" },
              { label: "D", text: "To advertise the library's café services" },
            ],
            correctAnswer: "B",
            explanation:
              "The email's main purpose is to inform students that the library will have extended hours during finals week, along with related details.",
          },
          {
            id: "dl-r1-q2",
            stem: "According to the email, what must students do to use the quiet study rooms?",
            options: [
              { label: "A", text: "Arrive before 7:00 AM to secure a spot" },
              { label: "B", text: "Pay an additional reservation fee" },
              { label: "C", text: "Reserve them through the online portal" },
              { label: "D", text: "Request permission from library staff" },
            ],
            correctAnswer: "C",
            explanation:
              "The email states: 'The quiet study rooms on the 3rd floor must be reserved through the online portal.'",
          },
        ],
      },

      // --- Task 3: Daily Life Long ---
      {
        type: "daily-life",
        id: "dl-r2",
        subtype: "long",
        textFormat: "social-media",
        metadata: {
          username: "@CampusEats",
          platform: "Campus Connect",
          posted: "Nov 15, 2025 · 3:42 PM",
          likes: "234",
          comments: "47",
        },
        content:
          "BIG NEWS! Starting next Monday, CampusEats is launching a brand new meal plan option for students! Here's the deal:\n\n[NEW] \"Flex 10\" Plan — $89/month\n- 10 meals per week at ANY campus dining location\n- $15 flex dollars per month for campus coffee shops\n- Rollover unused meals to the next week (max 3)\n- Cancel anytime with 30-day notice\n\nThis is perfect for students who don't eat on campus every day but still want the convenience. Sign up at the Student Life office (Room 201, Student Center) or online at campuseats.edu/flex10.\n\nExisting meal plan holders: you CAN switch! No penalty before Dec 1. After that, standard change fees apply.\n\n#CampusEats #FlexPlan #StudentLife",
        questions: [
          {
            id: "dl-r2-q1",
            stem: "What is the main advantage of the \"Flex 10\" plan compared to a traditional meal plan?",
            options: [
              { label: "A", text: "It is the cheapest meal plan available on campus" },
              { label: "B", text: "It offers flexibility for students who don't eat on campus daily" },
              { label: "C", text: "It includes unlimited meals at all dining locations" },
              { label: "D", text: "It provides free coffee at campus shops every day" },
            ],
            correctAnswer: "B",
            explanation:
              "The post states: 'This is perfect for students who don't eat on campus every day but still want the convenience.'",
          },
          {
            id: "dl-r2-q2",
            stem: "What happens to unused meals under the Flex 10 plan?",
            options: [
              { label: "A", text: "They are lost at the end of each week" },
              { label: "B", text: "They are converted to flex dollars" },
              { label: "C", text: "Up to 3 unused meals can be carried to the next week" },
              { label: "D", text: "They are refunded at the end of the month" },
            ],
            correctAnswer: "C",
            explanation:
              "The post specifies: 'Rollover unused meals to the next week (max 3).'",
          },
          {
            id: "dl-r2-q3",
            stem: "What should current meal plan holders do if they want to switch to Flex 10 without extra charges?",
            options: [
              { label: "A", text: "Contact the CampusEats social media team" },
              { label: "B", text: "Switch before December 1" },
              { label: "C", text: "Wait until the next semester begins" },
              { label: "D", text: "Submit a written request to the dining hall manager" },
            ],
            correctAnswer: "B",
            explanation:
              "The post states: 'you CAN switch! No penalty before Dec 1. After that, standard change fees apply.'",
          },
        ],
      },

      // --- Task 4: Academic Reading ---
      {
        type: "academic",
        id: "ac-r1",
        title: "The Development of Written Language",
        passage:
          "The invention of writing is considered one of the most important milestones in human history. The earliest known writing systems emerged independently in several regions around 3200 BCE. In Mesopotamia, the Sumerians developed cuneiform, a system of wedge-shaped marks pressed into clay tablets. Meanwhile, in Egypt, hieroglyphics evolved as a pictographic system used primarily for religious and monumental inscriptions.\n\nWhat made these early writing systems revolutionary was not merely their ability to record language, but their capacity to preserve information across time and space. Before writing, knowledge was transmitted orally, making it vulnerable to distortion and loss. Written records allowed societies to maintain legal codes, track economic transactions, and document historical events with unprecedented accuracy.\n\nInterestingly, most early writing was not used for literature or personal expression. The vast majority of surviving texts from ancient Mesopotamia are administrative records — inventories, tax receipts, and trade agreements. It was only centuries later that writing began to be employed for storytelling, poetry, and philosophical inquiry, transforming it from a practical tool into a vehicle for cultural and intellectual achievement.",
        questions: [
          {
            id: "ac-r1-q1",
            stem: "According to paragraph 1, cuneiform was developed by",
            subtype: "factual",
            highlightParagraph: 0,
            options: [
              { label: "A", text: "the Egyptians for religious purposes" },
              { label: "B", text: "the Sumerians in Mesopotamia" },
              { label: "C", text: "multiple civilizations simultaneously" },
              { label: "D", text: "traders who needed to record transactions" },
            ],
            correctAnswer: "B",
            explanation:
              "Paragraph 1 states: 'In Mesopotamia, the Sumerians developed cuneiform.'",
          },
          {
            id: "ac-r1-q2",
            stem: "The word \"vulnerable\" in paragraph 2 is closest in meaning to",
            subtype: "vocabulary",
            highlightParagraph: 1,
            options: [
              { label: "A", text: "resistant" },
              { label: "B", text: "susceptible" },
              { label: "C", text: "immune" },
              { label: "D", text: "accustomed" },
            ],
            correctAnswer: "B",
            explanation:
              "'Vulnerable' means open to damage or harm, which is closest in meaning to 'susceptible.'",
          },
          {
            id: "ac-r1-q3",
            stem: "What can be inferred from paragraph 2 about societies before the invention of writing?",
            subtype: "inference",
            highlightParagraph: 1,
            options: [
              { label: "A", text: "They had no legal systems" },
              { label: "B", text: "They were unable to engage in trade" },
              { label: "C", text: "Their historical records were less reliable" },
              { label: "D", text: "They could not communicate across distances" },
            ],
            correctAnswer: "C",
            explanation:
              "The paragraph states that before writing, knowledge transmitted orally was 'vulnerable to distortion and loss,' implying historical records were less reliable.",
          },
          {
            id: "ac-r1-q4",
            stem: "Why does the author mention 'inventories, tax receipts, and trade agreements' in paragraph 3?",
            subtype: "rhetorical-purpose",
            highlightParagraph: 2,
            options: [
              { label: "A", text: "To show that ancient people were primarily interested in commerce" },
              { label: "B", text: "To provide examples of the practical, non-literary use of early writing" },
              { label: "C", text: "To argue that literature was not valued in ancient societies" },
              { label: "D", text: "To compare Mesopotamian writing with Egyptian hieroglyphics" },
            ],
            correctAnswer: "B",
            explanation:
              "The author uses these examples to illustrate that early writing was predominantly administrative rather than literary.",
          },
          {
            id: "ac-r1-q5",
            stem: "Which of the following best describes the relationship between paragraph 2 and paragraph 3?",
            subtype: "paragraph-relationships",
            options: [
              { label: "A", text: "Paragraph 2 presents a theory that paragraph 3 disproves" },
              { label: "B", text: "Paragraph 2 explains writing's importance for preservation, while paragraph 3 specifies its earliest actual uses" },
              { label: "C", text: "Both paragraphs provide examples of how writing was used for literature" },
              { label: "D", text: "Paragraph 2 focuses on Egypt while paragraph 3 focuses on Mesopotamia" },
            ],
            correctAnswer: "B",
            explanation:
              "Paragraph 2 discusses writing's revolutionary capacity for preservation, while paragraph 3 narrows the focus to show that the earliest actual applications were administrative, not literary.",
          },
        ],
      },
    ],
  },

  // ===================== HARD MODULE =====================
  hardModule: {
    id: "hard-1",
    type: "hard",
    label: "Module 2 of 2",
    timeLimit: 10 * 60, // 10 minutes
    taskGroups: [
      // --- Complete the Words ---
      {
        type: "complete-the-words",
        id: "ctw-h1",
        originalPassage:
          "The concept of biodiversity encompasses the variety of life forms found within an ecosystem. Scientists measure biodiversity at multiple levels, including genetic diversity within species, species diversity within communities, and ecosystem diversity across landscapes. Conservation efforts increasingly recognize that maintaining biodiversity is essential for ecological resilience.",
        words: [
          "The", "concept", "of", "biodiversity", "encompasses", "the", "variety", "of",
          "life", "forms", "found", "within", "an", "ecosystem.",
          "Scientists", "measure", "biodiversity", "at", "multiple", "levels,",
          "including", "genetic", "diversity", "within", "species,",
          "species", "diversity", "within", "communities,", "and", "ecosystem",
          "diversity", "across", "landscapes.",
          "Conservation", "efforts", "increasingly", "recognize", "that",
          "maintaining", "biodiversity", "is", "essential", "for", "ecological", "resilience."
        ],
        blanks: [
          { wordIndex: 4, visiblePrefix: "encom", answer: "passes", fullWord: "encompasses" },
          { wordIndex: 6, visiblePrefix: "var", answer: "iety", fullWord: "variety" },
          { wordIndex: 15, visiblePrefix: "meas", answer: "ure", fullWord: "measure" },
          { wordIndex: 18, visiblePrefix: "mult", answer: "iple", fullWord: "multiple" },
          { wordIndex: 21, visiblePrefix: "gen", answer: "etic", fullWord: "genetic" },
          { wordIndex: 22, visiblePrefix: "div", answer: "ersity", fullWord: "diversity" },
          { wordIndex: 36, visiblePrefix: "incr", answer: "easingly", fullWord: "increasingly" },
          { wordIndex: 37, visiblePrefix: "rec", answer: "ognize", fullWord: "recognize" },
          { wordIndex: 39, visiblePrefix: "maint", answer: "aining", fullWord: "maintaining" },
          { wordIndex: 42, visiblePrefix: "ess", answer: "ential", fullWord: "essential" },
        ],
      },

      // --- Academic Reading ---
      {
        type: "academic",
        id: "ac-h1",
        title: "Coral Reef Bleaching",
        passage:
          "Coral reefs, often called the 'rainforests of the sea,' support approximately 25 percent of all marine species despite covering less than one percent of the ocean floor. These complex ecosystems are built by tiny organisms called coral polyps, which form symbiotic relationships with microscopic algae known as zooxanthellae. The algae live within the coral tissue, providing up to 90 percent of the coral's energy through photosynthesis, while receiving shelter and nutrients in return.\n\nCoral bleaching occurs when environmental stressors — primarily rising ocean temperatures — cause corals to expel their zooxanthellae. Without these algae, the coral loses both its primary food source and its vibrant color, turning white or 'bleached.' While bleaching does not immediately kill corals, prolonged stress prevents recovery, leading to starvation and eventual death.\n\nThe frequency of mass bleaching events has increased dramatically. Between 1980 and 1999, significant bleaching occurred roughly once every six years. Since 2010, however, severe events have struck every two to three years. Scientists project that if global temperatures rise by 2°C above pre-industrial levels, over 99 percent of the world's coral reefs could experience annual bleaching — a rate that would make recovery virtually impossible.",
        questions: [
          {
            id: "ac-h1-q1",
            stem: "According to the passage, zooxanthellae provide corals with",
            subtype: "factual",
            highlightParagraph: 0,
            options: [
              { label: "A", text: "physical protection from predators" },
              { label: "B", text: "up to 90 percent of their energy" },
              { label: "C", text: "the ability to reproduce more quickly" },
              { label: "D", text: "resistance to rising ocean temperatures" },
            ],
            correctAnswer: "B",
            explanation:
              "The passage states the algae provide 'up to 90 percent of the coral's energy through photosynthesis.'",
          },
          {
            id: "ac-h1-q2",
            stem: "The word 'expel' in paragraph 2 is closest in meaning to",
            subtype: "vocabulary",
            highlightParagraph: 1,
            options: [
              { label: "A", text: "absorb" },
              { label: "B", text: "attract" },
              { label: "C", text: "force out" },
              { label: "D", text: "transform" },
            ],
            correctAnswer: "C",
            explanation:
              "'Expel' means to force out or drive away, making 'force out' the closest synonym.",
          },
          {
            id: "ac-h1-q3",
            stem: "Which of the following is NOT mentioned as a consequence of coral bleaching?",
            subtype: "negative-factual",
            highlightParagraph: 1,
            options: [
              { label: "A", text: "Loss of the coral's food source" },
              { label: "B", text: "Change in the coral's color" },
              { label: "C", text: "Migration of coral to cooler waters" },
              { label: "D", text: "Eventual death if stress is prolonged" },
            ],
            correctAnswer: "C",
            explanation:
              "The passage mentions loss of food source, color change, and eventual death, but never mentions coral migrating to cooler waters.",
          },
          {
            id: "ac-h1-q4",
            stem: "What is the important idea expressed in paragraph 3?",
            subtype: "important-idea",
            highlightParagraph: 2,
            options: [
              { label: "A", text: "Coral reefs have always experienced periodic bleaching events" },
              { label: "B", text: "Mass bleaching events are accelerating and may soon become unsurvivable for reefs" },
              { label: "C", text: "Scientists are confident that coral reefs will adapt to rising temperatures" },
              { label: "D", text: "The main threat to coral reefs is pollution, not temperature" },
            ],
            correctAnswer: "B",
            explanation:
              "Paragraph 3 documents the increasing frequency of bleaching and warns that 2°C warming could cause annual bleaching, making recovery 'virtually impossible.'",
          },
          {
            id: "ac-h1-q5",
            stem: "What can be inferred about coral reefs that experience bleaching for a short period?",
            subtype: "inference",
            highlightParagraph: 1,
            options: [
              { label: "A", text: "They are permanently damaged" },
              { label: "B", text: "They may recover if conditions improve" },
              { label: "C", text: "They become resistant to future bleaching" },
              { label: "D", text: "They attract new species of algae" },
            ],
            correctAnswer: "B",
            explanation:
              "The passage states 'bleaching does not immediately kill corals' and that 'prolonged stress prevents recovery,' implying short-term bleaching allows for potential recovery.",
          },
        ],
      },
    ],
  },

  // ===================== EASY MODULE =====================
  easyModule: {
    id: "easy-1",
    type: "easy",
    label: "Module 2 of 2",
    timeLimit: 10 * 60,
    taskGroups: [
      // --- Complete the Words ---
      {
        type: "complete-the-words",
        id: "ctw-e1",
        originalPassage:
          "Water is one of the most important resources on Earth. All living things need water to survive. People use water every day for drinking, cooking, and cleaning. Farmers also depend on water to grow the food that we eat. Without enough clean water, many communities around the world face serious health problems.",
        words: [
          "Water", "is", "one", "of", "the", "most", "important", "resources", "on", "Earth.",
          "All", "living", "things", "need", "water", "to", "survive.",
          "People", "use", "water", "every", "day", "for", "drinking,", "cooking,", "and", "cleaning.",
          "Farmers", "also", "depend", "on", "water", "to", "grow", "the", "food",
          "that", "we", "eat.",
          "Without", "enough", "clean", "water,", "many", "communities",
          "around", "the", "world", "face", "serious", "health", "problems."
        ],
        blanks: [
          { wordIndex: 6, visiblePrefix: "imp", answer: "ortant", fullWord: "important" },
          { wordIndex: 7, visiblePrefix: "res", answer: "ources", fullWord: "resources" },
          { wordIndex: 11, visiblePrefix: "liv", answer: "ing", fullWord: "living" },
          { wordIndex: 13, visiblePrefix: "ne", answer: "ed", fullWord: "need" },
          { wordIndex: 16, visiblePrefix: "surv", answer: "ive", fullWord: "survive" },
          { wordIndex: 23, visiblePrefix: "drink", answer: "ing,", fullWord: "drinking," },
          { wordIndex: 29, visiblePrefix: "dep", answer: "end", fullWord: "depend" },
          { wordIndex: 33, visiblePrefix: "gr", answer: "ow", fullWord: "grow" },
          { wordIndex: 44, visiblePrefix: "comm", answer: "unities", fullWord: "communities" },
          { wordIndex: 49, visiblePrefix: "ser", answer: "ious", fullWord: "serious" },
        ],
      },

      // --- Daily Life Short 1 ---
      {
        type: "daily-life",
        id: "dl-e1",
        subtype: "short",
        textFormat: "notice",
        metadata: {
          title: "BUILDING MAINTENANCE NOTICE",
          date: "Posted: November 20, 2025",
        },
        content:
          "Attention Residents:\n\nThe hot water system in Building C will be shut down for repairs on Saturday, November 22, from 8:00 AM to 4:00 PM. Please plan accordingly. If the work takes longer than expected, we will send an update by 2:00 PM.\n\nContact the front desk at ext. 4500 with questions.\n\n— Building Management",
        questions: [
          {
            id: "dl-e1-q1",
            stem: "What will be unavailable on November 22?",
            options: [
              { label: "A", text: "Electricity in Building C" },
              { label: "B", text: "Hot water in Building C" },
              { label: "C", text: "Internet service in all buildings" },
              { label: "D", text: "The front desk phone line" },
            ],
            correctAnswer: "B",
            explanation:
              "The notice states: 'The hot water system in Building C will be shut down for repairs.'",
          },
          {
            id: "dl-e1-q2",
            stem: "What will Building Management do if the repairs take longer than scheduled?",
            options: [
              { label: "A", text: "Cancel the repairs until another day" },
              { label: "B", text: "Provide temporary hot water from another building" },
              { label: "C", text: "Send an update by 2:00 PM" },
              { label: "D", text: "Call each resident individually" },
            ],
            correctAnswer: "C",
            explanation:
              "The notice states: 'If the work takes longer than expected, we will send an update by 2:00 PM.'",
          },
        ],
      },

      // --- Daily Life Long ---
      {
        type: "daily-life",
        id: "dl-e2",
        subtype: "long",
        textFormat: "flyer",
        metadata: {
          title: "SPRING VOLUNTEER FAIR",
          location: "Student Center, Main Hall",
        },
        content:
          "Join us at the Spring Volunteer Fair!\n\nDate: Saturday, March 15 | 10:00 AM - 3:00 PM\nLocation: Student Center, Main Hall\n\nMeet representatives from 30+ local organizations looking for volunteers! Opportunities include:\n- Animal shelter assistance\n- Community garden projects\n- After-school tutoring programs\n- Senior center companionship visits\n\nFree lunch provided for all attendees! First 50 students to sign up for a volunteer position will receive a campus bookstore gift card ($10 value).\n\nNo registration required — just show up!\n\nQuestions? Email volunteer@greenfield.edu",
        questions: [
          {
            id: "dl-e2-q1",
            stem: "What is being offered to the first 50 students who sign up for a volunteer position?",
            options: [
              { label: "A", text: "A free meal at a local restaurant" },
              { label: "B", text: "A campus bookstore gift card" },
              { label: "C", text: "Priority scheduling for volunteer shifts" },
              { label: "D", text: "A certificate of community service" },
            ],
            correctAnswer: "B",
            explanation:
              "The flyer states: 'First 50 students to sign up for a volunteer position will receive a campus bookstore gift card ($10 value).'",
          },
          {
            id: "dl-e2-q2",
            stem: "Which of the following is true about the Volunteer Fair?",
            options: [
              { label: "A", text: "Students must register online before attending" },
              { label: "B", text: "Only 30 students are allowed to attend" },
              { label: "C", text: "No advance registration is needed to attend" },
              { label: "D", text: "It runs from 10:00 AM to 5:00 PM" },
            ],
            correctAnswer: "C",
            explanation:
              "The flyer states: 'No registration required — just show up!'",
          },
          {
            id: "dl-e2-q3",
            stem: "What type of volunteer opportunity is NOT mentioned in the flyer?",
            options: [
              { label: "A", text: "Helping at an animal shelter" },
              { label: "B", text: "Tutoring school children" },
              { label: "C", text: "Cleaning local parks" },
              { label: "D", text: "Visiting seniors" },
            ],
            correctAnswer: "C",
            explanation:
              "The flyer lists animal shelter assistance, community garden projects, after-school tutoring, and senior center visits — but does not mention park cleaning.",
          },
        ],
      },
    ],
  },
};

export default sampleExam;
