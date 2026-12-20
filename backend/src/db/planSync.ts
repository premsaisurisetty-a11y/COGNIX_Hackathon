import {
  PLAN_BRIEF_SECTIONS,
  PLAN_CONFIG,
  PLAN_FAQS,
  PLAN_PENDING_STATEMENT_BODY,
  PLAN_SCHEDULE,
} from './eventPlan';
import type { DataStore } from './types';

/** Placeholder statement body used before the COGNIX ’27 plan. */
export const OLD_PENDING_BODY =
  'The full problem description, constraints and evaluation notes will be published here when statements are released on Friday.';

/**
 * Writes the event plan into the store: event settings, the whole schedule,
 * brief sections and FAQs, plus placeholder statement bodies. Tracks, statement
 * titles, results, publish toggles, links and admins are left untouched.
 */
export async function applyEventPlan(store: DataStore): Promise<void> {
  await store.updateConfig({ ...PLAN_CONFIG });

  for (const day of await store.listScheduleDays()) await store.deleteScheduleDay(day.id);
  let dayOrder = 1;
  for (const day of PLAN_SCHEDULE) {
    const created = await store.createScheduleDay({
      num: day.num,
      name: day.name,
      dateLabel: day.dateLabel,
      summary: day.summary,
      sortOrder: dayOrder++,
    });
    let itemOrder = 1;
    for (const item of day.items) {
      await store.createScheduleItem(created.id, { ...item, sortOrder: itemOrder++ });
    }
  }

  for (const b of await store.listBriefSections()) await store.deleteBriefSection(b.id);
  let briefOrder = 1;
  for (const section of PLAN_BRIEF_SECTIONS) {
    await store.createBriefSection({ ...section, sortOrder: briefOrder++ });
  }

  for (const f of await store.listFaqs()) await store.deleteFaq(f.id);
  let faqOrder = 1;
  for (const faq of PLAN_FAQS) {
    await store.createFaq({ ...faq, sortOrder: faqOrder++ });
  }

  for (const s of await store.listStatements()) {
    if (s.body === OLD_PENDING_BODY) await store.updateStatement(s.id, { body: PLAN_PENDING_STATEMENT_BODY });
  }
}
