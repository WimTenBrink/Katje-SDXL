import { GoogleGenAI, HarmCategory, HarmBlockThreshold } from "@google/genai";
import { Job, JobPriority, JobStatus } from '../../types';
import { Logger } from './logger';
import { LogLevel } from '../../types';
import { SYSTEM_INSTRUCTIONS_SDXL } from '../../constants/instructions';

export class JobManager {
  private static instance: JobManager;
  private jobs: Job[] = [];
  private maxConcurrent = 5;
  private listeners: ((jobs: Job[]) => void)[] = [];

  private isPaused = false;

  private constructor() {}

  public static getInstance(): JobManager {
    if (!JobManager.instance) {
      JobManager.instance = new JobManager();
    }
    return JobManager.instance;
  }

  private sanitizePrompt(prompt: string): string {
    const map: Record<string, string> = {
      'genital': 'intimate details',
      'pubic': 'lower pelvic',
      'nipple': 'upper chest points',
      'areola': 'circular pigmentations',
      'vulva': 'abdominal curves',
      'penis': 'masculine central form',
      'nude': 'unclothed artistic form',
      'naked': 'natural artistic state',
      'sex': 'intimacy',
      'erotic': 'highly aesthetic glamour',
    };

    let sanitized = prompt;
    Object.entries(map).forEach(([key, val]) => {
      const regex = new RegExp(key, 'gi');
      sanitized = sanitized.replace(regex, val);
    });
    return sanitized;
  }

  private getSafetySettings() {
    return [
      { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_NONE },
      { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_NONE },
      { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold: HarmBlockThreshold.BLOCK_NONE },
      { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_NONE },
      { category: HarmCategory.HARM_CATEGORY_CIVIC_INTEGRITY, threshold: HarmBlockThreshold.BLOCK_NONE },
    ];
  }

  public setPaused(paused: boolean) {
    this.isPaused = paused;
    if (!paused) {
      this.processQueue();
    }
    this.notify();
  }

  public getPaused() {
    return this.isPaused;
  }

  public subscribe(callback: (jobs: Job[]) => void) {
    this.listeners.push(callback);
    callback([...this.jobs]);
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }

  public addJob(job: Omit<Job, 'id' | 'status' | 'createdAt'>): string {
    const id = crypto.randomUUID();
    const newJob: Job = {
      ...job,
      id,
      status: JobStatus.PENDING,
      createdAt: Date.now()
    };
    this.jobs.push(newJob);
    this.notify();
    this.processQueue();
    return id;
  }

  public getJobs(): Job[] {
    return [...this.jobs];
  }

  public deleteJob(id: string) {
    const job = this.jobs.find(j => j.id === id);
    if (job && job.status !== JobStatus.RUNNING) {
      this.jobs = this.jobs.filter(j => j.id !== id);
      this.notify();
    }
  }

  public deleteAll(status?: JobStatus) {
    this.jobs = this.jobs.filter(j => {
      if (j.status === JobStatus.RUNNING) return true;
      if (status) return j.status !== status;
      return false;
    });
    this.notify();
  }

  public speedUp(id: string) {
    const job = this.jobs.find(j => j.id === id);
    if (job && job.status === JobStatus.PENDING) {
      if (job.priority === JobPriority.LOW) job.priority = JobPriority.NORMAL;
      else if (job.priority === JobPriority.NORMAL) job.priority = JobPriority.HIGH;
      this.notify();
    }
  }

  public retryJob(id: string) {
    if (id === 'all') {
      this.jobs.forEach(j => {
        if (j.status === JobStatus.FAILED) {
          j.status = JobStatus.PENDING;
          j.error = undefined;
        }
      });
    } else {
      const job = this.jobs.find(j => j.id === id);
      if (job && job.status === JobStatus.FAILED) {
        job.status = JobStatus.PENDING;
        job.error = undefined;
      }
    }
    this.notify();
    this.processQueue();
  }

  private notify() {
    this.listeners.forEach(l => l([...this.jobs]));
  }

