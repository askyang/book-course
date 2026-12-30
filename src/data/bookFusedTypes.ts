export interface BookPartStructure {
  partLabel: string;
  partTitle: string;
  chapters: {
    num: string;
    title: string;
    summary: string;
  }[];
}

export interface FusedTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface FusedStep {
  stepNum: string;
  action: string;
  expected: string;
}

export interface SceneFlowNode {
  step: string;
  title: string;
  detail: string;
  risk?: string;
}

export interface SceneIntroDiagram {
  figureLabel: string;
  variant: 'snake' | 'pipeline' | 'hierarchy' | 'loop';
  nodes: SceneFlowNode[];
  footerNote: string;
  /** Used by 'hierarchy' variant (4-tier troubleshooting tree) */
  hierarchyTiers?: {
    root: string;
    tier2: string[];
    tier3: string[];
    tier4: string[];
  };
  /** Used by 'loop' variant (3-node closed loop with center caption) */
  loopCenterText?: string;
}

export interface FusedBookContent {
  zoneId: string;
  partCountText: string;
  frontMatter: {
    zoneLabel: string;
    targetAudience: string;
    hardwareList: string;
    abilityGoals: string[];
    overviewParagraph: string;
    envBaseline: string;
    learningPath: string[];
    parts: BookPartStructure[];
  };
  ch1: {
    num: string;
    title: string;
    lead: string;
    knowledgeGoal: string;
    skillGoal: string;
    literacyGoal: string;
    keywords: string[];
    sec11Title: string;
    sec11Paragraphs: string[];
    sec12Title: string;
    sec12Paragraphs: string[];
    sec12Diagram: SceneIntroDiagram;
    sec13Title: string;
    sec13Paragraphs: string[];
    sec13Table: FusedTable;
    sec13Takeaway?: string;
    sec14Title: string;
    sec14Paragraphs: string[];
    sec14Table: FusedTable;
    warningCallout: string;
    sec15Title: string;
    sec15Paragraphs: string[];
    sec15Table?: FusedTable;
    noticeCallout?: string;
    sec16Title: string;
    sec16TaskSummary: string;
    envTable: {
      hardware: string[];
      software: string[];
      resources: string[];
    };
    steps: FusedStep[];
    codeSnippet?: {
      title: string;
      code: string;
    };
    troubleshootTable: FusedTable;
    checkpoints: string[];
    summary: string;
    exercises: string[];
    furtherReading: string[];
  };
  ch2: {
    num: string;
    title: string;
    lead: string;
    knowledgeGoal: string;
    skillGoal: string;
    literacyGoal: string;
    keywords: string[];
    deviceRolesTable: FusedTable;
    deviceChangeNote: string;
    taskChainParagraphs: string[];
    taskChainNotice: string;
    startupSteps: FusedStep[];
    codeSnippet: {
      title: string;
      code: string;
    };
    stateCheckTable: FusedTable;
    checkpoints: string[];
    commonErrorsTable: FusedTable;
    summary: string;
    exercises: string[];
    furtherReading: string[];
  };
}
