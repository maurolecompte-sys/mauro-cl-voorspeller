# Mauro CL Voorspeller

Next.js App Router-prototype voor een Champions League voorspellings- en statistiekenwebsite. De huidige dashboardinterface gebruikt realistische **demodata**; er is nog geen live voetbaldata-, login- of opslag-API aangesloten.

## Projectstructuur

```text
app/
  globals.css       Tailwind basis en globale donkere styling
  layout.tsx        Root layout en metadata
  page.tsx          App Router startpagina
components/
  dashboard.tsx     Interactief voorspeldashboard (client component)
lib/
  mock-data.ts      Wedstrijden, spelers, klassement en assistent-data
prisma/
  schema.prisma     PostgreSQL datamodel
package.json
postcss.config.js
tailwind.config.ts
tsconfig.json
next.config.ts
```

## Lokaal starten

Vereist Node.js 20.9+ en PostgreSQL voor databasefuncties.

```bash
npm install
cp .env.example .env
# Zet DATABASE_URL in .env naar je PostgreSQL-database
npx prisma generate
npm run dev
```

Open http://localhost:3000. Voorspellingen in de demo worden lokaal in de browser bewaard. Om schemawijzigingen naar een ontwikkeldatabase te sturen: `npm run db:push`.

## Datamodel

Het Prisma-schema bevat gebruikers en poules, clubs, selectie/spelers, trainers en loopbanen, historische seizoenen en clubprestaties, wedstrijdschema en uitslagen, voorspellingen en scorevelden, wedstrijd-/scheidsrechterstatistieken, blessures en een VAR-eventlogboek. Voer `npx prisma validate` uit om het schema te controleren.

## Belangrijk

De dashboarddata en voorbeeldscores zijn illustratief en niet actueel of officieel. Voor productie zijn authenticatie, server-side validatie en puntentelling, database-seeding, databron/API-rechten, privacybeveiliging en een geplande data-update nodig. De naam UEFA en clubnamen worden alleen gebruikt om de voetbalcompetitie aan te duiden; dit is een onafhankelijk fanproject.
