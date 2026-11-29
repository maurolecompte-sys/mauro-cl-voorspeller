import { prisma } from "@/lib/prisma";

async function main() {
  const competition = await prisma.competition.upsert({ where: { slug: "uefa-champions-league" }, update: {}, create: { name: "UEFA Champions League", slug: "uefa-champions-league" } });
  const season = await prisma.season.upsert({ where: { year: 2025 }, update: {}, create: { name: "2025/26", year: 2025, competitionId: competition.id } });
  const clubs = [
    { name: "Real Madrid", shortName: "RMA", slug: "real-madrid", country: "Spanje", stadium: "Santiago Bernabéu" },
    { name: "Manchester City", shortName: "MCI", slug: "manchester-city", country: "Engeland", stadium: "Etihad Stadium" },
    { name: "Bayern München", shortName: "FCB", slug: "bayern-munchen", country: "Duitsland", stadium: "Allianz Arena" },
    { name: "Arsenal", shortName: "ARS", slug: "arsenal", country: "Engeland", stadium: "Emirates Stadium" },
    { name: "Paris Saint-Germain", shortName: "PSG", slug: "paris-saint-germain", country: "Frankrijk", stadium: "Parc des Princes" },
    { name: "Barcelona", shortName: "BAR", slug: "barcelona", country: "Spanje", stadium: "Estadi Olímpic" },
    { name: "Borussia Dortmund", shortName: "BVB", slug: "borussia-dortmund", country: "Duitsland", stadium: "Signal Iduna Park" },
    { name: "Atlético Madrid", shortName: "ATM", slug: "atletico-madrid", country: "Spanje", stadium: "Metropolitano" },
  ];
  const records = await Promise.all(clubs.map((club) => prisma.club.upsert({ where: { slug: club.slug }, update: club, create: club })));
  const coaches = ["Carlo Ancelotti", "Pep Guardiola", "Vincent Kompany", "Mikel Arteta", "Luis Enrique", "Hansi Flick", "Niko Kovač", "Diego Simeone"];
  for (const [index, club] of records.entries()) {
    const coach = await prisma.coach.upsert({ where: { id: `seed-coach-${index}` }, update: { name: coaches[index] }, create: { id: `seed-coach-${index}`, name: coaches[index], nationality: "Europees", preferredFormation: "4-3-3" } });
    await prisma.club.update({ where: { id: club.id }, data: { currentCoachId: coach.id } });
    await prisma.coachClubHistory.upsert({ where: { id: `seed-history-${index}` }, update: {}, create: { id: `seed-history-${index}`, coachId: coach.id, clubId: club.id } });
  }
  const referees = await prisma.referee.upsert({ where: { id: "seed-referee" }, update: {}, create: { id: "seed-referee", name: "Danny Makkelie", nationality: "Nederland" } });
  const match = await prisma.match.upsert({ where: { id: "seed-match-rma-mci" }, update: {}, create: { id: "seed-match-rma-mci", seasonId: season.id, homeClubId: records[0].id, awayClubId: records[1].id, refereeId: referees.id, stage: "QUARTER_FINAL", matchday: 1, kickoffAt: new Date("2026-04-07T19:00:00Z"), venue: "Santiago Bernabéu" } });
  await prisma.matchStats.upsert({ where: { matchId: match.id }, update: {}, create: { matchId: match.id, homePossession: 51, awayPossession: 49, homeShots: 14, awayShots: 12, homeCorners: 6, awayCorners: 5, varChecks: 1 } });
  await prisma.varEvent.upsert({ where: { id: "seed-var-event" }, update: {}, create: { id: "seed-var-event", matchId: match.id, minute: 34, eventType: "GOAL_CHECK", description: "Doelpunt gecontroleerd; beslissing blijft staan.", overturned: false } });
  const user = await prisma.user.upsert({ where: { email: "demo@maurocl.local" }, update: {}, create: { email: "demo@maurocl.local", name: "Mauro Demo" } });
  const group = await prisma.predictionGroup.upsert({ where: { id: "seed-poule" }, update: {}, create: { id: "seed-poule", name: "Champions League Poule", ownerId: user.id } });
  await prisma.groupMember.upsert({ where: { groupId_userId: { groupId: group.id, userId: user.id } }, update: {}, create: { groupId: group.id, userId: user.id, points: 284 } });
  console.log("Mockdata seeded:", { clubs: records.length, match: match.id, group: group.name });
}

main().catch((error: unknown) => { console.error(error); process.exitCode = 1; }).finally(async () => prisma.$disconnect());
