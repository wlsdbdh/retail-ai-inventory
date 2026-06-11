import type { AiMatchCandidate } from "@/types/aiMatch";

type MatchCandidateCardProps = {
  candidate: AiMatchCandidate;
};

export function MatchCandidateCard({ candidate }: MatchCandidateCardProps) {
  return (
    <article className="panel">
      <h2>{candidate.product.name}</h2>
      <p>매칭 점수: {Math.round(candidate.score * 100)}%</p>
    </article>
  );
}
