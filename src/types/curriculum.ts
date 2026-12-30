export type AppView = 'showcase' | 'books' | 'syllabus' | 'courseware' | 'print-guide';

export type CapabilityLevel = 'L1' | 'L2' | 'L3' | 'L4' | 'L5' | 'L6';

export type PaperFormat = '16k-intl' | 'b5' | 'a4';

export interface RobotPlatform {
  brand: string;
  model: string;
  morphology: string;
  role: string;
}

export interface BookTocChapter {
  chapterNum: string;
  title: string;
  level: CapabilityLevel;
  sections: string[];
  labs: string[];
}

export interface RealSceneLab {
  id: string;
  title: string;
  scene: string;
  duration: string;
  hardware: string;
  software: string;
  objective: string;
  safetyChecks: string[];
  steps: {
    step: string;
    detail: string;
    command?: string;
  }[];
  deliverables: string[];
  acceptanceCriteria: string[];
}

export interface TheorySection {
  heading: string;
  paragraphs: string[];
  keyFormulaOrFlow?: string;
  comparisonTable?: {
    headers: string[];
    rows: string[][];
  };
  engineeringNote?: string;
}

export interface ZoneBook {
  id: string;
  index: string; // "01" - "10"
  zoneName: string;
  shortName: string;
  englishSubtitle: string;
  bookTitle: string;
  seriesVolume: string;
  isbnPlaceholder: string;
  accentHex: string;
  coverTheme: 'cobalt' | 'slate' | 'teal' | 'amber' | 'indigo' | 'emerald' | 'steel' | 'crimson' | 'cyan' | 'bronze';
  motifType:
    | 'datacapture'
    | 'deployment'
    | 'maintenance'
    | 'tunnel'
    | 'power'
    | 'logistics'
    | 'petrochem'
    | 'specialops'
    | 'manufacturing'
    | 'reception';
  targetClasses: string[];
  capabilityRange: string;
  coreChapters: string;
  summary: string;
  functionalOverview: {
    positioning: string;
    teachingGoals: string[];
    realWorldScenarios: string[];
    softwareBaseline: string[];
    workflowLoop: string[];
  };
  adaptedRobots: RobotPlatform[];
  toc: BookTocChapter[];
  theorySample: {
    chapterLabel: string;
    title: string;
    learningObjectives: string[];
    sections: TheorySection[];
    reviewQuestions: string[];
  };
  practicalSample: {
    chapterLabel: string;
    title: string;
    scenarioContext: string;
    labs: RealSceneLab[];
  };
  assessmentAndSafety: {
    safetyRedlines: string[];
    scoringDimensions: { name: string; weight: string; criteria: string }[];
    careerRoles: string[];
  };
  linkedCourseModuleId: string;
}

export interface SyllabusSectionItem {
  code: string;
  title: string;
  zone: string;
  hardware: string;
  vendorInterface: string;
  inFoundation: boolean;
  isCapstone?: boolean;
}

export interface SyllabusChapter {
  chapterNum: number;
  title: string;
  partId: string;
  moduleCode: string;
  level: CapabilityLevel;
  tier: '基础通用' | '核心实操' | '进阶拓展' | '本体与交付';
  softwareEnv: string;
  primaryZone: string;
  sections: SyllabusSectionItem[];
  featuredLabs: {
    name: string;
    scene: string;
    hardware: string;
    deliverable: string;
  }[];
}

export interface SyllabusPart {
  id: string;
  partLabel: string;
  moduleCode: string;
  title: string;
  levelRange: string;
  chapterRange: string;
  goal: string;
  primaryZones: string;
}

export interface FoundationModule {
  id: string;
  order: number;
  title: string;
  mappedSections: string;
  mappedChapters: number[];
  location: string;
  hardware: string;
  software: string;
  learningTasks: string;
  acceptance: string;
  labs: {
    title: string;
    scene: string;
    hardware: string;
    acceptance: string;
  }[];
}

export interface DayScheduleItem {
  day: string;
  phase: '基础与工具' | '仿真与模块' | '真机验证与验收';
  title: string;
  summary: string;
  chapterRef: string;
}

export interface SlideContent {
  id: string;
  slideNumber: number;
  layout: 'cover' | 'concept' | 'architecture' | 'table' | 'code' | 'lab' | 'summary';
  kicker: string;
  title: string;
  subtitle?: string;
  bullets?: string[];
  flowSteps?: { label: string; desc: string }[];
  tableData?: { headers: string[]; rows: string[][] };
  codeSnippet?: { language: string; filename: string; code: string };
  callout?: string;
  speakerNotes: string;
}

export interface CoursewareBundle {
  id: string;
  code: string;
  title: string;
  track: 'foundation' | 'full';
  partOrGroup: string;
  zone: string;
  hardware: string;
  level: CapabilityLevel;
  slides: SlideContent[];
  labManualMd: string;
  operationManualMd: string;
}
