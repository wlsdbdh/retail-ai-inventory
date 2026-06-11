import type { Product } from "./product";

export type AiDecisionType =
  | "auto_registered"
  | "candidate_required"
  | "manual_review_required";

export type AiMatchCandidate = {
  product: Product;
  score: number;
  rank: number;
};

export type AiMatchInput = {
  uploadedImageId: string;
  imageUrl: string;
};

export type AiMatchResult = {
  uploadedImageId: string;
  decisionType: AiDecisionType;
  topScore: number;
  candidates: AiMatchCandidate[];
};
