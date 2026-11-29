import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { prisma } from "@/lib/prisma";
import { calculatePoints } from "@/lib/predictions";

export async function POST(request: Request) {
  const secret = process.env.CRON_SECRET;
  const supplied = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? "";
  if (!secret || supplied.length !== secret.length || !timingSafeEqual(Buffer.from(supplied), Buffer.from(secret))) {
    return NextResponse.json({ error: "Niet geautoriseerd." }, { status: 401 });
  }
  let body: { matchId?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Ongeldige JSON-invoer." }, { status: 400 }); }
  if (typeof body.matchId !== "string" || body.matchId.length > 64) return NextResponse.json({ error: "matchId ontbreekt." }, { status: 422 });
  const match = await prisma.match.findUnique({ where: { id: body.matchId }, select: { id: true, status: true, homeScore: true, awayScore: true } });
  if (!match || match.status !== "COMPLETED" || match.homeScore === null || match.awayScore === null) return NextResponse.json({ error: "Alleen afgeronde wedstrijden met uitslag kunnen worden geteld." }, { status: 409 });

  const predictions = await prisma.prediction.findMany({ where: { matchId: match.id }, select: { id: true, groupId: true, userId: true, homeScore: true, awayScore: true } });
  await prisma.$transaction(async (tx) => {
    for (const prediction of predictions) {
      const points = calculatePoints(prediction, { homeScore: match.homeScore!, awayScore: match.awayScore! });
      await tx.prediction.update({ where: { id: prediction.id }, data: { pointsAwarded: points } });
      await tx.groupMember.updateMany({ where: { groupId: prediction.groupId, userId: prediction.userId }, data: { points: { increment: points } } });
    }
  });
  return NextResponse.json({ matchId: match.id, predictionsScored: predictions.length });
}
