/**
 * @license MIT
 * Katje B.V. - "Knowledge And Technology Joyfully Engaged"
 */

export enum JobPriority {
  LOW = 'low',
  NORMAL = 'normal',
  HIGH = 'high'
}

export enum JobStatus {
  PENDING = 'pending',
  RUNNING = 'running',
  DONE = 'done',
  FAILED = 'failed'
}

export interface Job {
  id: string;
  name: string;
  priority: JobPriority;
  status: JobStatus;
  createdAt: number;
  startedAt?: number;
  completedAt?: number;
  error?: string;
  rawRequest?: string;
  rawResponse?: string;
  result?: any;
  resultType?: 'markdown' | 'image' | 'xml' | 'json' | 'text';
  promptData?: {
    prompt: string;
    systemInstructions?: string;
    images?: string[];
  };
}

export enum LogLevel {
  INFO = 'info',
  WARNING = 'warning',
  ERROR = 'error'
}

export interface LogEntry {
  id: string;
  timestamp: number;
  title: string;
  level: LogLevel;
  details: string;
}

export interface AppState {
  jobs: Job[];
  logs: LogEntry[];
  settings: {
    apiKey: string;
  };
  resources: {
    memory: string;
    cpu: string;
    lastUpdated: number;
  };
  ui: {
    activeJobId?: string;
    isPaused: boolean;
  };
}
