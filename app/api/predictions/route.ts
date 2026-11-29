import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { predictionSchema } from "@/lib/predictions";

export async function POST(request: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "Log in om je voorspelling op te slaan." }, { status: 401 });

  let payload: unknown;
  try { payload = await request.json(); } catch { return NextResponse.json({ error: "Ongeldige JSON-invoer." }, { status: 400 }); }
  const parsed = predictionSchema.safeParse(payload);
  if (!parsed.success) return NextResponse.json({ error: "Controleer je invoer.", details: parsed.error.flatten() }, { status: 422 });
  const input = parsed.data;

  try {
    const [membership, match] = await Promise.all([
      prisma.groupMember.findUnique({ where: { groupId_userId: { groupId: input.groupId, userId } } }),
      prisma.match.findUnique({ where: { id: input.matchId }, select: { id: true, kickoffAt: true, status: true } }),
    ]);
    if (!membership) return NextResponse.json({ error: "Je bent geen lid van deze poule." }, { status: 403 });
    if (!match) return NextResponse.json({ error: "Wedstrijd niet gevonden." }, { status: 404 });
    if (match.status !== "SCHEDULED" || match.kickoffAt <= new Date()) return NextResponse.json({ error: "Voorspellen kan niet meer voor deze wedstrijd." }, { status: 409 });

    const prediction = await prisma.prediction.upsert({
      where: { groupId_userId_matchId: { groupId: input.groupId, userId, matchId: input.matchId } },
      create: { ...input, userId, pointsAwarded: 0 },
      update: { ...input, pointsAwarded: 0 },
    });
    return NextResponse.json({ prediction }, { status: 200 });
  } catch (error) {
    console.error("Prediction save failed", error);
    return NextResponse.json({ error: "Opslaan is tijdelijk niet mogelijk." }, { status: 500 });
  }
}
