import { z } from "zod";

export const predictionSchema = z.object({
  groupId: z.string().min(1).max(64),
  matchId: z.string().min(1).max(64),
  homeScore: z.number().int().min(0).max(20),
  awayScore: z.number().int().min(0).max(20),
  halfHomeScore: z.number().int().min(0).max(20).nullable().optional(),
  halfAwayScore: z.number().int().min(0).max(20).nullable().optional(),
  firstScorerId: z.string().min(1).max(64).nullable().optional(),
  totalYellowCards: z.number().int().min(0).max(30).nullable().optional(),
  totalRedCards: z.number().int().min(0).max(10).nullable().optional(),
  varIntervention: z.boolean().nullable().optional(),
}).strict();

export type PredictionInput = z.infer<typeof predictionSchema>;

export function calculatePoints(pick: { homeScore: number; awayScore: number }, result: { homeScore: number; awayScore: number }) {
  const exact = pick.homeScore === result.homeScore && pick.awayScore === result.awayScore;
  if (exact) return 5;
  const pickedOutcome = Math.sign(pick.homeScore - pick.awayScore);
  const actualOutcome = Math.sign(result.homeScore - result.awayScore);
  if (pickedOutcome === actualOutcome) return 3;
  const sameGoalDifference = pick.homeScore - pick.awayScore === result.homeScore - result.awayScore;
  return sameGoalDifference ? 1 : 0;
}
