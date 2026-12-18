export type Chapter = {
  name: string;
  videos: number;
  exercises: number;
  notes: number;
};

export type StudyPdf = {
  id: string;
  title: string;
  subtitle: string;
  pages: number;
  sizeLabel: string;
  url: string;
  downloadName: string;
  category: "material" | "class-test";
  subjectId: string;
  chapterName: string;
  alsoIn?: { subjectId: string; chapterName: string }[];
};

export type SubjectIconId =
  | "notices"
  | "find-future"
  | "examinations"
  | "pyqs"
  | "topper"
  | "physics"
  | "chemistry"
  | "botany"
  | "zoology"
  | "mathematics"
  | "english"
  | "computer-science";

export type Subject = {
  id: string;
  name: string;
  icon: SubjectIconId;
  chapters: Chapter[];
};

export type Batch = {
  id: string;
  name: string;
  badgeTop: string;
  badgeMain: string;
  badgeBottom: string;
  title: string;
  subtitle: string;
  language: string;
  starts: string;
  ends: string;
  paid: boolean;
  expired: boolean;
  defaultStarred?: boolean;
  theme: "agni" | "webinar" | "agni3" | "endgame" | "asthra" | "free";
};

export const batches: Batch[] = [
  {
    id: "agni-state-2027",
    name: "AGNI - PLUS TWO STATE [2027]",
    badgeTop: "BATCH FOR +2",
    badgeMain: "AGNI",
    badgeBottom: "STATE",
    title: "PLUS TWO",
    subtitle: "STATE 2027",
    language: "Malayalam",
    starts: "22 Apr 2026",
    ends: "31 Mar 2027",
    paid: true,
    expired: false,
    defaultStarred: true,
    theme: "agni",
  },
  {
    id: "class-12-webinar",
    name: "CLASS 12 WEBINAR BATCH",
    badgeTop: "LIVE SESSION",
    badgeMain: "WEBINAR",
    badgeBottom: "CLASS 12",
    title: "CLASS 12",
    subtitle: "WEBINAR BATCH",
    language: "Malayalam",
    starts: "10 May 2026",
    ends: "31 Mar 2027",
    paid: true,
    expired: false,
    theme: "webinar",
  },
  {
    id: "agni-3-state-2027",
    name: "AGNI - PLUS TWO 3.0 STATE [2027]",
    badgeTop: "BATCH FOR +2",
    badgeMain: "AGNI 3.0",
    badgeBottom: "STATE",
    title: "PLUS TWO",
    subtitle: "3.0 STATE 2027",
    language: "Malayalam",
    starts: "15 Jul 2026",
    ends: "31 Mar 2027",
    paid: true,
    expired: false,
    theme: "agni3",
  },
  {
    id: "agni-endgame-state-2027",
    name: "AGNI PLUS TWO ENDGAME - STATE [2027]",
    badgeTop: "BATCH FOR +2",
    badgeMain: "ENDGAME",
    badgeBottom: "STATE",
    title: "PLUS TWO",
    subtitle: "ENDGAME 2027",
    language: "Malayalam",
    starts: "01 Nov 2026",
    ends: "31 Mar 2027",
    paid: true,
    expired: false,
    theme: "endgame",
  },
  {
    id: "asthra-state-2025",
    name: "ASTHRA - STATE[2025]",
    badgeTop: "BATCH FOR +2",
    badgeMain: "ASTHRA",
    badgeBottom: "STATE",
    title: "PLUS TWO",
    subtitle: "STATE 2025",
    language: "Malayalam",
    starts: "04 Apr 2024",
    ends: "31 Mar 2025",
    paid: true,
    expired: true,
    theme: "asthra",
  },
  {
    id: "free-super-60",
    name: "SUPER 60 [FREE]",
    badgeTop: "FREE SERIES",
    badgeMain: "SUPER 60",
    badgeBottom: "PLUS TWO",
    title: "PLUS TWO",
    subtitle: "REVISION 2027",
    language: "Malayalam",
    starts: "01 Jun 2026",
    ends: "31 Mar 2027",
    paid: false,
    expired: false,
    theme: "free",
  },
];

const ch = (name: string, videos: number, exercises: number, notes: number): Chapter => ({
  name,
  videos,
  exercises,
  notes,
});

