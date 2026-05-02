import { JobManager } from "./jobManager";
import { JobPriority, LogLevel } from "../../types";
import { Logger } from "./logger";
import { SYSTEM_INSTRUCTIONS_SDXL } from "../../constants/instructions";
import { PROMPTS } from "../../constants/prompts";

export interface PromptSettings {
  origin: string;
  hair: string;
  eyes: string;
  skin: string;
  chest: string;
  background: string;
  pose: string;
  lighting: string;
  perspective: string;
  expression: string;
  bodyPaint: string;
  clothing: string;
  bodyHair: string;
  priority: JobPriority;
}

export class PromptGenerator {
  public static async generatePrompt(settings: PromptSettings) {
    const jobManager = JobManager.getInstance();
    const logger = Logger.getInstance();

    const userPrompt = PROMPTS.GENERATE_SDXL(settings);

    jobManager.addJob({
      name: `Generate ${settings.origin} prompt`,
      priority: settings.priority,
      resultType: 'text',
      promptData: {
        prompt: userPrompt,
        systemInstructions: SYSTEM_INSTRUCTIONS_SDXL
      }
    });

    logger.log(LogLevel.INFO, "Job Queued", { origin: settings.origin, priority: settings.priority });
  }
}
