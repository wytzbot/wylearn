/* ==========================================================================
   WyLearn — data.js
   All static content lives here: categories, questions, achievements,
   motivational quotes, and app configuration. The app logic in index.html
   never hard-codes content — it only reads from the structures below, so
   new question packs, categories, or achievements can be dropped in here
   without touching app logic.
   ========================================================================== */

const APP_CONFIG = {
  name: "WyLearn",
  tagline: "Learn smarter, every day.",
  version: "1.0.0",
  storagePrefix: "wylearn_",
  xp: {
    correctAnswer: 10,
    wrongAnswer: 2,
    dailyChallengeBonus: 50,
    perfectQuizBonus: 30,
  },
  pomodoro: {
    studyMinutes: 25,
    breakMinutes: 5,
  },
  quizDefaults: {
    practiceLength: 10,
    timedSecondsPerQuestion: 45,
    examLength: 20,
    examSeconds: 20 * 60,
  },
};

/* -------------------------------------------------------------------------
   Categories
   ------------------------------------------------------------------------- */
const CATEGORIES = [
  { id: "mathematics", name: "Mathematics", icon: "calculator", color: "#3E6259" },
  { id: "english", name: "English", icon: "book-open", color: "#7A5C3E" },
  { id: "science", name: "Science", icon: "flask", color: "#3E5C7A" },
  { id: "history", name: "History", icon: "landmark", color: "#7A4E3E" },
  { id: "geography", name: "Geography", icon: "globe", color: "#3E7A6C" },
  { id: "computer-science", name: "Computer Science", icon: "cpu", color: "#4E3E7A" },
  { id: "general-knowledge", name: "General Knowledge", icon: "lightbulb", color: "#7A6C3E" },
  { id: "logical-reasoning", name: "Logical Reasoning", icon: "puzzle", color: "#3E4E7A" },
  { id: "technology", name: "Technology", icon: "chip", color: "#5C3E7A" },
  { id: "business", name: "Business", icon: "briefcase", color: "#7A3E5C" },
  { id: "finance", name: "Finance", icon: "coins", color: "#3E7A4E" },
];

/* -------------------------------------------------------------------------
   Questions
   Each question: id, category, question, options[4], correct (index),
   explanation, difficulty (easy|medium|hard), tags[], estSeconds,
   reference, hints[]
   ------------------------------------------------------------------------- */