export const subjects: Subject[] = [
  {
    id: "notices",
    name: "Notices",
    icon: "notices",
    chapters: [ch("REVISIONS", 3, 0, 0), ch("SECOND LANGUAGE REVISION", 6, 0, 0)],
  },
  {
    id: "find-your-future",
    name: "Phylum Find Your Future",
    icon: "find-future",
    chapters: [ch("CAREER GUIDANCE", 11, 0, 10)],
  },
  {
    id: "phylum-examinations",
    name: "Phylum Examinations",
    icon: "examinations",
    chapters: [
      ch("PHYSICS", 2, 0, 1),
      ch("CHEMISTRY", 2, 0, 2),
      ch("BIOLOGY", 2, 0, 2),
      ch("MATHEMATICS", 2, 0, 2),
      ch("COMPUTER SCIENCE", 2, 0, 3),
      ch("ENGLISH", 2, 0, 1),
    ],
  },
  {
    id: "pyqs-solutions",
    name: "PYQs & Solutions",
    icon: "pyqs",
    chapters: [
      ch("FIRST TERMINAL EXAM - 2026", 0, 0, 5),
      ch("SECOND TERMINAL EXAM - 2025", 0, 0, 6),
      ch("FIRST TERMINAL EXAM - 2025", 0, 0, 14),
    ],
  },
  {
    id: "topper-series",
    name: "Topper Series",
    icon: "topper",
    chapters: [
      ch("PHYSICS", 14, 0, 5),
      ch("CHEMISTRY", 10, 0, 3),
      ch("BIOLOGY", 13, 0, 10),
      ch("MATHEMATICS", 13, 0, 5),
      ch("COMPUTER SCIENCE", 11, 0, 9),
    ],
  },
  {
    id: "physics",
    name: "Physics",
    icon: "physics",
    chapters: [
      ch("ELECTRIC CHARGES AND FIELDS", 10, 7, 10),
      ch("REVISIONS", 4, 0, 2),
      ch("ELECTROSTATIC POTENTIAL AND CAPACITANCE", 8, 6, 8),
      ch("CURRENT ELECTRICITY", 10, 5, 9),
      ch("MOVING CHARGES AND MAGNETISM", 8, 5, 9),
      ch("MAGNETISM & MATTER", 5, 3, 5),
      ch("ELECTROMAGNETIC INDUCTION", 6, 4, 7),
      ch("ALTERNATING CURRENT", 7, 5, 7),
      ch("ELECTROMAGNETIC WAVES", 3, 1, 3),
      ch("RAY OPTICS AND OPTICAL INSTRUMENTS", 10, 7, 10),
      ch("WAVE OPTICS", 6, 4, 6),
      ch("DUAL NATURE OF MATTER AND RADIATION", 3, 2, 3),
      ch("ATOMS", 2, 1, 2),
      ch("ORIENTATION", 2, 0, 1),
    ],
  },
  {
    id: "chemistry",
    name: "Chemistry",
    icon: "chemistry",
    chapters: [
      ch("SOLUTIONS", 8, 5, 9),
      ch("REVISIONS", 1, 0, 1),
      ch("ELECTROCHEMISTRY", 8, 5, 8),
      ch("CHEMICAL KINETICS", 8, 2, 9),
      ch("d AND f BLOCK ELEMENTS", 7, 5, 8),
      ch("COORDINATION COMPOUNDS", 8, 5, 8),
      ch("HALOALKANES AND HALOARENES", 7, 5, 7),
      ch("ALCOHOLS PHENOLS AND ETHERS", 7, 6, 7),
      ch("ALDEHYDES, KETONES AND CARBOXYLIC ACIDS", 10, 7, 10),
      ch("AMINES", 3, 2, 3),
      ch("ORIENTATION", 1, 0, 0),
    ],
  },
  {
    id: "botany",
    name: "Botany",
    icon: "botany",
    chapters: [
      ch("SEXUAL REPRODUCTION IN FLOWERING PLANTS", 8, 6, 8),
      ch("REVISIONS", 4, 0, 5),
      ch("BIOTECHNOLOGY: PRINCIPLES & PROCESSES", 7, 6, 7),
      ch("BIOTECHNOLOGY & ITS APPLICATIONS", 6, 5, 6),
      ch("ORGANISMS AND POPULATIONS", 4, 4, 4),
      ch("ECOSYSTEM", 3, 3, 3),
      ch("ORIENTATION", 1, 0, 1),
    ],
  },
  {
    id: "zoology",
    name: "Zoology",
    icon: "zoology",
    chapters: [
      ch("HUMAN REPRODUCTION", 4, 4, 4),
      ch("REVISIONS", 1, 0, 2),
      ch("REPRODUCTIVE HEALTH", 2, 2, 2),
      ch("PRINCIPLES OF INHERITANCE AND VARIATION", 6, 6, 6),
      ch("MOLECULAR BASIS OF INHERITANCE", 7, 5, 7),
      ch("EVOLUTION", 4, 5, 4),
      ch("HUMAN HEALTH AND DISEASE", 3, 3, 3),
      ch("MICROBES IN HUMAN WELFARE", 2, 1, 2),
    ],
  },
  {
    id: "mathematics",
    name: "Mathematics",
    icon: "mathematics",
    chapters: [
      ch("RELATIONS AND FUNCTIONS", 9, 8, 10),
      ch("REVISIONS", 3, 0, 2),
      ch("INVERSE TRIGONOMETRIC FUNCTIONS", 5, 1, 9),
      ch("MATRICES", 8, 4, 13),
      ch("DETERMINANTS", 7, 6, 7),
      ch("CONTINUITY AND DIFFERENTIABILITY", 9, 8, 9),
      ch("APPLICATION OF DERIVATIVES", 7, 2, 9),
      ch("INTEGRALS", 15, 11, 16),
      ch("APPLICATION OF INTEGRALS", 5, 4, 5),
      ch("DIFFERENTIAL EQUATIONS", 6, 5, 6),
      ch("VECTOR ALGEBRA", 6, 4, 6),
      ch("THREE DIMENSIONAL GEOMETRY", 4, 2, 4),
      ch("ORIENTATION", 1, 0, 1),
    ],
  },
  {
    id: "english",
    name: "English",
    icon: "english",
    chapters: [
      ch("THE 3Ls OF EMPOWERMNET", 2, 2, 2),
      ch("REVISIONS", 1, 0, 1),
      ch("ANY WOMAN", 1, 1, 1),
      ch("MATCHBOX", 2, 2, 2),
      ch("HOREGALLU", 2, 2, 2),
      ch("MENDING WALL", 1, 1, 1),
      ch("AMIGO BROTHERS", 2, 2, 2),
      ch("THE HOUR OF TRUTH", 2, 2, 2),
      ch("A THREE WHEELED REVOLUTION", 2, 2, 2),
      ch("DIDI", 2, 2, 2),
      ch("STAMMER", 1, 1, 1),
      ch("WHEN A SAPLING IS PLANTED", 2, 2, 2),
      ch("RICE", 1, 1, 1),
      ch("DANGERS OF DRUG ABUSE", 2, 2, 2),
      ch("POST EARLY FOR CHRISTMAS", 1, 0, 1),
      ch("THIS IS GOING TO HURT JUST A LITTLE BIT", 1, 1, 1),
    ],
  },
  {
    id: "computer-science",
    name: "Computer Science",
    icon: "computer-science",
    chapters: [
      ch("STRUCTURES AND POINTERS", 6, 4, 6),
      ch("REVISIONS", 2, 0, 2),
      ch("CONCEPTS OF OBJECT ORIENTED PROGRAMMING", 5, 4, 5),
      ch("DATA STRUCTURES AND OPERATIONS", 7, 5, 7),
      ch("WEB TECHNOLOGY", 6, 4, 6),
      ch("WEB DESIGNING USING HTML", 7, 5, 7),
      ch("CLIENT SIDE SCRIPTING USING JAVASCRIPT", 6, 4, 6),
      ch("WEB HOSTING", 4, 3, 4),
      ch("DATABASE MANAGEMENT SYSTEM", 6, 4, 6),
      ch("STRUCTURED QUERY LANGUAGE", 8, 6, 8),
      ch("SERVER SIDE SCRIPTING USING PHP", 6, 4, 6),
      ch("ADVANCES IN COMPUTING", 4, 2, 4),
      ch("ORIENTATION", 1, 0, 1),
    ],
  },
];

