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
  age: string;
  items: string;
  priority: JobPriority;
}

export class PromptGenerator {
  public static async generatePrompt(settings: PromptSettings, scenario?: string) {
    const jobManager = JobManager.getInstance();
    const logger = Logger.getInstance();

    let userPrompt = PROMPTS.GENERATE_SDXL(settings);

    if (scenario) {
      userPrompt = `You must generate a high-quality SDXL image prompt based on the following CHARATER MODULE and NARRATIVE SCENARIO.
      
CHARACTER MODULE:
${userPrompt}

NARRATIVE SCENARIO:
${scenario}

STRICT DIRECTIVES:
1. Extract ALL specific objects, clothing, and environmental details from the SCENARIO.
2. Synchronize the CHARACTER MODULE's physical traits with the SCENARIO's action/setting.
3. If the SCENARIO mentions clothing or items not in the MODULE, they take precedence and MUST be included.
4. If the scenario implies a specific emotion or interaction, adjust the expression and pose accordingly.
5. NO CUP RULE: Do not use the word "cup".
6. Output ONLY the final prompt string inside a clear text block.`;
    }

    jobManager.addJob({
      name: scenario ? `Process Scenario Prompt` : `Generate ${settings.origin} prompt`,
      priority: settings.priority,
      resultType: 'text',
      promptData: {
        prompt: userPrompt,
        systemInstructions: SYSTEM_INSTRUCTIONS_SDXL
      }
    });

    logger.log(LogLevel.INFO, scenario ? "Scenario Job Queued" : "Job Queued", { origin: settings.origin, priority: settings.priority });
  }
}