const QUESTIONS = [
  // ---------------- Mathematics ----------------
  {
    id: "math-1", category: "mathematics",
    question: "What is the value of 7² − 4 × 3?",
    options: ["37", "25", "45", "13"],
    correct: 0,
    explanation: "Following order of operations: 7² = 49, then 4 × 3 = 12, so 49 − 12 = 37.",
    difficulty: "easy", tags: ["arithmetic", "order-of-operations"], estSeconds: 30,
    reference: "PEMDAS / BODMAS rules",
    hints: ["Do exponents before multiplication.", "Multiply before you subtract."],
  },
  {
    id: "math-2", category: "mathematics",
    question: "Solve for x: 3x − 7 = 14",
    options: ["x = 5", "x = 6", "x = 7", "x = 9"],
    correct: 2,
    explanation: "Add 7 to both sides: 3x = 21. Divide by 3: x = 7.",
    difficulty: "easy", tags: ["algebra", "linear-equations"], estSeconds: 40,
    reference: "Linear equations, single variable",
    hints: ["Isolate the term with x first.", "Undo addition/subtraction before division."],
  },
  {
    id: "math-3", category: "mathematics",
    question: "What is the area of a circle with radius 4 cm? (use π ≈ 3.14)",
    options: ["25.12 cm²", "50.24 cm²", "12.56 cm²", "16 cm²"],
    correct: 1,
    explanation: "Area = πr² = 3.14 × 4² = 3.14 × 16 = 50.24 cm².",
    difficulty: "medium", tags: ["geometry", "circles"], estSeconds: 45,
    reference: "Area of a circle formula",
    hints: ["Square the radius first.", "Multiply the squared radius by π."],
  },
  {
    id: "math-4", category: "mathematics",
    question: "What is the probability of rolling an even number on a standard six-sided die?",
    options: ["1/6", "1/3", "1/2", "2/3"],
    correct: 2,
    explanation: "There are 3 even numbers (2, 4, 6) out of 6 total outcomes, so 3/6 = 1/2.",
    difficulty: "easy", tags: ["probability"], estSeconds: 30,
    reference: "Basic probability",
    hints: ["List the even numbers on a die.", "Divide favorable outcomes by total outcomes."],
  },

  // ---------------- English ----------------
  {
    id: "eng-1", category: "english",
    question: "Which word is a synonym for 'meticulous'?",
    options: ["Careless", "Painstaking", "Hasty", "Vague"],
    correct: 1,
    explanation: "'Meticulous' means showing great attention to detail; 'painstaking' carries the same meaning.",
    difficulty: "easy", tags: ["vocabulary", "synonyms"], estSeconds: 25,
    reference: "Vocabulary building",
    hints: ["Think about attention to detail.", "Eliminate words meaning the opposite first."],
  },
  {
    id: "eng-2", category: "english",
    question: "Identify the correctly punctuated sentence.",
    options: [
      "Its a beautiful day outside.",
      "It's a beautiful day, outside.",
      "It's a beautiful day outside.",
      "Its' a beautiful day outside.",
    ],
    correct: 2,
    explanation: "\"It's\" is the contraction of \"it is,\" and no comma is needed before \"outside.\"",
    difficulty: "medium", tags: ["grammar", "punctuation"], estSeconds: 35,
    reference: "Apostrophes and contractions",
    hints: ["'Its' is possessive; 'it's' means 'it is'.", "Check if a comma is actually needed."],
  },
  {
    id: "eng-3", category: "english",
    question: "What figure of speech is used in 'The wind whispered through the trees'?",
    options: ["Simile", "Metaphor", "Personification", "Hyperbole"],
    correct: 2,
    explanation: "Giving the wind a human ability (whispering) is personification.",
    difficulty: "medium", tags: ["literature", "figurative-language"], estSeconds: 30,
    reference: "Figures of speech",
    hints: ["Can wind literally whisper?", "This device gives human traits to non-human things."],
  },
  {
    id: "eng-4", category: "english",
    question: "Choose the correctly spelled word.",
    options: ["Occurence", "Occurrence", "Ocurrence", "Occurrance"],
    correct: 1,
    explanation: "The correct spelling is \"occurrence,\" with double 'r' and 'ence' at the end.",
    difficulty: "medium", tags: ["spelling"], estSeconds: 25,
    reference: "Common misspellings",
    hints: ["Count the letters carefully.", "It has a double consonant."],
  },

  // ---------------- Science ----------------
  {
    id: "sci-1", category: "science",
    question: "What is the powerhouse of the cell?",
    options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi apparatus"],
    correct: 2,
    explanation: "Mitochondria generate most of the cell's ATP through cellular respiration, earning the nickname.",
    difficulty: "easy", tags: ["biology", "cells"], estSeconds: 20,
    reference: "Cell biology basics",
    hints: ["It's linked to energy production.", "It's a classic biology-class nickname."],
  },
  {
    id: "sci-2", category: "science",
    question: "Which gas do plants primarily absorb for photosynthesis?",
    options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
    correct: 2,
    explanation: "Plants absorb carbon dioxide and, using sunlight, convert it into glucose and oxygen.",
    difficulty: "easy", tags: ["biology", "photosynthesis"], estSeconds: 25,
    reference: "Photosynthesis process",
    hints: ["Plants release oxygen, so they must take in something else.", "It's the gas we exhale."],
  },
  {
    id: "sci-3", category: "science",
    question: "What is the chemical symbol for gold?",
    options: ["Go", "Gd", "Au", "Ag"],
    correct: 2,
    explanation: "Gold's symbol \"Au\" comes from its Latin name, aurum.",
    difficulty: "medium", tags: ["chemistry", "elements"], estSeconds: 20,
    reference: "Periodic table symbols",
    hints: ["It's not based on the English name.", "Think of the Latin root."],
  },
  {
    id: "sci-4", category: "science",
    question: "Which force keeps planets in orbit around the sun?",
    options: ["Magnetism", "Gravity", "Friction", "Nuclear force"],
    correct: 1,
    explanation: "Gravity is the attractive force between masses, keeping planets in orbit around the sun.",
    difficulty: "easy", tags: ["physics", "astronomy"], estSeconds: 20,
    reference: "Newtonian gravity",
    hints: ["It's the same force that pulls objects to the ground.", "It acts between any two masses."],
  },

  // ---------------- History ----------------
  {
    id: "hist-1", category: "history",
    question: "In which year did World War II end?",
    options: ["1943", "1944", "1945", "1946"],
    correct: 2,
    explanation: "World War II ended in 1945, with Germany surrendering in May and Japan in September.",
    difficulty: "easy", tags: ["world-war", "20th-century"], estSeconds: 20,
    reference: "20th century history",
    hints: ["It ended in the same decade it's most remembered in.", "The war ended a few months after V-E Day."],
  },
  {
    id: "hist-2", category: "history",
    question: "Who was the first President of the United States?",
    options: ["Thomas Jefferson", "John Adams", "George Washington", "Benjamin Franklin"],
    correct: 2,
    explanation: "George Washington served as the first U.S. President from 1789 to 1797.",
    difficulty: "easy", tags: ["us-history"], estSeconds: 15,
    reference: "US presidential history",
    hints: ["His portrait is on the one-dollar bill.", "He led the Continental Army."],
  },
  {
    id: "hist-3", category: "history",
    question: "The Renaissance began in which country?",
    options: ["France", "Italy", "Spain", "England"],
    correct: 1,
    explanation: "The Renaissance began in Italy in the 14th century, notably in cities like Florence.",
    difficulty: "medium", tags: ["renaissance", "europe"], estSeconds: 25,
    reference: "Renaissance history",
    hints: ["Think of cities like Florence and Venice.", "It's shaped like a boot."],
  },
  {
    id: "hist-4", category: "history",
    question: "Which ancient civilization built the pyramids of Giza?",
    options: ["Mesopotamians", "Egyptians", "Romans", "Mayans"],
    correct: 1,
    explanation: "The pyramids of Giza were built by the ancient Egyptians as tombs for pharaohs.",
    difficulty: "easy", tags: ["ancient-civilizations"], estSeconds: 15,
    reference: "Ancient Egypt",
    hints: ["This civilization is along the Nile River.", "Pharaohs ruled this civilization."],
  },

  // ---------------- Geography ----------------
  {
    id: "geo-1", category: "geography",
    question: "What is the longest river in the world?",
    options: ["Amazon", "Yangtze", "Nile", "Mississippi"],
    correct: 2,
    explanation: "The Nile River, flowing through northeastern Africa, is generally considered the longest river.",
    difficulty: "easy", tags: ["rivers"], estSeconds: 20,
    reference: "World geography facts",
    hints: ["It flows through Egypt.", "It's in Africa."],
  },
  {
    id: "geo-2", category: "geography",
    question: "Which country has the largest population in the world?",
    options: ["United States", "India", "China", "Indonesia"],
    correct: 1,
    explanation: "As of recent estimates, India has surpassed China as the world's most populous country.",
    difficulty: "medium", tags: ["population", "countries"], estSeconds: 25,
    reference: "World population data",
    hints: ["This changed relatively recently.", "It's in South Asia."],
  },
  {
    id: "geo-3", category: "geography",
    question: "Mount Everest is located on the border of which two countries?",
    options: ["India and China", "Nepal and China", "Nepal and India", "Bhutan and China"],
    correct: 1,
    explanation: "Mount Everest sits on the border between Nepal and the Tibet Autonomous Region of China.",
    difficulty: "medium", tags: ["mountains"], estSeconds: 25,
    reference: "World geography facts",
    hints: ["One of these countries is in the Himalayas.", "The other is the world's most populous country."],
  },
  {
    id: "geo-4", category: "geography",
    question: "Which desert is the largest in the world?",
    options: ["Sahara", "Gobi", "Antarctic", "Kalahari"],
    correct: 2,
    explanation: "By area, the Antarctic Desert is the largest desert in the world; deserts are defined by low precipitation, not heat.",
    difficulty: "hard", tags: ["deserts"], estSeconds: 35,
    reference: "Deserts are classified by precipitation, not temperature",
    hints: ["Deserts are about dryness, not just heat.", "Think about the coldest continent."],
  },

  // ---------------- Computer Science ----------------
  {
    id: "cs-1", category: "computer-science",
    question: "What does 'HTML' stand for?",
    options: [
      "Hyper Trainer Marking Language",
      "HyperText Markup Language",
      "Hyperlinks Text Markup Language",
      "Home Tool Markup Language",
    ],
    correct: 1,
    explanation: "HTML stands for HyperText Markup Language, the standard language for building web pages.",
    difficulty: "easy", tags: ["web-development"], estSeconds: 15,
    reference: "Web development basics",
    hints: ["It's used to structure web pages.", "The 'H' stands for HyperText."],
  },
  {
    id: "cs-2", category: "computer-science",
    question: "What is the time complexity of binary search on a sorted array of n elements?",
    options: ["O(n)", "O(log n)", "O(n log n)", "O(n²)"],
    correct: 1,
    explanation: "Binary search repeatedly halves the search space, giving it O(log n) time complexity.",
    difficulty: "medium", tags: ["algorithms", "complexity"], estSeconds: 40,
    reference: "Algorithm analysis",
    hints: ["Each step cuts the search space in half.", "Think logarithmically, not linearly."],
  },
  {
    id: "cs-3", category: "computer-science",
    question: "Which data structure uses LIFO (Last In, First Out) ordering?",
    options: ["Queue", "Stack", "Linked List", "Tree"],
    correct: 1,
    explanation: "A stack follows LIFO order — the last element added is the first one removed.",
    difficulty: "easy", tags: ["data-structures"], estSeconds: 25,
    reference: "Fundamental data structures",
    hints: ["Think of a stack of plates.", "The opposite of this structure is a queue."],
  },
  {
    id: "cs-4", category: "computer-science",
    question: "What does 'CPU' stand for?",
    options: ["Central Process Utility", "Computer Personal Unit", "Central Processing Unit", "Core Processing Unit"],
    correct: 2,
    explanation: "CPU stands for Central Processing Unit, the primary component that executes instructions.",
    difficulty: "easy", tags: ["hardware"], estSeconds: 15,
    reference: "Computer hardware basics",
    hints: ["It's often called the 'brain' of the computer.", "The middle word is 'Processing'."],
  },

  // ---------------- General Knowledge ----------------
  {
    id: "gk-1", category: "general-knowledge",
    question: "How many continents are there on Earth?",
    options: ["5", "6", "7", "8"],
    correct: 2,
    explanation: "There are 7 continents: Africa, Antarctica, Asia, Australia, Europe, North America, and South America.",
    difficulty: "easy", tags: ["world"], estSeconds: 15,
    reference: "Basic world geography",
    hints: ["It's a commonly taught number in school.", "Count Antarctica and Australia too."],
  },
  {
    id: "gk-2", category: "general-knowledge",
    question: "Which organization is responsible for maintaining world peace and security?",
    options: ["WHO", "United Nations", "UNESCO", "NATO"],
    correct: 1,
    explanation: "The United Nations was founded to maintain international peace and security among nations.",
    difficulty: "easy", tags: ["organizations"], estSeconds: 20,
    reference: "International organizations",
    hints: ["It has 193 member states.", "Its headquarters are in New York City."],
  },
  {
    id: "gk-3", category: "general-knowledge",
    question: "What is the currency of Japan?",
    options: ["Won", "Yuan", "Yen", "Ringgit"],
    correct: 2,
    explanation: "The official currency of Japan is the Yen (JPY).",
    difficulty: "easy", tags: ["currency"], estSeconds: 15,
    reference: "World currencies",
    hints: ["It's a single syllable word.", "It's not the currency of China or Korea."],
  },
  {
    id: "gk-4", category: "general-knowledge",
    question: "Which is the smallest ocean in the world by area?",
    options: ["Indian Ocean", "Southern Ocean", "Arctic Ocean", "Atlantic Ocean"],
    correct: 2,
    explanation: "The Arctic Ocean is the smallest and shallowest of the world's five oceans.",
    difficulty: "medium", tags: ["oceans"], estSeconds: 25,
    reference: "World oceans",
    hints: ["It's located at the North Pole.", "It's mostly covered in ice."],
  },

  // ---------------- Logical Reasoning ----------------
  {
    id: "lr-1", category: "logical-reasoning",
    question: "If all Zips are Zaps, and all Zaps are Zops, then all Zips are:",
    options: ["Zaps only", "Zops", "Neither", "Cannot be determined"],
    correct: 1,
    explanation: "This is a transitive relationship: Zips → Zaps → Zops, so all Zips must also be Zops.",
    difficulty: "medium", tags: ["syllogisms"], estSeconds: 35,
    reference: "Transitive logical relations",
    hints: ["Follow the chain of relationships.", "If A is inside B, and B is inside C, A is inside C."],
  },
  {
    id: "lr-2", category: "logical-reasoning",
    question: "Complete the sequence: 2, 6, 12, 20, 30, ___",
    options: ["36", "40", "42", "44"],
    correct: 2,
    explanation: "The differences between terms are 4, 6, 8, 10, 12 — so 30 + 12 = 42.",
    difficulty: "medium", tags: ["number-sequences"], estSeconds: 40,
    reference: "Pattern recognition",
    hints: ["Look at the difference between consecutive terms.", "The differences themselves increase by 2 each time."],
  },
  {
    id: "lr-3", category: "logical-reasoning",
    question: "A is taller than B. C is shorter than B. Who is the shortest?",
    options: ["A", "B", "C", "Cannot be determined"],
    correct: 2,
    explanation: "Since A > B and B > C, C must be the shortest of the three.",
    difficulty: "easy", tags: ["deductive-reasoning"], estSeconds: 25,
    reference: "Deductive reasoning basics",
    hints: ["Order all three from tallest to shortest.", "C is shorter than someone who is already shorter than A."],
  },
  {
    id: "lr-4", category: "logical-reasoning",
    question: "Which word does NOT belong with the others?",
    options: ["Apple", "Banana", "Carrot", "Mango"],
    correct: 2,
    explanation: "Apple, banana, and mango are fruits, while a carrot is a vegetable.",
    difficulty: "easy", tags: ["classification"], estSeconds: 20,
    reference: "Categorization reasoning",
    hints: ["Three of these grow on trees or vines and are sweet.", "One of these grows underground."],
  },

  // ---------------- Technology ----------------
  {
    id: "tech-1", category: "technology",
    question: "What does 'AI' stand for?",
    options: ["Automated Interface", "Artificial Intelligence", "Applied Informatics", "Auto Integration"],
    correct: 1,
    explanation: "AI stands for Artificial Intelligence, the simulation of human intelligence by machines.",
    difficulty: "easy", tags: ["ai"], estSeconds: 15,
    reference: "Technology fundamentals",
    hints: ["It's a widely discussed field today.", "The second word means 'intelligence'."],
  },
  {
    id: "tech-2", category: "technology",
    question: "What is the primary purpose of a firewall in networking?",
    options: [
      "To speed up internet connection",
      "To monitor and control network traffic for security",
      "To store website data",
      "To compress files for transfer",
    ],
    correct: 1,
    explanation: "A firewall monitors and filters incoming and outgoing network traffic based on security rules.",
    difficulty: "medium", tags: ["networking", "security"], estSeconds: 35,
    reference: "Network security basics",
    hints: ["Think about protection, not performance.", "It acts as a barrier against unauthorized access."],
  },
  {
    id: "tech-3", category: "technology",
    question: "Which of these is a popular version control system?",
    options: ["Git", "Docker", "Kubernetes", "Photoshop"],
    correct: 0,
    explanation: "Git is a distributed version control system widely used to track changes in source code.",
    difficulty: "easy", tags: ["software-development"], estSeconds: 20,
    reference: "Software development tools",
    hints: ["It's used to track changes to code over time.", "GitHub is built around this tool."],
  },
  {
    id: "tech-4", category: "technology",
    question: "What does 'IoT' refer to?",
    options: ["Internet of Things", "Input Output Technology", "Integration of Tasks", "Internal Operating Terminal"],
    correct: 0,
    explanation: "IoT (Internet of Things) refers to the network of physical devices connected to the internet.",
    difficulty: "easy", tags: ["iot"], estSeconds: 15,
    reference: "Emerging technology terms",
    hints: ["Think of smart home devices.", "The first word is 'Internet'."],
  },

  // ---------------- Business ----------------
  {
    id: "biz-1", category: "business",
    question: "What does 'B2B' stand for in business?",
    options: ["Business to Business", "Back to Basics", "Buyer to Broker", "Business to Bank"],
    correct: 0,
    explanation: "B2B refers to transactions conducted between two businesses, rather than between a business and consumer.",
    difficulty: "easy", tags: ["business-models"], estSeconds: 20,
    reference: "Business terminology",
    hints: ["Both letters stand for the same word.", "Compare it with B2C (business to consumer)."],
  },
  {
    id: "biz-2", category: "business",
    question: "What is a 'SWOT' analysis used for?",
    options: [
      "Calculating profit margins",
      "Evaluating strengths, weaknesses, opportunities, and threats",
      "Tracking employee attendance",
      "Setting product prices",
    ],
    correct: 1,
    explanation: "SWOT analysis is a strategic planning tool evaluating Strengths, Weaknesses, Opportunities, and Threats.",
    difficulty: "medium", tags: ["strategy"], estSeconds: 30,
    reference: "Business strategy frameworks",
    hints: ["Each letter of SWOT stands for a factor.", "It's used for strategic planning, not accounting."],
  },
  {
    id: "biz-3", category: "business",
    question: "What term describes the total value of a company's outstanding shares?",
    options: ["Net income", "Market capitalization", "Gross revenue", "Operating margin"],
    correct: 1,
    explanation: "Market capitalization is calculated as share price multiplied by total outstanding shares.",
    difficulty: "medium", tags: ["finance", "stocks"], estSeconds: 30,
    reference: "Corporate finance basics",
    hints: ["It's a common term used to describe company size.", "It involves multiplying share price by share count."],
  },
  {
    id: "biz-4", category: "business",
    question: "What does 'ROI' measure?",
    options: ["Rate of Interest", "Return on Investment", "Rate of Inflation", "Retention of Income"],
    correct: 1,
    explanation: "ROI (Return on Investment) measures the profitability of an investment relative to its cost.",
    difficulty: "easy", tags: ["finance"], estSeconds: 20,
    reference: "Business finance terms",
    hints: ["It's a ratio used to judge profitability.", "The second word is 'Investment'."],
  },

  // ---------------- Finance ----------------
  {
    id: "fin-1", category: "finance",
    question: "What is compound interest?",
    options: [
      "Interest calculated only on the principal",
      "Interest calculated on principal plus accumulated interest",
      "A one-time fee on loans",
      "Interest that decreases over time",
    ],
    correct: 1,
    explanation: "Compound interest is calculated on the initial principal plus all previously accumulated interest.",
    difficulty: "medium", tags: ["interest"], estSeconds: 35,
    reference: "Personal finance basics",
    hints: ["It grows faster than simple interest.", "Interest is earned on interest too."],
  },
  {
    id: "fin-2", category: "finance",
    question: "What does 'diversification' mean in investing?",
    options: [
      "Putting all money into one stock",
      "Spreading investments across different assets to reduce risk",
      "Investing only in bonds",
      "Withdrawing all investments at once",
    ],
    correct: 1,
    explanation: "Diversification reduces risk by spreading investments across a variety of asset types.",
    difficulty: "medium", tags: ["investing"], estSeconds: 30,
    reference: "Investment principles",
    hints: ["Think of the phrase 'don't put all your eggs in one basket'.", "It's about spreading risk."],
  },
  {
    id: "fin-3", category: "finance",
    question: "What is a budget?",
    options: [
      "A record of past purchases only",
      "A plan for how to spend and save money",
      "A type of bank account",
      "A government tax form",
    ],
    correct: 1,
    explanation: "A budget is a financial plan that estimates income and allocates it toward expenses and savings.",
    difficulty: "easy", tags: ["budgeting"], estSeconds: 20,
    reference: "Personal finance basics",
    hints: ["It's forward-looking, not just a record.", "It helps plan spending and saving."],
  },
  {
    id: "fin-4", category: "finance",
    question: "What does 'liquidity' refer to in finance?",
    options: [
      "How quickly an asset can be converted to cash",
      "The total debt a company holds",
      "The interest rate on a loan",
      "The profit margin of a business",
    ],
    correct: 0,
    explanation: "Liquidity describes how easily and quickly an asset can be converted into cash without losing value.",
    difficulty: "medium", tags: ["assets"], estSeconds: 30,
    reference: "Financial terminology",
    hints: ["Cash itself is the most liquid asset.", "Think about how fast you could sell something."],
  },
];