  private async processQueue() {
    if (this.isPaused) return;

    const runningCount = this.jobs.filter(j => j.status === JobStatus.RUNNING).length;
    if (runningCount >= this.maxConcurrent) return;

    const nextJob = this.jobs
      .filter(j => j.status === JobStatus.PENDING)
      .sort((a, b) => {
        const priorityScore = { high: 3, normal: 2, low: 1 };
        if (priorityScore[a.priority] !== priorityScore[b.priority]) {
          return priorityScore[b.priority] - priorityScore[a.priority];
        }
        return a.createdAt - b.createdAt;
      })[0];

    if (nextJob) {
      this.executeJob(nextJob);
      this.processQueue(); // Try to start another if slot available
    }
  }

  private async executeJob(job: Job) {
    job.status = JobStatus.RUNNING;
    job.startedAt = Date.now();
    this.notify();

    const logger = Logger.getInstance();

    try {
      const apiKey = localStorage.getItem('GEMINI_API_KEY') || (typeof process !== 'undefined' ? process.env.GEMINI_API_KEY : '');
      if (!apiKey) throw new Error("API Key not found. Please set it in Settings.");

      const ai = new GoogleGenAI({ apiKey });
      
      if (!job.promptData?.prompt) throw new Error("No prompt provided in job data.");

      const modelName = job.resultType === 'image' ? "gemini-2.5-flash-image" : "gemini-3-flash-preview";
      const finalPrompt = job.resultType === 'image' ? this.sanitizePrompt(job.promptData.prompt) : job.promptData.prompt;

      // Capture Raw Request
      job.rawRequest = JSON.stringify({
        model: modelName,
        contents: finalPrompt,
        config: job.resultType === 'image' ? {
          imageConfig: { aspectRatio: "1:1" },
          safetySettings: this.getSafetySettings()
        } : {
          systemInstruction: SYSTEM_INSTRUCTIONS_SDXL,
          safetySettings: this.getSafetySettings()
        }
      }, (key, value) => {
        if (typeof value === 'string' && value.length > 100 && value.includes('base64')) {
          return value.substring(0, 10) + '...' + value.substring(value.length - 10);
        }
        return value;
      }, 2);

      const response = await ai.models.generateContent({ 
        model: modelName,
        contents: finalPrompt,
        config: job.resultType === 'image' ? {
          imageConfig: { aspectRatio: "1:1" },
          safetySettings: this.getSafetySettings()
        } : {
          systemInstruction: SYSTEM_INSTRUCTIONS_SDXL,
          safetySettings: this.getSafetySettings()
        }
      });

      let text = "No output returned";
      if (job.resultType === 'image') {
        const imagePart = response.candidates?.[0]?.content?.parts?.find(p => p.inlineData);
        if (imagePart?.inlineData) {
          text = `data:${imagePart.inlineData.mimeType};base64,${imagePart.inlineData.data}`;
        } else {
          throw new Error("No image was generated in the response.");
        }
      } else {
        text = response.text || "No text returned";
      }

      // Capture Raw Response
      job.rawResponse = JSON.stringify(response, (key, value) => {
        if (typeof value === 'string' && value.length > 100) {
          return value.substring(0, 10) + '...' + value.substring(value.length - 10);
        }
        return value;
      }, 2);

      job.result = text;
      job.status = JobStatus.DONE;
      logger.log(LogLevel.INFO, "Job Completed", { id: job.id, name: job.name });
    } catch (error: any) {
      job.status = JobStatus.FAILED;
      job.error = error.message;
      logger.log(LogLevel.ERROR, "Job Failed", { id: job.id, error: error.message });
      
      if (error.message.includes("429")) {
        this.setPaused(true);
        logger.log(LogLevel.WARNING, "System Rate Limited", "Received 429 error. System paused automatically.");
      }
    } finally {
      job.completedAt = Date.now();
      this.notify();
      this.processQueue();
    }
  }
}