export const studyDocuments: StudyPdf[] = [
  {
    id: "study-material-state-xii-physics-part-a",
    title: "Study Material: Physics (Part A)",
    subtitle: "PHYLUM • State Class XII • 8 Chapters",
    pages: 42,
    sizeLabel: "13.7 MB",
    url: "/notes/study-material-state-xii-physics-part-a.pdf",
    downloadName: "PHYSICS.pdf",
    category: "material",
    subjectId: "physics",
    chapterName: "ELECTRIC CHARGES AND FIELDS",
    alsoIn: [
      { subjectId: "physics", chapterName: "ELECTROSTATIC POTENTIAL AND CAPACITANCE" },
      { subjectId: "physics", chapterName: "CURRENT ELECTRICITY" },
      { subjectId: "physics", chapterName: "MOVING CHARGES AND MAGNETISM" },
      { subjectId: "physics", chapterName: "MAGNETISM & MATTER" },
      { subjectId: "physics", chapterName: "ELECTROMAGNETIC INDUCTION" },
      { subjectId: "physics", chapterName: "ALTERNATING CURRENT" },
      { subjectId: "physics", chapterName: "ELECTROMAGNETIC WAVES" },
      { subjectId: "phylum-examinations", chapterName: "PHYSICS" },
      { subjectId: "topper-series", chapterName: "PHYSICS" },
    ],
  },
  {
    id: "study-material-state-xii-chemistry-part-a",
    title: "Study Material: Chemistry (Part A)",
    subtitle: "PHYLUM • State Class XII • 5 Chapters",
    pages: 29,
    sizeLabel: "13.0 MB",
    url: "/notes/study-material-state-xii-chemistry-part-a.pdf",
    downloadName: "CHEMISTRY.pdf",
    category: "material",
    subjectId: "chemistry",
    chapterName: "SOLUTIONS",
    alsoIn: [
      { subjectId: "chemistry", chapterName: "ELECTROCHEMISTRY" },
      { subjectId: "chemistry", chapterName: "CHEMICAL KINETICS" },
      { subjectId: "chemistry", chapterName: "d AND f BLOCK ELEMENTS" },
      { subjectId: "chemistry", chapterName: "COORDINATION COMPOUNDS" },
      { subjectId: "phylum-examinations", chapterName: "CHEMISTRY" },
      { subjectId: "topper-series", chapterName: "CHEMISTRY" },
    ],
  },
  {
    id: "study-material-state-xii-biology",
    title: "Study Material: Biology",
    subtitle: "PHYLUM • State Class XII • Botany & Zoology",
    pages: 39,
    sizeLabel: "15.2 MB",
    url: "/notes/study-material-state-xii-biology.pdf",
    downloadName: "BIOLOGY.pdf",
    category: "material",
    subjectId: "botany",
    chapterName: "SEXUAL REPRODUCTION IN FLOWERING PLANTS",
    alsoIn: [
      { subjectId: "botany", chapterName: "BIOTECHNOLOGY: PRINCIPLES & PROCESSES" },
      { subjectId: "botany", chapterName: "BIOTECHNOLOGY & ITS APPLICATIONS" },
      { subjectId: "zoology", chapterName: "HUMAN REPRODUCTION" },
      { subjectId: "zoology", chapterName: "REPRODUCTIVE HEALTH" },
      { subjectId: "zoology", chapterName: "PRINCIPLES OF INHERITANCE AND VARIATION" },
      { subjectId: "zoology", chapterName: "MOLECULAR BASIS OF INHERITANCE" },
      { subjectId: "phylum-examinations", chapterName: "BIOLOGY" },
      { subjectId: "topper-series", chapterName: "BIOLOGY" },
    ],
  },
  {
    id: "study-material-state-xii-maths-part-a",
    title: "Study Material: Mathematics (Part A)",
    subtitle: "PHYLUM • State Class XII • 6 Chapters",
    pages: 63,
    sizeLabel: "14.5 MB",
    url: "/notes/study-material-state-xii-maths-part-a.pdf",
    downloadName: "MATHEMATICS.pdf",
    category: "material",
    subjectId: "mathematics",
    chapterName: "RELATIONS AND FUNCTIONS",
    alsoIn: [
      { subjectId: "mathematics", chapterName: "INVERSE TRIGONOMETRIC FUNCTIONS" },
      { subjectId: "mathematics", chapterName: "MATRICES" },
      { subjectId: "mathematics", chapterName: "DETERMINANTS" },
      { subjectId: "mathematics", chapterName: "CONTINUITY AND DIFFERENTIABILITY" },
      { subjectId: "mathematics", chapterName: "APPLICATION OF DERIVATIVES" },
      { subjectId: "phylum-examinations", chapterName: "MATHEMATICS" },
      { subjectId: "topper-series", chapterName: "MATHEMATICS" },
    ],
  },
  {
    id: "sexual-reproduction-in-flowering-plants",
    title: "Sexual Reproduction In Flowering Plants",
    subtitle: "PHYLUM • Biology • State Class XII • 30 Marks",
    pages: 4,
    sizeLabel: "224 KB",
    url: "/notes/sexual-reproduction-in-flowering-plants.pdf",
    downloadName: "Sexual-Reproduction-In-Flowering-Plants.pdf",
    category: "class-test",
    subjectId: "botany",
    chapterName: "SEXUAL REPRODUCTION IN FLOWERING PLANTS",
    alsoIn: [{ subjectId: "phylum-examinations", chapterName: "BIOLOGY" }],
  },
];

export function getDocumentsForChapter(subjectId: string, chapterName?: string): StudyPdf[] {
  return studyDocuments.filter((doc) => {
    const matchesPrimary =
      doc.subjectId === subjectId && (!chapterName || doc.chapterName === chapterName);
    const matchesSecondary =
      doc.alsoIn?.some(
        (ref) => ref.subjectId === subjectId && (!chapterName || ref.chapterName === chapterName),
      ) ?? false;
    return matchesPrimary || matchesSecondary;
  });
}
