import type { AiMatchInput, AiMatchResult } from "@/types/aiMatch";

export interface AiMatchingService {
  matchImage(input: AiMatchInput): Promise<AiMatchResult>;
}