/* -------------------------------------------------------------------------
   Achievements
   type: 'total_answered' | 'accuracy' | 'streak' | 'study_minutes' | 'perfect_quizzes' | 'bookmarks'
   ------------------------------------------------------------------------- */
const ACHIEVEMENTS = [
  { id: "first-steps", tier: "bronze", name: "First Steps", description: "Answer your first 10 questions.", icon: "footprints", type: "total_answered", threshold: 10 },
  { id: "getting-serious", tier: "silver", name: "Getting Serious", description: "Answer 100 questions.", icon: "trending-up", type: "total_answered", threshold: 100 },
  { id: "scholar", tier: "gold", name: "Scholar", description: "Answer 500 questions.", icon: "graduation-cap", type: "total_answered", threshold: 500 },
  { id: "master-mind", tier: "master", name: "Mastermind", description: "Answer 1000 questions.", icon: "crown", type: "total_answered", threshold: 1000 },

  { id: "sharp-shooter", tier: "bronze", name: "Sharp Shooter", description: "Reach 70% overall accuracy.", icon: "target", type: "accuracy", threshold: 70 },
  { id: "precision", tier: "silver", name: "Precision", description: "Reach 85% overall accuracy.", icon: "target", type: "accuracy", threshold: 85 },
  { id: "perfectionist", tier: "gold", name: "Perfectionist", description: "Reach 95% overall accuracy.", icon: "target", type: "accuracy", threshold: 95 },

  { id: "three-day-streak", tier: "bronze", name: "Consistent", description: "Maintain a 3-day study streak.", icon: "flame", type: "streak", threshold: 3 },
  { id: "week-streak", tier: "silver", name: "Committed", description: "Maintain a 7-day study streak.", icon: "flame", type: "streak", threshold: 7 },
  { id: "month-streak", tier: "gold", name: "Unstoppable", description: "Maintain a 30-day study streak.", icon: "flame", type: "streak", threshold: 30 },
  { id: "hundred-streak", tier: "master", name: "Legendary", description: "Maintain a 100-day study streak.", icon: "flame", type: "streak", threshold: 100 },

  { id: "focused-hour", tier: "bronze", name: "Focused Hour", description: "Study for 60 total minutes.", icon: "clock", type: "study_minutes", threshold: 60 },
  { id: "deep-work", tier: "silver", name: "Deep Work", description: "Study for 10 total hours.", icon: "clock", type: "study_minutes", threshold: 600 },
  { id: "marathoner", tier: "gold", name: "Marathoner", description: "Study for 50 total hours.", icon: "clock", type: "study_minutes", threshold: 3000 },

  { id: "flawless", tier: "silver", name: "Flawless Round", description: "Score 100% on a quiz.", icon: "star", type: "perfect_quizzes", threshold: 1 },
  { id: "flawless-five", tier: "gold", name: "Flawless Five", description: "Score 100% on 5 quizzes.", icon: "star", type: "perfect_quizzes", threshold: 5 },

  { id: "collector", tier: "bronze", name: "Collector", description: "Bookmark 10 questions.", icon: "bookmark", type: "bookmarks", threshold: 10 },
];

