import { describe, expect, it } from 'vitest';
import { PLAN_PENDING_STATEMENT_BODY, PLAN_SCHEDULE } from '../src/db/eventPlan';
import { applyEventPlan, OLD_PENDING_BODY } from '../src/db/planSync';
import { InMemoryStore } from './inMemoryStore';

describe('applyEventPlan', () => {
  it('replaces old Friday/Saturday content with the COGNIX ’27 plan', async () => {
    const store = new InMemoryStore();
    await store.seedDefaultsIfEmpty({ adminEmail: 'a@b.c', adminPassword: 'secret123', adminName: 'A' });

    // Simulate a database seeded before the plan existed
    await store.updateConfig({ eventName: 'COGNIX ’26', releaseDateText: 'Friday, date to be announced' });
    for (const d of await store.listScheduleDays()) await store.deleteScheduleDay(d.id);
    const old = await store.createScheduleDay({ num: '01', name: 'Friday', dateLabel: 'DATE TBA', summary: 'old', sortOrder: 1 });
    await store.createScheduleItem(old.id, { time: 'TBA', title: 'old', note: '', sortOrder: 1 });
    const [first] = await store.listStatements();
    await store.updateStatement(first.id, { body: OLD_PENDING_BODY, title: 'Kept title' });

    await applyEventPlan(store);

    const cfg = await store.getConfig();
    expect(cfg.eventName).toBe('COGNIX ’27');
    expect(cfg.releaseDateText).toBe('Wednesday, 6 January 2027 at 6:00 PM');
    const days = await store.listScheduleDays();
    expect(days.map((d) => d.name)).toEqual(PLAN_SCHEDULE.map((d) => d.name));
    expect((await store.listScheduleItems()).length).toBe(PLAN_SCHEDULE.reduce((n, d) => n + d.items.length, 0));
    expect(await store.listFaqs()).toHaveLength(5);
    expect(await store.listBriefSections()).toHaveLength(4);
    const updated = (await store.listStatements()).find((s) => s.id === first.id)!;
    expect(updated.body).toBe(PLAN_PENDING_STATEMENT_BODY);
    expect(updated.title).toBe('Kept title');

    // Running it again is safe
    await applyEventPlan(store);
    expect(await store.listScheduleDays()).toHaveLength(PLAN_SCHEDULE.length);
  });
});
