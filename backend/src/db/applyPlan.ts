/**
 * Pushes the COGNIX ’27 / ACM Mahotsav 2027 plan (src/db/eventPlan.ts) into an
 * existing MongoDB database.
 *
 *   npm run apply-plan            # show what would change, write nothing
 *   npm run apply-plan -- --yes   # apply the changes
 *
 * What it changes:
 *  - Event settings: name, tagline, date, venue, release label/date, intros, brief text
 *  - Schedule: replaces ALL schedule days and items with the plan's timeline
 *  - Brief sections and FAQs: replaces ALL of them with the plan's versions
 *  - Problem statements: only placeholder bodies that still say "released on Friday"
 *
 * It never touches tracks, statement titles, podium, showcase, release/publish
 * toggles, social links or admin accounts.
 */
import { env } from '../config/env';
import { PLAN_BRIEF_SECTIONS, PLAN_CONFIG, PLAN_FAQS, PLAN_SCHEDULE } from './eventPlan';
import { applyEventPlan, OLD_PENDING_BODY } from './planSync';
import { MongoStore } from './mongoStore';

async function main() {
  const apply = process.argv.includes('--yes');
  if (!env.mongodbUri) {
    throw new Error('MONGODB_URI is required in .env to apply the event plan');
  }

  const store = new MongoStore(env.mongodbUri, env.mongodbDbName || undefined);
  try {
    await store.init();

    const [days, briefs, faqs, statements] = await Promise.all([
      store.listScheduleDays(),
      store.listBriefSections(),
      store.listFaqs(),
      store.listStatements(),
    ]);
    const placeholderStatements = statements.filter((s) => s.body === OLD_PENDING_BODY);

    console.log(apply ? 'Applying COGNIX ’27 plan...' : 'Dry run (add --yes to apply):');
    console.log(`  Event settings: update ${Object.keys(PLAN_CONFIG).length} fields`);
    console.log(`  Schedule: replace ${days.length} day(s) with ${PLAN_SCHEDULE.length}`);
    console.log(`  Brief sections: replace ${briefs.length} with ${PLAN_BRIEF_SECTIONS.length}`);
    console.log(`  FAQs: replace ${faqs.length} with ${PLAN_FAQS.length}`);
    console.log(`  Placeholder statement bodies: update ${placeholderStatements.length}`);

    if (!apply) return;

    await applyEventPlan(store);

    console.log('Done. The public portal now shows the COGNIX ’27 plan.');
  } finally {
    await store.close();
  }
}

main().catch((err) => {
  console.error('Failed to apply the event plan:', err);
  process.exit(1);
});