/* -------------------------------------------------------------------------
   Motivational quotes for the welcome screen and daily challenge
   ------------------------------------------------------------------------- */
const MOTIVATIONAL_QUOTES = [
  "Learn smarter.",
  "Practice every day.",
  "Every question makes you stronger.",
  "Small progress becomes success.",
  "Knowledge is your greatest investment.",
  "Consistency beats intensity.",
  "One more question, one step closer.",
  "Focus on progress, not perfection.",
];

/* -------------------------------------------------------------------------
   Static content for info pages
   ------------------------------------------------------------------------- */
const STATIC_PAGES = {
  about: {
    title: "About WyLearn",
    body: "WyLearn is an offline-first exam preparation app designed to help you build knowledge through short, focused practice sessions. All your data stays on your device — there is no account, no login, and nothing is uploaded anywhere.",
  },
  privacy: {
    title: "Privacy Policy",
    body: "WyLearn does not collect, transmit, or store any personal information on external servers. All progress, statistics, bookmarks, and settings are saved locally on your device using browser storage. Uninstalling the app or clearing site data will permanently remove this information.",
  },
  terms: {
    title: "Terms of Use",
    body: "WyLearn is provided for educational purposes only, on an 'as is' basis, without warranties of any kind. Content is intended to support general learning and exam preparation and should not be treated as professional or authoritative advice for any specific certification or exam.",
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      { q: "Does WyLearn work without internet?", a: "Yes. After the first load, WyLearn works fully offline using cached data." },
      { q: "Is my data saved anywhere online?", a: "No. Everything is stored locally on your device only." },
      { q: "Can I add my own questions?", a: "Question packs live in a single data file, making it straightforward to extend in future updates." },
      { q: "How do I reset my progress?", a: "Go to Settings → Reset Progress. This action cannot be undone." },
    ],
  },
  contact: {
    title: "Contact Us",
    body: "For feedback, questions, or bug reports, reach out through the app store listing where you downloaded WyLearn.",
  },
};
