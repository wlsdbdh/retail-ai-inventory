import { AI_DECISION_THRESHOLDS } from "@/lib/constants";
import type { AiMatchInput, AiMatchResult } from "@/types/aiMatch";
import type { AiMatchingService } from "./aiMatchingService";
import { mockProducts } from "./mockProducts";

function getDecisionType(topScore: number): AiMatchResult["decisionType"] {
  if (topScore >= AI_DECISION_THRESHOLDS.autoRegister) {
    return "auto_registered";
  }

  if (topScore >= AI_DECISION_THRESHOLDS.candidateRequired) {
    return "candidate_required";
  }

  return "manual_review_required";
}

export const fakeAiMatchingService: AiMatchingService = {
  async matchImage(input: AiMatchInput): Promise<AiMatchResult> {
    const candidates = mockProducts.slice(0, 3).map((product, index) => ({
      product,
      score: Number((0.92 - index * 0.09).toFixed(2)),
      rank: index + 1,
    }));

    const topScore = candidates[0]?.score ?? 0;

    return {
      uploadedImageId: input.uploadedImageId,
      decisionType: getDecisionType(topScore),
      topScore,
      candidates,
    };
  },
};
