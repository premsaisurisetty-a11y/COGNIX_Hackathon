/**
 * COGNIX ’27 event plan (ACM Mahotsav 2027).
 *
 * Single source of truth for the portal's default content. Used by:
 *  - MongoStore.seedDefaultsIfEmpty() when a fresh database is seeded
 *  - `npm run apply-plan`, which pushes this plan into an existing database
 *
 * Timeline:
 *  - 19 Dec 2026 – 30 Dec 2026: registrations open (hackathon, esports, cultural)
 *  - 5 Jan 2027: Hackathon Kickstarter shared on the ACM Mahotsav WhatsApp group
 *  - 6 Jan 2027, 6:00 PM: problem statements released
 *  - 7 Jan 2027: hackathon day on campus
 *  - 8 Jan 2027: esports + cultural activities (ACM Mahotsav, outside this portal)
 */

/** Bump this when the plan changes; servers re-apply it once on startup. */
export const PLAN_VERSION = 'cognix27-mahotsav-v5';

export const PLAN_CONFIG = {
  eventName: 'COGNIX ’27',
  eventTagline: 'COGNIX ’27 — ACM MAHOTSAV 2027',
  campusLocation: 'Bowrampet, Hyderabad',
  eventDate: 'Thursday, 7 January 2027',
  venue: 'KLH Bowrampet Campus, Hyderabad',
  releaseLabel: 'RELEASES 6 JAN, 6:00 PM',
  releaseDateText: 'Wednesday, 6 January 2027 at 6:00 PM',
  problemsIntro:
    'Statements are grouped by track. Pick one and build an intelligent full-stack application around it.',
  scheduleIntro:
    'Problem statements go out at 6:00 PM on 6 January, and teams can start building that evening. The hackathon continues on campus on 7 January.',
  scheduleFooterNote:
    'COGNIX ’27 IS PART OF ACM MAHOTSAV 2027. ESPORTS AND CULTURAL EVENTS FOLLOW ON 8 JANUARY. TIMINGS MAY BE UPDATED; THIS PAGE IS THE LATEST VERSION.',
  resultsIntro: 'Winning teams are announced on the evening of 7 January, after project evaluation.',
  briefHeadline: 'Build an intelligent full-stack application in one day.',
  briefSummary:
    'Hosted by ACM KLH Student Chapter, Bowrampet, Hyderabad, as part of ACM Mahotsav 2027. Problem statements are released at 6:00 PM on 6 January; teams can start building right away, continue on campus on 7 January, and present their projects for evaluation that afternoon.',
} as const;

export const PLAN_PENDING_STATEMENT_BODY =
  'The full problem description, constraints and evaluation notes will be published here at 6:00 PM on 6 January 2027.';

export interface PlanScheduleDay {
  num: string;
  name: string;
  dateLabel: string;
  summary: string;
  items: Array<{ time: string; title: string; note: string }>;
}

export const PLAN_SCHEDULE: PlanScheduleDay[] = [
  {
    num: '01',
    name: 'Registrations',
    dateLabel: '19 – 30 DEC 2026',
    summary: 'Registration forms for all ACM Mahotsav events are open.',
    items: [
      {
        time: '19 DEC',
        title: 'Registrations open',
        note: 'Forms for the hackathon, esports and cultural events are released.',
      },
      {
        time: '30 DEC',
        title: 'Registrations close',
        note: 'Last day to register your team for COGNIX ’27.',
      },
    ],
  },
  {
    num: '02',
    name: 'Tuesday',
    dateLabel: '5 JAN 2027',
    summary: 'Hackathon Kickstarter.',
    items: [
      {
        time: 'ALL DAY',
        title: 'Hackathon Kickstarter released',
        note: 'A short guide for first-year students on how hackathons work and what to expect. Shared on the official ACM Mahotsav WhatsApp group: chat.whatsapp.com/Hjec8dQEwEvGMjbufaB4JK',
      },
    ],
  },
  {
    num: '03',
    name: 'Wednesday',
    dateLabel: '6 JAN 2027',
    summary: 'Problem statements released.',
    items: [
      {
        time: '6:00 PM',
        title: 'Problem statement release',
        note: 'All tracks and statements are published on the Problem statements page. Teams can start building straight away.',
      },
    ],
  },
  {
    num: '04',
    name: 'Thursday',
    dateLabel: '7 JAN 2027',
    summary: 'Hackathon day, on campus.',
    items: [
      {
        time: '8:30 AM – 12:30 PM',
        title: 'Development and problem-solving',
        note: 'Teams build their solutions.',
      },
      { time: '12:30 PM – 1:30 PM', title: 'Lunch break', note: '' },
      {
        time: '1:30 PM – 3:30 PM',
        title: 'Project evaluation',
        note: 'Teams present their projects to the judging panel.',
      },
      {
        time: 'EVENING',
        title: 'Winners announced',
        note: 'Results are published on the Results page.',
      },
    ],
  },
];

export const PLAN_BRIEF_SECTIONS = [
  {
    num: '01',
    heading: 'Format',
    body: 'Problem statements are grouped by track and published at 6:00 PM on 6 January. Teams pick one statement and build an intelligent full-stack application: start as soon as statements are out on 6 January, then continue on campus on 7 January from 8:30 AM to 12:30 PM.',
  },
  {
    num: '02',
    heading: 'Deliverables',
    body: 'A working full-stack prototype, its source repository, and a live demonstration for the judging panel during the 1:30 PM – 3:30 PM evaluation session.',
  },
  {
    num: '03',
    heading: 'Evaluation',
    body: 'Projects are judged on problem fit, technical execution, usability, and real-world impact. Winners are announced on the evening of 7 January and published on the Results page.',
  },
  {
    num: '04',
    heading: 'New to hackathons?',
    body: 'First-year students: read the Hackathon Kickstarter, shared on the ACM Mahotsav WhatsApp group on 5 January. It explains how hackathons work and what to expect on the day.',
  },
];

export const PLAN_FAQS = [
  {
    question: 'How do I register?',
    answer:
      'Fill in the COGNIX ’27 registration form at tally.so/r/RWzOKj (use the Register button at the top of any page). Registrations are open from 19 December to 30 December 2026.',
    category: 'Registration',
  },
  {
    question: 'When are the problem statements released?',
    answer:
      'At 6:00 PM on Wednesday, 6 January 2027, on the Problem statements page. You can start building that evening and continue on campus on 7 January.',
    category: 'General',
  },
  {
    question: 'When does the hackathon take place?',
    answer:
      'On Thursday, 7 January 2027. Development runs from 8:30 AM to 12:30 PM, lunch is 12:30 PM – 1:30 PM, and project evaluation is 1:30 PM – 3:30 PM.',
    category: 'Schedule',
  },
  {
    question: 'This is my first hackathon. Where do I start?',
    answer:
      'Read the Hackathon Kickstarter, released on 5 January on the official ACM Mahotsav WhatsApp group (chat.whatsapp.com/Hjec8dQEwEvGMjbufaB4JK). It covers how hackathons work and what to expect.',
    category: 'General',
  },
  {
    question: 'Where will winning teams and projects be announced?',
    answer:
      'Winners are announced on the evening of 7 January and published on the Results page along with the project showcase.',
    category: 'Results',
  },
];
