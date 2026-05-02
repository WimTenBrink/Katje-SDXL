/**
 * @license MIT
 * Katje B.V. - "Knowledge And Technology Joyfully Engaged"
 */

export const PROMPTS = {
  GENERATE_SDXL: (settings: any) => `
Create a high-quality SDXL prompt pair (Positive and Negative) for a subject with the following matrix.
Aesthetic: Professional Glamour photography, high-end editorial, depth of field.

[POSITIVE PROMPT REQUIREMENTS]
Structure for 'positive_short': [Body Shapes/Anatomy] -> [Skin & Hair Color/Style] -> [All other details]

Framing & Composition:
- Perspective: ${settings.perspective}
- Full body shot, head-to-toe visibility
- (Full body:1.4), (wide shot:1.3), showing entire physique

Genetic & Anatomical Matrix:
- Origin: ${settings.origin}
- Hair: ${settings.hair}
- Eyes: ${settings.eyes}
- Dermal/Skin: ${settings.skin}
- Chest Morphology: ${settings.chest}
- Age Matrix: ${settings.age}
- Auxiliary Items: ${settings.items}
- Body Hair: ${settings.bodyHair}
- Body Paint: ${settings.bodyPaint}
- Apparel & Jewelry: ${settings.clothing}
- Expression: ${settings.expression}

Environment Matrix:
- Pose: ${settings.pose}
- Location: ${settings.background}
- Lighting: ${settings.lighting}

[NEGATIVE PROMPT REQUIREMENTS]
- Prevent anatomical distortions, artifacts, and unwanted clothing.
- Weigh against: (cropped:1.5), (cutoff:1.4), (low quality:1.3), (deformed:1.3).

[OUTPUT FORMAT]
Return exactly a JSON object with this structure:
{
  "positive_short": "the weighted positive prompt string (~60 tokens)",
  "positive_medium": "the weighted positive prompt string (~120 tokens)",
  "positive_long": "the weighted positive prompt string (unlimited/highly detailed)",
  "negative": "the weighted negative prompt string"
}
`.trim(),
  
  SYSTEM_IDENTITY: "You are the Katje SDXL Prompt Architect. You generate precise, professional image generation prompts in a JSON format. IMPORTANT: Never use the word 'cup' in your output (it causes AI to generate mugs). Use terms like 'volume', 'proportional size' or 'anatomical proportion' instead. Ensure all terms are unambiguous and focused strictly on the subject's aesthetic features."
};
