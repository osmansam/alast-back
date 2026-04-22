export type AnswerOption = {
  value: string;
  label: string;
};

export type AnswerGenerationPlanItem = {
  value: string;
  count: number;
};

export const getAnswerOptionsByGameType = (gameType?: string | number) => {
  switch (Number(gameType)) {
    case 1:
      return [
        { value: 'Claim', label: 'Claim' },
        { value: 'Evidence', label: 'Evidence' },
      ];
    case 2:
      return [
        { value: 'EvidenceCon', label: 'EvidenceCon' },
        { value: 'EvidencePro', label: 'EvidencePro' },
        { value: 'NotEvidence', label: 'NotEvidence' },
      ];
    case 3:
      return [
        { value: 'Claim', label: 'Claim' },
        { value: 'CounterClaim', label: 'CounterClaim' },
        { value: 'Reasoning', label: 'Reasoning' },
        { value: 'CounterReasoning', label: 'CounterReasoning' },
        { value: 'CounterEvidence', label: 'CounterEvidence' },
        { value: 'Evidence', label: 'Evidence' },
      ];
    default:
      return [];
  }
};

export const getAnswerGenerationPlanByGameType = (
  gameType?: string | number,
  counts?: Record<string, unknown>,
): AnswerGenerationPlanItem[] => {
  const allowedAnswerValues = new Set(
    getAnswerOptionsByGameType(gameType).map((option) => option.value),
  );

  return Object.entries(counts ?? {})
    .map(([value, count]) => ({ value, count: Number(count) }))
    .filter(
      ({ value, count }) =>
        allowedAnswerValues.has(value) && Number.isInteger(count) && count > 0,
    );
};