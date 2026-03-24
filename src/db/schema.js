import {
  pgTable,
  serial,
  text,
  integer,
  timestamp,
  pgEnum,
  jsonb,
} from 'drizzle-orm/pg-core';

// Define the 'match_schema' enum
export const matchSchemaEnum = pgEnum('match_schema', [
  'scheduled',
  'live',
  'finished',
  'cancelled',
]);

// Define the 'matches' table
export const matches = pgTable('matches', {
  id: serial('id').primaryKey(),
  sport: text('sport').notNull(),
  homeTeam: text('home_team').notNull(),
  awayTeam: text('away_team').notNull(),
  homeScore: integer('home_score'),
  awayScore: integer('away_score'),
  startTime: timestamp('start_time').notNull(),
  status: matchSchemaEnum('status').default('scheduled'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Define the 'commentary' table
export const commentary = pgTable('commentary', {
  id: serial('id').primaryKey(),
  matchId: integer('match_id')
    .references(() => matches.id)
    .notNull(),
  minute: integer('minute'),
  sequence: integer('sequence'),
  period: text('period'),
  eventType: text('event_type'),
  actor: text('actor'),
  team: text('team'),
  metadata: jsonb('metadata'),
  description: text('description'),
  tags: text('tags').array(),
  message: text('message').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});
