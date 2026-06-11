import type { AiMatchInput, AiMatchResult } from "@/types/aiMatch";
import type { AiMatchingService } from "./aiMatchingService";

export const googleVisionMatchingService: AiMatchingService = {
  async matchImage(_input: AiMatchInput): Promise<AiMatchResult> {
    throw new Error(
      "Google Vision API is not connected yet. Use fakeAiMatchingService for now.",
    );
  },
};
