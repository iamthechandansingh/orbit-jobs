const JOBS_DATA = [
  {
    id: 1,
    title: "Senior Frontend Engineer",
    company: "OrbitTech",
    location: "Remote / Bengaluru",
    salary: "₹24L - ₹40L",
    type: "Full-time",
    tags: ["React", "Motion", "CSS"],
    posted: "2h ago"
  },
  {
    id: 2,
    title: "Backend Developer (Node.js)",
    company: "Stellar Systems",
    location: "Hyderabad",
    salary: "₹18L - ₹32L",
    type: "Full-time",
    tags: ["Node.js", "Redis", "Postgres"],
    posted: "5h ago"
  },
  {
    id: 3,
    title: "Product Designer",
    company: "Nebula UI",
    location: "Remote",
    salary: "₹15L - ₹25L",
    type: "Contract",
    tags: ["Figma", "Design Systems"],
    posted: "1d ago"
  }
];

const PREP_DATA = {
  aptitude: [
    { title: "Quantitative Aptitude", topics: ["Number Systems", "Time & Work", "Profit & Loss"], count: 120 },
    { title: "Logical Reasoning", topics: ["Syllogism", "Blood Relations", "Seating Arrangement"], count: 85 },
    { title: "Verbal Ability", topics: ["Reading Comprehension", "Grammar", "Critical Reasoning"], count: 60 }
  ],
  technical: [
    { title: "Operating Systems", topics: ["Process Sync", "Memory Management", "Deadlocks"], count: 45 },
    { title: "Database Systems", topics: ["Normalization", "Indexing", "SQL Queries"], count: 50 },
    { title: "Computer Networks", topics: ["OSI Model", "TCP/IP", "HTTP/SSL"], count: 40 }
  ],
  hr: [
    { title: "Common Questions", topics: ["Introduce Yourself", "Strengths & Weaknesses", "Why us?"], count: 20 },
    { title: "Situation Based", topics: ["STAR Method", "Conflict Resolution", "Leadership"], count: 15 }
  ]
};

const COMPANY_RESOURCES = [
  {
    name: "Google",
    difficulty: "Hard",
    pattern: "5 Rounds (DS/Algo focused)",
    topics: ["Graphs", "DP", "System Design"],
    eligibility: "7.0+ CGPA, No Active Backlogs"
  },
  {
    name: "Amazon",
    difficulty: "Medium-Hard",
    pattern: "Online Test + 3 Technical",
    topics: ["Lp Principles", "Trees", "Hashing"],
    eligibility: "6.5+ CGPA"
  },
  {
    name: "Microsoft",
    difficulty: "Hard",
    pattern: "Code Test + 4 Interviews",
    topics: ["Linked Lists", "Strings", "OOD"],
    eligibility: "7.0+ CGPA"
  }
];

const DSA_TOPICS = [
  {
    category: "Basics",
    topics: [
      { name: "Time Complexity", status: "Done", problems: 5 },
      { name: "Arrays & Hashing", status: "In-Progress", problems: 25 },
      { name: "Strings", status: "Pending", problems: 15 }
    ]
  },
  {
    category: "Intermediate",
    topics: [
      { name: "Linked Lists", status: "Pending", problems: 12 },
      { name: "Stacks & Queues", status: "Pending", problems: 10 },
      { name: "Recursion & Backtracking", status: "Pending", problems: 20 }
    ]
  },
  {
    category: "Advanced",
    topics: [
      { name: "Trees & BST", status: "Pending", problems: 30 },
      { name: "Graphs", status: "Pending", problems: 25 },
      { name: "Dynamic Programming", status: "Pending", problems: 40 }
    ]
  }
];

export { JOBS_DATA, PREP_DATA, COMPANY_RESOURCES, DSA_TOPICS };
