/* UX Detective role packs: 10 roles x 5 fictional cases. All products, people and data are invented.
   Region helpers build greyscale mock UI from the primitives in css/app.css. */
(() => {
  'use strict';
  const { s, hd, bt, row, rowL, card, list, fld, ban, tog, chip, kpi, bar, pill } = window.UXD_PARTS;
  const F = (id, label, html, why) => ({ id, label, html, why });
  const I = (id, label, html) => ({ id, label, html, issue: true });

  const ROLES = [
    { id: 'pm', name: 'Project manager', short: 'PM', blurb: 'Plans, status, risks and the tools that track them.' },
    { id: 'po', name: 'Product Owner', short: 'PO', blurb: 'Backlogs, sprints and stakeholder views.' },
    { id: 'sm', name: 'Scrum Master', short: 'SM', blurb: 'Retros, stand-ups, team health and action items.' },
    { id: 'acc', name: 'Accountant', short: 'Acc', blurb: 'Close, reconciliation, journals and approvals.' },
    { id: 'ba', name: 'Business analyst', short: 'BA', blurb: 'Requirements, process maps and traceability.' },
    { id: 'dev', name: 'Developer', short: 'Dev', blurb: 'Builds, deploys, consoles and code review.' },
    { id: 'ai', name: 'AI engineer', short: 'AI', blurb: 'Training runs, evals, prompts and model releases.' },
    { id: 'ent', name: 'Entrepreneur', short: 'Ent', blurb: 'Invoices, websites, domains and first customers.' },
    { id: 'ceo', name: 'CEO', short: 'CEO', blurb: 'Dashboards, board reports and approvals.' },
    { id: 'hr', name: 'HR manager', short: 'HR', blurb: 'Hiring, leave, onboarding and offers.' },
  ];

  const C = [
    /* ---------- Project manager ---------- */
    {
      role: 'pm',
      id: 'pm-export',
      app: 'Planwise · project tool',
      url: 'planwise.example/reports',
      title: 'Is my report coming?',
      brief: 'A PM exports the weekly status report ten minutes before the steering meeting.',
      quote: 'I clicked Export three times. Then three identical PDFs arrived at once.',
      who: 'Fictional PM, Planwise',
      regions: [
        F(
          'head',
          'Report header',
          hd('Weekly status report', 'Project Atlas · Week 48'),
          'A clear title with project and week. Nothing missing.',
        ),
        F(
          'opts',
          'Report options',
          card('Include', chip('Milestones', 1) + chip('Risks', 1) + chip('Budget') + chip('Team notes', 1)),
          'Familiar toggles with a visible selected state.',
        ),
        I('export', 'Export button', row(bt('Preview'), bt('Export PDF', 1)) + s('&nbsp;')),
      ],
      best: 1,
      also: [5],
      alsoWhy: {
        5: 'Error prevention is also fair: disabling the button while it works would stop the duplicate exports.',
      },
      issue:
        'After clicking Export nothing changes: no spinner, no "Preparing your PDF", no disabled state. People assume it failed and click again.',
      whyBest:
        'Visibility of system status: any action that takes more than a second needs feedback that it was received and is in progress.',
      wrongs: { 9: 'Nothing has failed; the system simply says nothing while it works.' },
      fix: 'Change the button to "Preparing PDF…" with a spinner, disable it, and show a "Report ready, download" toast when done.',
      test: 'Watch three PMs export under time pressure; count repeat clicks in the analytics.',
    },

    { role: 'pm', id: 'delete', ref: true },

    {
      role: 'pm',
      id: 'pm-assign',
      app: 'Planwise · task detail',
      url: 'planwise.example/tasks/ATL-212',
      title: 'Who is U-4471?',
      brief: 'A PM assigns new tasks after the kick-off meeting.',
      quote: "It wants a user ID. I don't know anyone's ID, so I had to open the people directory in another tab.",
      who: 'Fictional PM, Planwise',
      regions: [
        F(
          'title',
          'Task title',
          hd('Draft the vendor shortlist', 'ATL-212 · Project Atlas'),
          'Readable title plus its key; easy to reference.',
        ),
        I('assignee', 'Assignee field', fld('Assignee (user ID)', 'e.g. U-4471', true)),
        F('due', 'Due date', fld('Due date', '12 Jan 2027 📅'), 'A date picker with a human-readable date.'),
        F('save', 'Save', row(bt('Cancel'), bt('Save task', 1)), 'Standard actions in a familiar order.'),
      ],
      best: 6,
      also: [2],
      alsoWhy: {
        2: 'Match with the real world is also defensible: people think in names and faces, not internal IDs.',
      },
      issue: 'Assigning someone requires remembering their internal ID instead of picking a person from a list.',
      whyBest:
        'Recognition rather than recall: let people choose from visible options (names, photos, recent collaborators) rather than retrieve codes from memory.',
      wrongs: { 7: 'A shortcut would help experts, but even first-time use requires recalling an ID.' },
      fix: 'Replace the field with a searchable people picker that shows names, photos and recently assigned teammates.',
      test: 'Time how long it takes to assign five tasks, and check how often the people directory is opened from this page.',
    },

    {
      role: 'pm',
      id: 'pm-dash',
      app: 'Planwise · portfolio dashboard',
      url: 'planwise.example/portfolio',
      title: 'Three milestones at risk, somewhere',
      brief: 'A PM opens the portfolio dashboard on Monday morning to see what needs attention.',
      quote: 'Fourteen charts. I found the risk alert on Wednesday, under a pie chart of task types.',
      who: 'Fictional PM, Planwise',
      regions: [
        F(
          'nav',
          'Page title and filters',
          row(hd('Portfolio overview'), bt('All projects ▾')),
          'A clear title and one familiar filter.',
        ),
        I(
          'charts',
          'Chart grid',
          kpi('Tasks created', '1,204') +
            kpi('Comments', '3,877') +
            kpi('Avg. task age', '6.2 d') +
            kpi('Task types', 'Pie ◔') +
            kpi('Logins', '88%') +
            kpi('Attachments', '412'),
        ),
        I('risk', 'Risk line', `<span class="u-tiny">3 milestones at risk · <u>details</u></span>`),
      ],
      best: 8,
      also: [],
      issue:
        'Vanity metrics fill the screen with equal weight, while the one thing a PM must act on is a tiny grey line at the bottom.',
      whyBest:
        'Aesthetic and minimalist design: every extra element competes with the information that matters and lowers its visibility.',
      wrongs: {
        1: 'The status exists; it is buried rather than missing.',
        4: 'The tiles are consistent with each other; there are just too many of the wrong ones.',
      },
      fix: 'Lead with "Needs attention: 3 milestones at risk" and their owners. Move activity metrics to a secondary tab.',
      test: 'Five-second test: "What needs your attention today?" Then ask PMs to rank which numbers they actually use.',
    },

    {
      role: 'pm',
      id: 'pm-status',
      app: 'Planwise · project list',
      url: 'planwise.example/projects',
      title: 'Green, OK, Fine or On track?',
      brief: 'A head of PMO compares the health of eight projects before a portfolio review.',
      quote: 'Is "Fine" better than "OK"? Every PM picks their own word.',
      who: 'Fictional PMO lead, Planwise',
      regions: [
        F(
          'head',
          'Header',
          row(hd('Projects', '8 active'), bt('New project', 1)),
          'A clear count and one main action.',
        ),
        I(
          'list',
          'Status column',
          list([
            ['Atlas', 'Jo Park', pill('On track')],
            ['Harbor', 'Sam Ito', pill('Green')],
            ['Juniper', 'Ana Ruiz', pill('OK')],
            ['Nimbus', 'Lee Moss', pill('Fine 👍')],
          ]),
        ),
        F(
          'legend',
          'Sort control',
          rowL(s('Sort by'), bt('Next milestone ▾')),
          'A standard sort control with a sensible default.',
        ),
      ],
      best: 4,
      also: [],
      issue:
        "The same state appears under four different labels, so a status can't be compared or filtered across projects.",
      whyBest: 'Consistency and standards: one concept should have one name and one look everywhere in a product.',
      wrongs: {
        2: 'Each word is plain English; the problem is that they all mean the same thing.',
        8: 'The list is tidy; the issue is inconsistent vocabulary.',
      },
      fix: 'Use one fixed scale (On track / At risk / Off track) with icon and text, and let PMs add a comment instead of inventing labels.',
      test: 'Card-sort the existing labels with PMs and stakeholders, and check whether filters by status return complete lists.',
    },

    /* ---------- Product Owner ---------- */
    {
      role: 'po',
      id: 'po-reorder',
      app: 'Backlogly · backlog',
      url: 'backlogly.example/backlog',
      title: 'Move up. Move up. Move up.',
      brief: 'A Product Owner reprioritises 120 backlog items after a customer escalation.',
      quote: 'To move one story to the top I clicked "Move up" 47 times.',
      who: 'Fictional PO, Backlogly',
      regions: [
        F(
          'head',
          'Backlog header',
          row(hd('Product backlog', '120 items'), bt('Add item', 1)),
          'Clear count and main action.',
        ),
        I(
          'rows',
          'Backlog rows',
          list([
            ['Export to CSV', '5 pts', bt('▲ Move up')],
            ['Dark mode for reports', '8 pts', bt('▲ Move up')],
            ['SSO for enterprise', '13 pts', bt('▲ Move up')],
            [s('+ 117 more')],
          ]),
        ),
        F(
          'filter',
          'Filters',
          rowL(chip('All', 1), chip('Bugs'), chip('Stories')),
          'Simple filters with a clear selected state.',
        ),
      ],
      best: 7,
      also: [],
      issue:
        'Reordering is possible only one step at a time. There is no drag-and-drop, "Move to top", or position input for a task POs do every week.',
      whyBest: 'Flexibility and efficiency of use: frequent tasks need accelerators for experienced users.',
      wrongs: { 3: 'Nothing is irreversible here; the pain is how slow it is.' },
      fix: 'Add drag-and-drop, "Move to top/bottom" in a row menu, multi-select, and keyboard shortcuts (Alt+↑).',
      test: 'Time a realistic reprioritisation task before and after; ask POs how often they reorder.',
    },

    {
      role: 'po',
      id: 'po-capacity',
      app: 'Backlogly · sprint planning',
      url: 'backlogly.example/sprints/24/plan',
      title: 'How much fits in the sprint?',
      brief: 'A PO and the team plan sprint 24. Two people are on holiday.',
      quote: 'Capacity lives on another page. We kept switching tabs and still overcommitted.',
      who: 'Fictional PO, Backlogly',
      regions: [
        F(
          'goal',
          'Sprint goal',
          card('Sprint goal', '<span class="u">Let admins invite users in bulk</span>'),
          'A visible sprint goal keeps planning focused.',
        ),
        I('sum', 'Selected work', row(hd('Sprint 24', '14 items selected · 61 pts'), s(' '))),
        F(
          'items',
          'Candidate items',
          list([
            ['Bulk invite via CSV', '8 pts', bt('Add')],
            ['Invite email template', '3 pts', bt('Add')],
          ]),
          'Points and an Add action per item; clear and quick.',
        ),
      ],
      best: 6,
      also: [1],
      alsoWhy: {
        1: 'Visibility of system status is also fair: the plan never signals that 61 points exceeds what the team can do.',
      },
      issue:
        "The team's capacity (holidays, focus factor) is on a different page, so people must remember it while choosing work.",
      whyBest: 'Recognition rather than recall: show the information needed for a decision where the decision is made.',
      wrongs: { 8: 'The page is clean; the problem is that crucial information is missing from it.' },
      fix: 'Show "Capacity 48 pts (2 people away)" next to the selected total, with a bar that turns to a warning when over.',
      test: 'Compare planned versus completed points over a few sprints, and observe one planning session.',
    },

    {
      role: 'po',
      id: 'po-burndown',
      app: 'Backlogly · sprint board',
      url: 'backlogly.example/sprints/23',
      title: "Yesterday's burndown, today's decision",
      brief: 'A PO checks progress before telling stakeholders whether the sprint goal is still realistic.',
      quote: "The chart looked perfect. It hadn't refreshed since Tuesday.",
      who: 'Fictional PO, Backlogly',
      regions: [
        F('title', 'Sprint title', hd('Sprint 23', 'Goal: faster checkout'), 'Sprint and goal at a glance.'),
        I(
          'chart',
          'Burndown chart',
          card(
            'Burndown',
            `<span class="u-photo" style="height:70px;background:linear-gradient(170deg,#fff 48%,#27272a 49%,#27272a 51%,#fff 52%)"></span>`,
          ),
        ),
        F(
          'cols',
          'Board columns',
          rowL(chip('To do 4'), chip('Doing 3'), chip('Done 9', 1)),
          'Counts per column are clear and current.',
        ),
      ],
      best: 1,
      also: [],
      issue:
        'The chart has no "last updated" time and silently shows stale data, so people trust numbers that are days old.',
      whyBest:
        'Visibility of system status: people need to know how current the information is, especially when they act on it.',
      wrongs: { 9: 'No error is shown, and that is the problem: a stale state should be visible.' },
      fix: 'Add "Updated 2 min ago" with a refresh action, and a warning style if data is older than a day.',
      test: 'Ask POs when the data was last updated and compare their answer with reality.',
    },

    {
      role: 'po',
      id: 'po-present',
      app: 'Backlogly · review mode',
      url: 'backlogly.example/sprints/23/present',
      title: 'Stuck in presentation mode',
      brief: 'A PO presents the sprint review on a shared screen and needs to show the backlog afterwards.',
      quote: 'Escape did nothing. In front of twenty stakeholders I had to close the whole browser.',
      who: 'Fictional PO, Backlogly',
      regions: [
        F(
          'slide',
          'Review slide',
          hd('What we shipped', 'Sprint 23 · 9 of 12 items done') + bar(75),
          'Simple, readable content for a big screen.',
        ),
        F(
          'demo',
          'Demo list',
          list([
            ['Saved carts', pill('Done')],
            ['Apple Pay', pill('Done')],
          ]),
          'Clear items with status.',
        ),
        I('ctrl', 'Slide controls', row(s('3 / 8'), bt('Next →', 1))),
      ],
      best: 3,
      also: [4],
      alsoWhy: { 4: 'Consistency and standards is also fair: Escape to exit full screen is a platform convention.' },
      issue:
        'Full-screen mode offers only "Next". There is no exit, Escape doesn\'t work, and there is no way back to the previous slide.',
      whyBest:
        'User control and freedom: people need a clearly marked emergency exit, especially in a high-pressure moment.',
      wrongs: { 1: "People can see where they are (3 / 8); the issue is that they can't leave." },
      fix: 'Support Escape, add a visible "Exit" and "← Back" control, and show a hint "Press Esc to exit" on entry.',
      test: 'Ask people to present three slides and then open the backlog; note how they try to exit.',
    },

    {
      role: 'po',
      id: 'po-roadmap',
      app: 'Backlogly · public roadmap',
      url: 'backlogly.example/roadmap/share',
      title: 'What is FTR-88?',
      brief: 'A PO shares the roadmap with sales and customers.',
      quote: 'Customers asked what EPIC-2231 means. So did our sales team.',
      who: 'Fictional PO, Backlogly',
      regions: [
        F(
          'head',
          'Roadmap header',
          row(hd('Roadmap 2027'), chip('Shared view')),
          'A clear title and a label that this is a shared view.',
        ),
        I(
          'lanes',
          'Roadmap items',
          list([
            ['Now', 'EPIC-2231'],
            ['Next', 'FTR-88, FTR-91'],
            ['Later', 'INIT-7 (Q3?)'],
          ]),
        ),
        F(
          'foot',
          'Footer note',
          s('Plans can change. Last updated 2 Dec.'),
          'An honest note about change and freshness.',
        ),
      ],
      best: 2,
      also: [],
      issue: 'The shared roadmap shows internal ticket keys instead of outcomes customers recognise.',
      whyBest: "Match between system and the real world: use the audience's language, not internal IDs.",
      wrongs: {
        6: "Even if people remembered the codes, they still wouldn't describe the value to a customer.",
        10: 'A glossary would treat the symptom; the labels themselves should be meaningful.',
      },
      fix: 'Show customer-facing titles ("Single sign-on for enterprise") and hide keys from the shared view.',
      test: 'Show the roadmap to three customers and ask them to explain what is coming next.',
    },

    /* ---------- Scrum Master ---------- */
    {
      role: 'sm',
      id: 'sm-reveal',
      app: 'Retrofy · retrospective board',
      url: 'retrofy.example/retro/sprint-23',
      title: 'Anonymous until one click',
      brief: 'A Scrum Master runs an anonymous retrospective so people can speak openly.',
      quote: 'I meant to group the cards. I revealed who wrote every one of them.',
      who: 'Fictional Scrum Master, Retrofy',
      regions: [
        F(
          'cols',
          'Retro columns',
          `<span class="u-row" style="align-items:stretch">${card('Went well', chip('Pairing on bugs') + chip('Clear goal'))}${card('To improve', chip('Late reviews') + chip('Unclear owner'))}</span>`,
          'Two simple, familiar columns.',
        ),
        I('tools', 'Facilitator toolbar', rowL(bt('Group cards'), bt('Reveal authors'), bt('Start vote'))),
        F(
          'timer',
          'Timer',
          row(s('Writing time'), `<b style="font-family:var(--font-head)">04:12</b>`),
          'A visible timer keeps the session on track.',
        ),
      ],
      best: 5,
      also: [3],
      alsoWhy: {
        3: 'User control and freedom is also fair: once authors are shown, there is no way to hide them again.',
      },
      issue:
        'An irreversible action that breaks the promise of anonymity looks like, and sits next to, a harmless one, with no warning or confirmation.',
      whyBest: 'Error prevention: separate dangerous actions and confirm them, especially when trust is at stake.',
      wrongs: { 4: 'The buttons are consistent in style; that sameness is part of the problem.' },
      fix: 'Remove author reveal from anonymous retros, or move it to settings with a clear warning and team consent.',
      test: 'Ask facilitators to group cards in a timed task and watch for slips; ask teams how anonymity affects what they write.',
    },

    {
      role: 'sm',
      id: 'sm-standup',
      app: 'Standup Bot · async stand-up',
      url: 'standupbot.example/team/today',
      title: 'Who has posted today?',
      brief: 'A Scrum Master checks the async stand-up before the 10:00 sync with a distributed team.',
      quote: 'I have to open every thread to see who has written an update.',
      who: 'Fictional Scrum Master, Standup Bot',
      regions: [
        F('date', 'Date header', hd('Thursday stand-up', 'Team Orion · 8 people'), 'Date and team are clear.'),
        I(
          'people',
          'Team list',
          list([
            ['Jo Park', '', bt('Open')],
            ['Sam Ito', '', bt('Open')],
            ['Ana Ruiz', '', bt('Open')],
            [s('+ 5 more')],
          ]),
        ),
        F('remind', 'Reminder setting', row(s('Reminder at 09:30'), bt('Edit')), 'A simple, clear setting.'),
      ],
      best: 1,
      also: [],
      issue:
        "The list doesn't show who has posted, who is blocked or who is away, so the status of the team is hidden behind clicks.",
      whyBest: 'Visibility of system status: show the current state at a glance.',
      wrongs: { 8: 'The list is short; it is missing information, not cluttered with it.' },
      fix: 'Show a status per person (Posted · Blocked · Away · Not yet) with the blocker in one line, and a "3 of 8 posted" summary.',
      test: 'Time how long it takes to answer "Who is blocked?" before and after.',
    },

    {
      role: 'sm',
      id: 'sm-actions',
      app: 'Retrofy · action items',
      url: 'retrofy.example/retro/sprint-23/actions',
      title: 'Copy, paste, repeat',
      brief: 'After each retro, a Scrum Master moves the agreed actions into the team backlog.',
      quote: 'Seven actions, seven times: copy, switch tools, paste, assign.',
      who: 'Fictional Scrum Master, Retrofy',
      regions: [
        F('head', 'Header', hd('Action items', 'Sprint 23 retro · 7 actions'), 'Clear count and context.'),
        I(
          'list',
          'Action list',
          list([
            ['Review PRs within 24 h', 'Jo', bt('Copy text')],
            ['Name an owner per epic', 'Sam', bt('Copy text')],
            ['Pair on flaky tests', 'Ana', bt('Copy text')],
          ]),
        ),
        F('vote', 'Vote results', s('Top theme: late reviews (6 votes)'), 'A useful summary of what the team chose.'),
      ],
      best: 7,
      also: [],
      issue: 'Moving actions into the backlog is manual, one item at a time, for a task done after every single retro.',
      whyBest: 'Flexibility and efficiency of use: automate or batch tasks that experienced users repeat.',
      wrongs: { 6: 'Nothing has to be remembered; the work is just repetitive.' },
      fix: 'Select all and "Send to backlog" with owners kept, and link the items back to the retro.',
      test: 'Count how many retro actions reach the backlog and how long it takes.',
    },

    {
      role: 'sm',
      id: 'sm-health',
      app: 'Teampulse · health check',
      url: 'teampulse.example/survey',
      title: 'Rate your TH-index',
      brief: 'A Scrum Master asks the team to fill in a quarterly team health check.',
      quote: 'Half the team asked me what "Flow integrity" means. I wasn\'t sure either.',
      who: 'Fictional Scrum Master, Teampulse',
      regions: [
        F(
          'intro',
          'Intro',
          hd('Team health check', 'Anonymous · 3 minutes'),
          'Sets expectations: anonymous and short.',
        ),
        I(
          'scale',
          'Questions',
          card(
            '',
            `<span class="u">Flow integrity</span>${rowL(chip('1'), chip('2'), chip('3'), chip('4'), chip('5'))}<span class="u" style="margin-top:6px">Delivery cadence coherence</span>${rowL(chip('1'), chip('2'), chip('3'), chip('4'), chip('5'))}`,
          ),
        ),
        F('submit', 'Submit', bt('Submit answers', 1), 'One clear action.'),
      ],
      best: 10,
      also: [2],
      alsoWhy: {
        2: 'Match with the real world is also fair: the labels are jargon. Plain labels would still need a short explanation of what a 1 and a 5 mean.',
      },
      issue:
        'Abstract dimensions and a 1–5 scale come with no explanation of what they mean or what each end of the scale looks like.',
      whyBest:
        'Help and documentation: when people must judge something, give a short explanation and examples right there.',
      wrongs: { 8: 'The form is short; it is unclear, not cluttered.' },
      fix: 'Rename to plain questions ("Can we finish work without waiting on others?") and describe what 1 and 5 look like.',
      test: 'Ask three people to think aloud while answering, and check how answers vary between people.',
    },

    {
      role: 'sm',
      id: 'sm-lastretro',
      app: 'Retrofy · new retrospective',
      url: 'retrofy.example/retro/new',
      title: 'What did we promise last time?',
      brief: "A Scrum Master opens the next retro and wants to check last sprint's actions first.",
      quote: 'Nobody remembered what we agreed last time, so we agreed the same things again.',
      who: 'Fictional Scrum Master, Retrofy',
      regions: [
        F(
          'format',
          'Retro format',
          rowL(chip('Start · Stop · Continue', 1), chip('4Ls'), chip('Sailboat')),
          'A clear choice of familiar formats.',
        ),
        I('board', 'Empty board', card('', `${hd('Sprint 24 retro')}${s('Start by adding cards.')}`)),
        F('invite', 'Invite', row(s('Share link'), bt('Copy link')), 'Simple way to invite the team.'),
      ],
      best: 6,
      also: [],
      issue:
        "The new retro starts blank. Last sprint's action items and their status are not shown, so the team relies on memory.",
      whyBest:
        'Recognition rather than recall: bring the relevant information into view instead of expecting people to remember it.',
      wrongs: { 1: "The board shows its state correctly; what's missing is context from the previous retro." },
      fix: 'Open with "Last retro\'s actions": each item with owner and status (Done / Not done), before new cards.',
      test: 'Track how many actions are repeated across retros, and ask teams whether they review past actions.',
    },

    /* ---------- Accountant ---------- */
    { role: 'acc', id: 'expenses', ref: true },

    {
      role: 'acc',
      id: 'acc-journal',
      app: 'Ledgerline · journal entry',
      url: 'ledgerline.example/journal/new',
      title: "Balanced? We'll tell you next month",
      brief: 'An accountant posts manual journal entries on day 2 of the close.',
      quote: "It posted an entry that didn't balance. We found it three weeks later in the trial balance.",
      who: 'Fictional accountant, Ledgerline',
      regions: [
        F(
          'meta',
          'Entry details',
          row(fld('Date', '02 Dec 2026'), fld('Reference', 'ACCR-1129')),
          'Standard fields, clearly labelled.',
        ),
        I(
          'lines',
          'Entry lines',
          list([
            ['6100 Rent', 'Dr 2,400.00'],
            ['2100 Accruals', 'Cr 2,040.00'],
          ]),
        ),
        F(
          'post',
          'Post button',
          row(bt('Save draft'), bt('Post entry', 1)),
          'Draft and Post are separate; that is good practice.',
        ),
      ],
      best: 5,
      also: [1],
      alsoWhy: {
        1: 'Visibility of system status is also fair: a running "difference 360.00" would make the problem visible.',
      },
      issue: 'The form lets an unbalanced entry (debits ≠ credits) be posted, with no live total, warning or block.',
      whyBest:
        'Error prevention: check for the condition before committing, and block or warn about entries that cannot be correct.',
      wrongs: {
        9: 'There is no error message at all; the system should prevent the error rather than explain it later.',
      },
      fix: 'Show live debit and credit totals with the difference, and disable "Post entry" until they match.',
      test: 'Count unbalanced or reversed entries in past closes, and run the new form with two accountants.',
    },

    {
      role: 'acc',
      id: 'acc-import',
      app: 'Ledgerline · bank import',
      url: 'ledgerline.example/bank/import',
      title: 'Import failed (0x1F)',
      brief: 'An accountant imports the monthly bank statement to start reconciliation.',
      quote: 'Code 0x1F. I tried three file formats and finally called support.',
      who: 'Fictional accountant, Ledgerline',
      regions: [
        F(
          'bank',
          'Bank account',
          card('Account', '<span class="u">Northbank · EUR ···4471</span>'),
          'Clear account selection with masked number.',
        ),
        F(
          'file',
          'Chosen file',
          `<span class="u-card u-file"><span class="u-ico">CSV</span><span class="grow"><span class="u">statement-nov.csv</span>${s('1,284 rows')}</span></span>`,
          'The file and row count are shown clearly.',
        ),
        I('err', 'Error message', ban('Import failed (0x1F).', 'red')),
      ],
      best: 9,
      also: [2],
      alsoWhy: { 2: 'Match with the real world is also fair: "0x1F" is system language.' },
      issue: "The message doesn't say what is wrong (which row, which column, which format) or how to fix it.",
      whyBest:
        'Help users recognize, diagnose and recover from errors: name the problem in plain words and suggest a solution.',
      wrongs: { 10: 'A help page could explain codes, but the message itself should say what went wrong.' },
      fix: '"Row 212: date 31/11/2026 is not a valid date. Fix the row or skip it." Import the valid rows and list the rest.',
      test: 'Review support tickets about imports and test the new messages with real (anonymised) statement files.',
    },

    {
      role: 'acc',
      id: 'acc-account',
      app: 'Ledgerline · expense coding',
      url: 'ledgerline.example/bills/2291',
      title: 'Which account was travel?',
      brief: 'A junior accountant codes 60 supplier bills a day.',
      quote: 'I keep a sticky note of account numbers on my monitor.',
      who: 'Fictional accountant, Ledgerline',
      regions: [
        F(
          'bill',
          'Bill details',
          card('Supplier bill', `<span class="u">Railway Co. · €184.00</span>${s('Invoice 77-1021 · 28 Nov')}`),
          'All key details visible together.',
        ),
        I('acct', 'Account field', fld('GL account number', 'e.g. 6420', true)),
        F('cc', 'Cost centre', fld('Cost centre', 'Marketing (CC-30) ▾'), 'A dropdown with names; easy to recognise.'),
        F('save', 'Save and next', row(bt('Skip'), bt('Save & next', 1)), 'Efficient flow to the next bill.'),
      ],
      best: 6,
      also: [7],
      alsoWhy: {
        7: 'Flexibility and efficiency is also defensible: suggesting the account used last time for this supplier would speed things up.',
      },
      issue:
        'The account must be typed from memory as a number, with no search by name and no suggestion, while the cost centre right below is a picker.',
      whyBest:
        'Recognition rather than recall: let people search and pick "6420 Travel" instead of remembering the chart of accounts.',
      wrongs: { 4: 'The two fields differ, but the deeper problem is relying on memory.' },
      fix: 'A searchable account picker (type "travel"), plus the last account used for this supplier as a suggestion.',
      test: 'Measure miscoded bills and time per bill; observe a junior accountant for 30 minutes.',
    },

    {
      role: 'acc',
      id: 'acc-close',
      app: 'Ledgerline · month-end close',
      url: 'ledgerline.example/close/2026-11',
      title: 'Who is doing what in the close?',
      brief: 'A finance lead tracks the November close with four accountants.',
      quote: 'I spend the first hour of every day asking who has finished what.',
      who: 'Fictional finance lead, Ledgerline',
      regions: [
        F(
          'head',
          'Close header',
          row(hd('November close', 'Day 3 of 5'), bt('Export', 0)),
          'Period and day of close are clear.',
        ),
        I(
          'tasks',
          'Close checklist',
          list([
            ['Bank reconciliations', '', s('—')],
            ['Accruals', '', s('—')],
            ['Fixed assets', '', s('—')],
            ['Intercompany', '', s('—')],
          ]),
        ),
        F('notes', 'Notes', card('Notes', s('Auditor visit on 15 Dec.')), 'A shared note; simple and useful.'),
      ],
      best: 1,
      also: [],
      issue:
        'The checklist shows tasks but not their status, owner or due day, so nobody can see progress without asking.',
      whyBest: 'Visibility of system status: keep people informed about where things stand.',
      wrongs: { 8: "The list is short and calm; what's missing is status, not simplicity." },
      fix: 'Add owner, status (Not started / In progress / Done / Blocked) and due day per task, and a progress bar for the close.',
      test: 'Track how many status questions are asked in chat during one close, before and after.',
    },

    /* ---------- Business analyst ---------- */
    {
      role: 'ba',
      id: 'ba-priority',
      app: 'Reqflow · requirements',
      url: 'reqflow.example/projects/claims',
      title: 'Must, 1, High or P0?',
      brief: 'A BA prepares a prioritised requirements list for a sign-off workshop.',
      quote: 'Half the team uses MoSCoW, the other half numbers. Sorting is useless.',
      who: 'Fictional BA, Reqflow',
      regions: [
        F(
          'head',
          'Project header',
          row(hd('Claims portal', '42 requirements'), bt('Export', 0)),
          'Clear project name and count.',
        ),
        I(
          'list',
          'Priority column',
          list([
            ['REQ-12 Upload photos', pill('Must')],
            ['REQ-13 Track status', pill('1')],
            ['REQ-14 Live chat', pill('High')],
            ['REQ-15 Save draft', pill('P0')],
          ]),
        ),
        F('search', 'Search', `<span class="u-in">Search requirements</span>`, 'A familiar search box.'),
      ],
      best: 4,
      also: [5],
      alsoWhy: { 5: 'Error prevention is also fair: a fixed dropdown would stop people inventing scales.' },
      issue: "Four different priority scales live in one column, so priorities can't be compared, sorted or agreed.",
      whyBest: 'Consistency and standards: one scale, one meaning, everywhere in the product.',
      wrongs: { 2: 'Each scale is familiar to someone; the problem is mixing them.' },
      fix: 'Use one scale set at project level (for example MoSCoW) with a dropdown, and map old values once.',
      test: 'Ask three stakeholders to sort the list and compare results.',
    },

    {
      role: 'ba',
      id: 'ba-process',
      app: 'Reqflow · process modeller',
      url: 'reqflow.example/maps/claims-intake',
      title: 'Delete one step, lose six',
      brief: 'A BA edits a process map live during a workshop.',
      quote: 'I removed one box and everything connected to it disappeared. No undo.',
      who: 'Fictional BA, Reqflow',
      regions: [
        F(
          'canvas',
          'Process map',
          `<span class="u-card" style="text-align:center">${chip('Receive claim')} → ${chip('Check policy', 1)} → ${chip('Assess')} → ${chip('Pay')}</span>`,
          'A clear, readable flow.',
        ),
        I(
          'menu',
          'Step menu',
          card(
            'Check policy',
            rowL(bt('Rename'), bt('Delete step and connected')) + s('Removes this step and all steps after it.'),
          ),
        ),
        F('zoom', 'Zoom controls', rowL(bt('−'), bt('100%'), bt('+')), 'Standard zoom controls.'),
      ],
      best: 3,
      also: [5],
      alsoWhy: { 5: 'Error prevention is also defensible: a cascading delete is a dangerous default.' },
      issue: 'Deleting a step removes everything connected to it, and there is no undo or history to recover the map.',
      whyBest: 'User control and freedom: people make mistakes, especially live in workshops, and need undo and redo.',
      wrongs: { 1: "The consequence is explained in the menu; the problem is that it can't be reversed." },
      fix: 'Delete only the step and reconnect neighbours, add Undo (Ctrl+Z) with a toast, and keep version history.',
      test: 'Run a mock workshop where people edit a map and note recovery attempts after mistakes.',
    },

    {
      role: 'ba',
      id: 'ba-trace',
      app: 'Reqflow · traceability',
      url: 'reqflow.example/trace/settings',
      title: 'Bidirectional derive?',
      brief: 'A BA sets up traceability between requirements and test cases for an audit.',
      quote: "I switched things on and off until the matrix looked right. I still don't know what they do.",
      who: 'Fictional BA, Reqflow',
      regions: [
        F(
          'scope',
          'Scope',
          card('Scope', '<span class="u">Claims portal · release 2.1</span>'),
          'Scope is clear and specific.',
        ),
        I(
          'opts',
          'Trace options',
          card(
            'Trace options',
            tog([
              ['Bidirectional derive', 0],
              ['Implicit suspect links', 1],
              ['Collapse satisfied chains', 0],
            ]),
          ),
        ),
        F('run', 'Generate', row(bt('Cancel'), bt('Generate matrix', 1)), 'Clear main action.'),
      ],
      best: 10,
      also: [2],
      alsoWhy: { 2: 'Match with the real world is also fair: the labels are tool jargon.' },
      issue: 'Powerful options that change the audit result appear with no explanation, example or link to help.',
      whyBest: 'Help and documentation: when a task genuinely needs explaining, offer short help in context.',
      wrongs: { 8: 'There are only three options; they just need explaining.' },
      fix: 'Add a one-line description and a tiny before/after example to each option, plus a "Learn more" link.',
      test: 'Ask BAs to predict what each option does, then compare with reality.',
    },

    {
      role: 'ba',
      id: 'ba-form',
      app: 'Reqflow · new requirement',
      url: 'reqflow.example/requirements/new',
      title: '34 fields for one requirement',
      brief: 'A BA captures requirements quickly while stakeholders talk.',
      quote: "By the time I'd found the four fields that matter, the conversation had moved on.",
      who: 'Fictional BA, Reqflow',
      regions: [
        F('title', 'Form title', hd('New requirement', 'Claims portal'), 'Clear context.'),
        I(
          'fields',
          'Form fields',
          `${fld('Legacy system ID', '', true)}${fld('Regulatory clause', '', true)}${fld('Title *', '', true)}${fld('Cost centre', '', true)}${s('… 30 more fields')}`,
        ),
        F('save', 'Save', row(bt('Cancel'), bt('Save', 1)), 'Standard actions.'),
      ],
      best: 8,
      also: [7],
      alsoWhy: { 7: 'Flexibility and efficiency is also fair: a quick-capture mode would help experienced BAs.' },
      issue:
        'Rarely used fields come first and the few required ones are scattered, so capturing a requirement is slow and error-prone.',
      whyBest: 'Aesthetic and minimalist design: show what is needed now; move the rest out of the way.',
      wrongs: { 6: 'Nothing needs to be remembered; there is simply too much on the screen.' },
      fix: 'Start with Title, Description, Priority, Source; put the rest under "More details"; offer a quick-add line.',
      test: 'Time requirement capture during a recorded mock interview, and review which fields are ever filled.',
    },

    {
      role: 'ba',
      id: 'ba-stake',
      app: 'Reqflow · stakeholder link',
      url: 'reqflow.example/requirements/REQ-12',
      title: 'Type their exact email',
      brief: 'A BA links each requirement to the stakeholder who asked for it.',
      quote: 'One typo and the link silently goes nowhere.',
      who: 'Fictional BA, Reqflow',
      regions: [
        F('req', 'Requirement', hd('REQ-12 Upload photos', 'Must · Claims portal'), 'Clear ID, title and priority.'),
        I('who', 'Requested by', fld('Requested by (exact email)', 'name@company.example', true)),
        F('src', 'Source', fld('Source', 'Workshop 3 · 18 Nov'), 'Useful context, easy to read.'),
      ],
      best: 6,
      also: [5],
      alsoWhy: { 5: 'Error prevention is also fair: free typing invites typos that break the link.' },
      issue:
        "People must recall and type a stakeholder's exact email instead of choosing from the project's stakeholder list.",
      whyBest: 'Recognition rather than recall: show the stakeholders and let people pick.',
      wrongs: { 9: 'The bigger problem is upstream: the input relies on memory.' },
      fix: 'A picker with the project\'s stakeholder map (name, role, photo) and "recently linked".',
      test: 'Check how many links point to unknown addresses and observe a linking session.',
    },

    /* ---------- Developer ---------- */
    {
      role: 'dev',
      id: 'dev-build',
      app: 'Shipyard · CI build',
      url: 'shipyard.example/builds/8812',
      title: 'Exited with code 1',
      brief: "A developer's pull request build failed just before a release.",
      quote: '4,000 lines of log and the only red text says "exited with code 1".',
      who: 'Fictional developer, Shipyard',
      regions: [
        F(
          'head',
          'Build header',
          row(hd('Build #8812', 'feature/bulk-invite · 6 min'), pill('Failed')),
          'Branch, duration and result are clear.',
        ),
        F(
          'steps',
          'Pipeline steps',
          rowL(chip('Install ✓'), chip('Lint ✓'), chip('Test ✗', 1), chip('Deploy –')),
          'You can see which step failed.',
        ),
        I('log', 'Error output', ban('Process exited with code 1. See full log (4,112 lines).', 'red')),
      ],
      best: 9,
      also: [],
      issue: "The failure summary doesn't say which test failed or why, so developers scroll thousands of log lines.",
      whyBest: 'Help users recognize, diagnose and recover from errors: point to the cause and the next step.',
      wrongs: {
        1: "Status is visible (Test ✗); the diagnosis is what's missing.",
        8: 'The log length is a symptom; the summary itself is unhelpful.',
      },
      fix: 'Show the first failing test, its assertion and file:line at the top, with "Rerun failed tests" and "Open in editor".',
      test: 'Measure time from failure to fix, and ask developers where they look first.',
    },

    {
      role: 'dev',
      id: 'dev-deploy',
      app: 'Shipyard · deployments',
      url: 'shipyard.example/deploys/341',
      title: 'Deploying… for 20 minutes',
      brief: 'A developer ships a hotfix during an incident.',
      quote: "Is it stuck or just slow? I couldn't tell, so I started a second deploy.",
      who: 'Fictional developer, Shipyard',
      regions: [
        F(
          'what',
          'Release info',
          card('Release', `<span class="u">v4.18.2 · hotfix login timeout</span>${s('by Ana Ruiz')}`),
          'Clear version, purpose and author.',
        ),
        I('state', 'Deploy status', row(`<span class="u">⟳ Deploying…</span>`, s(' '))),
        F('env', 'Target', rowL(pill('Production'), s('eu-west')), 'Target environment is clearly labelled.'),
      ],
      best: 1,
      also: [5],
      alsoWhy: { 5: 'Error prevention is also fair: the tool should block a second deploy while one is running.' },
      issue: 'A long, critical operation shows only a spinner: no stage, progress, elapsed time or logs.',
      whyBest:
        'Visibility of system status: show what is happening, how far along it is, and how long it usually takes.',
      wrongs: { 9: 'Nothing has failed yet; the issue is uncertainty while it runs.' },
      fix: 'Show stages (build, migrate, roll out 3/10 pods), elapsed vs usual time, live logs, and a lock on parallel deploys.',
      test: 'Check how often deploys are cancelled or duplicated, and observe an incident drill.',
    },

    {
      role: 'dev',
      id: 'dev-migrate',
      app: 'Shipyard · database console',
      url: 'shipyard.example/db/console',
      title: 'Staging or production?',
      brief: 'A developer runs a migration they tested on staging a minute ago.',
      quote: 'Both environments look identical. I ran it on production by mistake.',
      who: 'Fictional developer, Shipyard',
      regions: [
        I('env', 'Environment switcher', rowL(s('Environment'), bt('prod-eu ▾'))),
        F(
          'sql',
          'Migration',
          card(
            'Migration',
            `<span class="u" style="font-family:ui-monospace,monospace;font-size:.8rem">ALTER TABLE users DROP COLUMN legacy_id;</span>`,
          ),
          'The exact statement is visible before running.',
        ),
        I('run', 'Run button', row(bt('Dry run'), bt('Run migration', 1))),
      ],
      best: 5,
      also: [1],
      alsoWhy: { 1: 'Visibility of system status is also fair: the current environment is easy to miss.' },
      issue:
        'Production looks exactly like staging and a destructive migration runs with one click and no confirmation.',
      whyBest: 'Error prevention: make dangerous contexts look different and add a check before irreversible actions.',
      wrongs: { 3: 'A rollback helps afterwards, but a dropped column may not come back. Prevent it first.' },
      fix: 'Give production a strong colour band and label, require typing the environment name, and require a backup check.',
      test: 'Review incident post-mortems and run a context-switching task in a sandbox.',
    },

    {
      role: 'dev',
      id: 'dev-api',
      app: 'Shipyard · API console',
      url: 'shipyard.example/api/console',
      title: 'Paste the token. Again.',
      brief: 'A developer tests the same five API calls many times a day.',
      quote: 'Every refresh I re-type the headers and paste the token again.',
      who: 'Fictional developer, Shipyard',
      regions: [
        F(
          'method',
          'Request line',
          rowL(bt('GET ▾'), `<span class="u-in" style="color:#27272a;flex:1">/v2/invoices?status=open</span>`),
          'Familiar method and URL layout.',
        ),
        I(
          'headers',
          'Headers',
          card(
            'Headers (cleared on reload)',
            `${fld('Authorization', 'Bearer …', true)}${fld('Accept', 'application/json')}`,
          ),
        ),
        F(
          'send',
          'Send',
          row(s('Response 200 · 84 ms'), bt('Send', 1)),
          'Status code and timing are shown after sending.',
        ),
      ],
      best: 7,
      also: [6],
      alsoWhy: {
        6: 'Recognition rather than recall is also defensible: people must remember and re-enter values the tool could keep.',
      },
      issue:
        "Requests, headers and tokens can't be saved or reused, and there are no shortcuts for a task done dozens of times a day.",
      whyBest: 'Flexibility and efficiency of use: let frequent users save, reuse and speed up repeated work.',
      wrongs: { 3: 'Nothing traps the user; it is just slow.' },
      fix: 'Saved requests and collections, environment variables for tokens, history, and Ctrl+Enter to send.',
      test: 'Count repeated identical requests in usage logs and interview frequent users.',
    },

    {
      role: 'dev',
      id: 'dev-review',
      app: 'Shipyard · code review',
      url: 'shipyard.example/pull/1288',
      title: 'Approve is red',
      brief: 'A tech lead reviews twelve pull requests before the code freeze.',
      quote: 'I clicked the green button to approve. It requested changes.',
      who: 'Fictional tech lead, Shipyard',
      regions: [
        F(
          'pr',
          'Pull request',
          hd('#1288 Add bulk invite endpoint', '+412 −38 · 9 files'),
          'Title and size at a glance.',
        ),
        F('checks', 'Checks', rowL(chip('Tests ✓'), chip('Lint ✓'), chip('Coverage 91%')), 'Clear check results.'),
        I(
          'actions',
          'Review buttons',
          rowL(
            `<span class="u-btn" style="background:#b91c1c;border-color:#b91c1c;color:#fff">Approve</span>`,
            `<span class="u-btn" style="background:#15803d;border-color:#15803d;color:#fff">Request changes</span>`,
          ),
        ),
      ],
      best: 4,
      also: [5],
      alsoWhy: { 5: 'Error prevention is also fair: the colour mismatch causes predictable slips.' },
      issue:
        'Colours are reversed from their common meaning (green = go, red = stop), so the approve button looks like a warning and vice versa.',
      whyBest: 'Consistency and standards: follow platform and industry conventions so habits work in your favour.',
      wrongs: { 2: 'The labels are clear words; the conventions around them are broken.' },
      fix: 'Use the standard colours and order, and confirm the review type in the final submit button text.',
      test: 'Run a quick first-click test with developers and check how often reviews are changed after submission.',
    },

    /* ---------- AI engineer ---------- */
    {
      role: 'ai',
      id: 'ai-train',
      app: 'Modelbench · fine-tuning',
      url: 'modelbench.example/jobs/ft-207',
      title: 'Running for three hours',
      brief: 'An AI engineer fine-tunes a support model on a GPU budget.',
      quote: 'It said "Running" all afternoon. It had stopped learning after 20 minutes.',
      who: 'Fictional AI engineer, Modelbench',
      regions: [
        F(
          'job',
          'Job details',
          card('Job', `<span class="u">ft-207 · support-assistant-v4</span>${s('Base model: open-7b · 3 epochs')}`),
          'Name, base model and plan are clear.',
        ),
        I('status', 'Job status', row(`<span class="u">● Running</span>`, s(' '))),
        F(
          'cost',
          'Budget',
          row(s('GPU budget'), `<b style="font-family:var(--font-head)">€140 of €200</b>`),
          'Spend against budget is visible.',
        ),
      ],
      best: 1,
      also: [],
      issue: 'The job shows only "Running": no epoch, step, loss curve, ETA or early-stopping signal.',
      whyBest: 'Visibility of system status: long, expensive jobs need progress and health information.',
      wrongs: { 8: 'The screen is minimal, but it leaves out information people need.' },
      fix: 'Show epoch/step progress, a live loss and eval curve, ETA, and alerts when loss plateaus.',
      test: 'Compare wasted GPU hours before and after, and ask engineers how they decide to stop a job.',
    },

    {
      role: 'ai',
      id: 'ai-eval',
      app: 'Modelbench · evaluation',
      url: 'modelbench.example/evals/new',
      title: 'Tested on the training set',
      brief: 'An AI engineer runs an evaluation to decide whether to ship a new model.',
      quote: '98% accuracy. Then we noticed we had picked the training split.',
      who: 'Fictional AI engineer, Modelbench',
      regions: [
        F('model', 'Model', fld('Model', 'support-assistant-v4 ▾'), 'A clear model picker.'),
        I(
          'data',
          'Dataset dropdown',
          `<span class="u-lbl">Dataset</span><span class="u-list"><span class="u-li"><span>support-v3</span></span><span class="u-li"><span>support-v3-train</span></span><span class="u-li"><span>support-v3-tst</span></span></span>`,
        ),
        F(
          'run',
          'Run',
          row(s('Est. cost €4.20'), bt('Run evaluation', 1)),
          'Cost estimate before running is a good practice.',
        ),
      ],
      best: 5,
      also: [4],
      alsoWhy: { 4: 'Consistency and standards is also fair: dataset names follow no clear convention.' },
      issue:
        'Near-identical dataset names sit side by side, and nothing warns that the chosen split was used to train this model.',
      whyBest: 'Error prevention: stop a costly, misleading mistake before it happens.',
      wrongs: { 9: 'No error appears; the result just looks great, which is worse.' },
      fix: "Label splits clearly (Train / Validation / Test), and block or warn when a dataset overlaps the model's training data.",
      test: 'Audit past eval runs for leaked splits and test the new picker with two engineers.',
    },

    {
      role: 'ai',
      id: 'ai-prompt',
      app: 'Modelbench · prompt playground',
      url: 'modelbench.example/playground',
      title: 'Was version A better?',
      brief: 'An AI engineer iterates on a system prompt for a customer-facing assistant.',
      quote: "I ran version B and lost version A's answer. I compared them from memory.",
      who: 'Fictional AI engineer, Modelbench',
      regions: [
        F(
          'prompt',
          'Prompt editor',
          card('System prompt · v7', s('You are a friendly support assistant for…')),
          'Versioned prompt with a visible version number.',
        ),
        I(
          'out',
          'Output panel',
          card(
            'Output',
            `<span class="u">Thanks for reaching out! To reset your…</span>${s('Previous output is replaced on each run')}`,
          ),
        ),
        F('params', 'Parameters', rowL(chip('temp 0.3'), chip('max 400 tokens')), 'Key parameters are visible.'),
      ],
      best: 6,
      also: [7],
      alsoWhy: {
        7: 'Flexibility and efficiency is also fair: running both versions side by side would save many cycles.',
      },
      issue: 'Each run replaces the previous output, so comparing prompt versions depends on memory.',
      whyBest: 'Recognition rather than recall: keep earlier results visible so people compare instead of remember.',
      wrongs: { 1: 'The output is shown; the problem is losing what came before.' },
      fix: 'Side-by-side comparison of versions with run history, diff of prompts, and saved test inputs.',
      test: 'Observe a prompt iteration session and count how often people re-run old versions.',
    },

    {
      role: 'ai',
      id: 'ai-guard',
      app: 'Modelbench · safety settings',
      url: 'modelbench.example/policies',
      title: 'Strict, lenient or hybrid?',
      brief: 'An AI engineer configures personal-data handling before a public launch.',
      quote: 'Nobody on the team could explain what "hybrid" does to customer messages.',
      who: 'Fictional AI engineer, Modelbench',
      regions: [
        F(
          'scope',
          'Applies to',
          card('Applies to', '<span class="u">support-assistant · all channels</span>'),
          'Clear scope.',
        ),
        I(
          'mode',
          'Redaction mode',
          card('Personal data redaction', rowL(chip('Strict'), chip('Lenient'), chip('Hybrid', 1))),
        ),
        F('save', 'Save', row(bt('Cancel'), bt('Save policy', 1)), 'Standard actions.'),
      ],
      best: 10,
      also: [2],
      alsoWhy: { 2: 'Match with the real world is also fair: the modes are named by the tool, not by their effect.' },
      issue: 'A high-stakes privacy choice has three modes and no explanation, example or link to documentation.',
      whyBest: 'Help and documentation: consequential settings need short, in-context explanation and examples.',
      wrongs: { 5: 'Clearer help would prevent mistakes, but what is missing here is the help itself.' },
      fix: 'Describe each mode in one line with a before/after example message, and link to the policy documentation.',
      test: "Ask engineers to predict each mode's output for a sample message.",
    },

    {
      role: 'ai',
      id: 'ai-promote',
      app: 'Modelbench · releases',
      url: 'modelbench.example/releases',
      title: 'No way back to v3',
      brief: 'An AI engineer promotes a new model version to production.',
      quote: 'Complaints doubled within an hour and there was no button to go back.',
      who: 'Fictional AI engineer, Modelbench',
      regions: [
        F(
          'cmp',
          'Version comparison',
          list([
            ['v3 (live)', 'Eval 81%'],
            ['v4 (candidate)', 'Eval 84%'],
          ]),
          'Clear comparison of live versus candidate.',
        ),
        F(
          'notes',
          'Release notes',
          card('Notes', s('Better refund answers; shorter replies.')),
          'Short, useful release notes.',
        ),
        I(
          'promote',
          'Promote action',
          card(
            '',
            `${bt('Promote v4 to production', 1)}${s('Replaces v3 everywhere. Previous versions are archived.')}`,
          ),
        ),
      ],
      best: 3,
      also: [5],
      alsoWhy: { 5: 'Error prevention is also defensible: a gradual rollout would limit the damage.' },
      issue: 'Promotion is all-or-nothing and archives the previous version, with no rollback.',
      whyBest: 'User control and freedom: provide an easy way back when a change turns out to be wrong.',
      wrongs: { 1: "The consequence is stated; the problem is that it can't be undone." },
      fix: 'One-click rollback to v3, canary rollout (5% → 50% → 100%), and automatic rollback on alert.',
      test: 'Run a rollback drill and time it.',
    },

    /* ---------- Entrepreneur ---------- */
    { role: 'ent', id: 'invoice', ref: true },

    {
      role: 'ent',
      id: 'ent-publish',
      app: 'Sitecraft · website builder',
      url: 'sitecraft.example/editor',
      title: 'Live before it was ready',
      brief: 'A founder edits their landing page the night before a launch.',
      quote: 'I clicked Publish to see a preview. Half-finished copy went live to 2,000 visitors.',
      who: 'Fictional founder, Sitecraft',
      regions: [
        F(
          'page',
          'Page canvas',
          card('', `${hd('Fresh pasta, delivered')}${s('Order by 10am, eat by 7pm.')}`),
          'A clear headline and subline.',
        ),
        F(
          'blocks',
          'Block menu',
          rowL(chip('+ Text'), chip('+ Image'), chip('+ Button')),
          'Simple, labelled insert options.',
        ),
        I('top', 'Top bar actions', row(s('Saved'), bt('Publish', 1))),
      ],
      best: 3,
      also: [5],
      alsoWhy: { 5: 'Error prevention is also fair: a separate Preview would stop the mistake.' },
      issue: 'There is no preview, and Publish goes live instantly with no unpublish or "restore previous version".',
      whyBest: 'User control and freedom: people need a safe way to try things and an easy way back.',
      wrongs: { 1: '"Saved" is shown; the problem is what Publish does.' },
      fix: 'Add Preview, a confirm step that shows what changed, and one-click "Restore previous version".',
      test: 'Ask founders to preview a change; note how many publish by accident.',
    },

    {
      role: 'ent',
      id: 'ent-metrics',
      app: 'Founderdash · analytics',
      url: 'founderdash.example/home',
      title: 'Followers up, runway down',
      brief: 'A founder checks the dashboard before a call with an investor.',
      quote: 'The big numbers were likes and page views. Our runway was in the footer.',
      who: 'Fictional founder, Founderdash',
      regions: [
        F('hello', 'Greeting', hd('Morning, Kai', 'Pasta Co. · Seed'), 'Simple, personal greeting.'),
        I(
          'tiles',
          'Metric tiles',
          kpi('Followers', '12.4k', '+8%') +
            kpi('Page views', '41k') +
            kpi('Likes', '3.1k') +
            kpi('Newsletter', '2,040'),
        ),
        I('runway', 'Runway line', `<span class="u-tiny">Cash runway: 5 months · burn €38k/mo</span>`),
      ],
      best: 8,
      also: [],
      issue: "Vanity metrics take all the space while the numbers that decide the company's future are tiny text.",
      whyBest:
        'Aesthetic and minimalist design: prioritise the information that matters and cut what competes with it.',
      wrongs: { 1: 'The runway is shown, but drowned out.' },
      fix: 'Lead with runway, burn, revenue and active customers; move social metrics to a marketing tab.',
      test: 'Ask founders which three numbers they check daily and run a five-second test.',
    },

    {
      role: 'ent',
      id: 'ent-dns',
      app: 'Sitecraft · custom domain',
      url: 'sitecraft.example/settings/domain',
      title: 'DNS verification failed',
      brief: 'A founder connects their new domain to the website.',
      quote: "It failed. It didn't say which record or what value. I gave up for a week.",
      who: 'Fictional founder, Sitecraft',
      regions: [
        F('domain', 'Domain field', fld('Your domain', 'freshpasta.example'), 'The domain is shown clearly.'),
        I('error', 'Verification message', ban('DNS verification failed.', 'red')),
        F('retry', 'Buttons', row(bt('Remove domain'), bt('Verify again', 1)), 'Clear options to retry or remove.'),
      ],
      best: 9,
      also: [10],
      alsoWhy: { 10: 'Help and documentation is also fair: a step-by-step guide per registrar would help.' },
      issue:
        "The error doesn't say which DNS record is missing or wrong, what value is expected, or that changes can take hours.",
      whyBest: "Help users recognize, diagnose and recover from errors: say what's wrong and exactly how to fix it.",
      wrongs: { 1: "The status is shown; it just isn't actionable." },
      fix: '"CNAME for www not found. Add: www → sites.sitecraft.example. Changes can take up to 24 hours." with a copy button.',
      test: 'Look at support tickets and drop-off on this step; test the new message with three founders.',
    },

    {
      role: 'ent',
      id: 'ent-send',
      app: 'Mailroom · newsletter',
      url: 'mailroom.example/campaigns/12',
      title: 'Did it send?',
      brief: 'A founder sends their first newsletter to 2,040 subscribers.',
      quote: 'The page just went back to the editor. I sent it again to be safe.',
      who: 'Fictional founder, Mailroom',
      regions: [
        F('subject', 'Subject line', fld('Subject', "We're live in Berlin 🍝"), 'A clear, editable subject.'),
        F('aud', 'Audience', fld('To', 'All subscribers (2,040)'), 'Audience and count are clear.'),
        I(
          'after',
          'After sending',
          card('', `${hd('Campaign 12')}${s('Draft · last edited just now')}${row(bt('Edit'), bt('Send', 1))}`),
        ),
      ],
      best: 1,
      also: [5],
      alsoWhy: { 5: "Error prevention is also fair: a sent campaign shouldn't be sendable again without a warning." },
      issue:
        'After Send, the campaign still looks like a draft. There is no "Sending to 2,040…" or "Sent at 10:02" state.',
      whyBest: 'Visibility of system status: confirm that an important action happened and show its result.',
      wrongs: { 9: "Nothing failed; the system just didn't say it succeeded." },
      fix: 'Show a sending progress state, then "Sent to 2,040 at 10:02" with opens and clicks, and lock the Send button.',
      test: 'Check how often duplicate sends happen and ask new users what they think happened after clicking Send.',
    },

    /* ---------- CEO ---------- */
    {
      role: 'ceo',
      id: 'ceo-dash',
      app: 'Boardview · company dashboard',
      url: 'boardview.example/company',
      title: '24 tiles, one fire',
      brief: 'A CEO has two minutes between meetings to check the business.',
      quote: 'Churn doubled. It was tile 19 of 24, the same size as office coffee spend.',
      who: 'Fictional CEO, Boardview',
      regions: [
        F('title', 'Header', row(hd('Company health', 'November'), bt('Share')), 'Clear title and period.'),
        I(
          'tiles',
          'Tile grid',
          kpi('Revenue', '€1.2M') +
            kpi('Coffee spend', '€2.4k') +
            kpi('Slack msgs', '81k') +
            kpi('Churn', '4.1%') +
            kpi('NPS', '41') +
            kpi('Meetings', '1,920'),
        ),
        F(
          'period',
          'Period selector',
          rowL(chip('Month', 1), chip('Quarter'), chip('Year')),
          'Simple, clear period options.',
        ),
      ],
      best: 8,
      also: [1],
      alsoWhy: {
        1: 'Visibility of system status is also fair: a doubled churn rate should be flagged, not just listed.',
      },
      issue: 'Every metric gets the same weight, so a critical change is lost among trivia.',
      whyBest: 'Aesthetic and minimalist design: show fewer, more important things, and give them hierarchy.',
      wrongs: { 4: 'The tiles are consistent; the selection and hierarchy are the problem.' },
      fix: 'Five key metrics with trend and target, an "Exceptions" strip that flags big changes, and detail on demand.',
      test: 'Ask CEOs and their chiefs of staff to name the top three numbers, then run a five-second test.',
    },

    {
      role: 'ceo',
      id: 'ceo-okr',
      app: 'Boardview · board report',
      url: 'boardview.example/board/q4',
      title: 'KR4 at 0.6',
      brief: 'A CEO prepares the quarterly board report from the OKR tool.',
      quote: 'Board members asked what "O3 KR4 0.6" means. So did I, honestly.',
      who: 'Fictional CEO, Boardview',
      regions: [
        F('head', 'Report header', hd('Q4 board report', 'Draft · for 14 Jan'), 'Clear purpose and date.'),
        I(
          'okr',
          'Objectives section',
          list([
            ['O1 KR2', '0.8'],
            ['O3 KR4', '0.6'],
            ['O5 KR1', '0.3 ⚑'],
          ]),
        ),
        F('export', 'Export', row(bt('Preview'), bt('Export PDF', 1)), 'Preview before export is good practice.'),
      ],
      best: 2,
      also: [6],
      alsoWhy: { 6: 'Recognition rather than recall is also fair: readers must remember what each code stands for.' },
      issue: "The report uses internal codes and a 0–1 scoring scale that board members don't know.",
      whyBest:
        "Match between system and the real world: speak the audience's language, with words and units they understand.",
      wrongs: { 10: 'A legend would help, but the report should be readable without one.' },
      fix: 'Write each key result in words ("Grow paid customers to 400: 320, 80%") with a simple on track / at risk label.',
      test: 'Give the draft to two board members and ask them to summarise it.',
    },

    {
      role: 'ceo',
      id: 'ceo-fresh',
      app: 'Boardview · sales pipeline',
      url: 'boardview.example/pipeline',
      title: 'Three-week-old numbers',
      brief: 'A CEO quotes the pipeline figure to investors.',
      quote: 'The number I quoted was three weeks old. The sync had broken.',
      who: 'Fictional CEO, Boardview',
      regions: [
        F('head', 'Header', hd('Sales pipeline', 'All regions'), 'Clear title and scope.'),
        I(
          'total',
          'Pipeline total',
          card('Weighted pipeline', `<b style="font-family:var(--font-head);font-size:1.4rem">€4.8M</b>`),
        ),
        F(
          'stages',
          'Stages',
          list([
            ['Qualified', '€2.1M'],
            ['Proposal', '€1.6M'],
            ['Negotiation', '€1.1M'],
          ]),
          'Stages add up and are easy to read.',
        ),
      ],
      best: 1,
      also: [9],
      alsoWhy: { 9: 'Help users recognize errors is also fair: the broken sync should show as an error.' },
      issue: 'Figures have no "as of" time and a failed data sync is invisible, so stale numbers look current.',
      whyBest: 'Visibility of system status: show data freshness and sync health wherever people make decisions.',
      wrongs: { 8: 'The page is clean; it is missing one vital piece of status.' },
      fix: 'Show "As of today 09:00 · synced" and a clear warning banner when a sync fails.',
      test: 'Ask leaders how current they believe the numbers are, and audit past sync failures.',
    },

    {
      role: 'ceo',
      id: 'ceo-colors',
      app: 'Boardview · finance view',
      url: 'boardview.example/finance',
      title: 'Red means good?',
      brief: 'A CEO scans cost and revenue trends before a budget meeting.',
      quote: 'Costs going down were shown in red. I thought we were in trouble.',
      who: 'Fictional CEO, Boardview',
      regions: [
        F('period', 'Period', rowL(chip('Q3'), chip('Q4', 1)), 'Clear period choice.'),
        I(
          'trends',
          'Trend tiles',
          `${kpi('Revenue', '€3.4M', '<span style="color:#15803d">▲ 6%</span>')}${kpi('Costs', '€2.1M', '<span style="color:#b91c1c">▼ 4%</span>')}${kpi('Churn', '3.2%', '<span style="color:#15803d">▲ 0.4pt</span>')}`,
        ),
        F('note', 'Footnote', s('All figures in EUR, unaudited.'), 'A clear, honest footnote.'),
      ],
      best: 4,
      also: [2],
      alsoWhy: { 2: 'Match with the real world is also fair: people read red as "bad".' },
      issue:
        'Colours follow direction (up = green, down = red) instead of meaning, so falling costs look bad and rising churn looks good.',
      whyBest: 'Consistency and standards: the same colour must mean the same thing (good or bad) across the product.',
      wrongs: { 8: 'The tiles are minimal; the encoding is the problem.' },
      fix: 'Colour by outcome (good / bad versus target), always add words ("better than plan"), and never rely on colour alone.',
      test: 'Ask five people whether each tile is good or bad news and measure errors.',
    },

    {
      role: 'ceo',
      id: 'ceo-approve',
      app: 'Boardview · approvals',
      url: 'boardview.example/approvals',
      title: 'Approve BR-3391?',
      brief: 'A CEO approves budget requests on their phone between meetings.',
      quote: 'It shows an ID and an amount. I have to dig through email to remember what it was for.',
      who: 'Fictional CEO, Boardview',
      regions: [
        F('count', 'Header', row(hd('Approvals'), chip('4 waiting', 1)), 'Clear count.'),
        I(
          'req',
          'Request card',
          card(
            '',
            `${row(`<b style="font-family:var(--font-head)">BR-3391</b>`, `<b style="font-family:var(--font-head)">€48,000</b>`)}${s('Submitted 2 Dec')}`,
          ),
        ),
        F('act', 'Actions', row(bt('Decline'), bt('Approve', 1)), 'Two clear, conventional actions.'),
      ],
      best: 6,
      also: [],
      issue:
        'The card shows only a code and an amount; purpose, requester, budget line and reasoning must be remembered or looked up.',
      whyBest: 'Recognition rather than recall: show the information needed to decide on the decision screen.',
      wrongs: {
        2: 'The code is unfamiliar, but the deeper issue is missing context.',
        8: 'Minimal is good, but not when it removes what you need.',
      },
      fix: 'Show title, requester, purpose, budget remaining and a one-line justification, with "More details".',
      test: 'Time decisions and track how often approvers open email or ask questions before approving.',
    },

    /* ---------- HR manager ---------- */
    {
      role: 'hr',
      id: 'hr-offer',
      app: 'Peoplehub · offers',
      url: 'peoplehub.example/offers/new',
      title: 'A salary of 650,000',
      brief: 'An HR manager prepares an offer letter late on a Friday.',
      quote: 'One extra zero. The candidate received an offer ten times the budget.',
      who: 'Fictional HR manager, Peoplehub',
      regions: [
        F(
          'cand',
          'Candidate',
          card('Candidate', `<span class="u">Riley Chen · Product Designer</span>${s('Berlin · full time')}`),
          'Clear candidate and role.',
        ),
        I('salary', 'Salary field', fld('Annual salary (EUR)', '650000')),
        F('start', 'Start date', fld('Start date', '1 Mar 2027'), 'A clear, readable date.'),
        I('send', 'Send button', bt('Send offer', 1)),
      ],
      best: 5,
      also: [1],
      alsoWhy: { 1: "Visibility of system status is also fair: the salary band isn't shown next to the number." },
      issue:
        "The salary field accepts any number, with no thousands separator, no check against the role's band, and no review before sending.",
      whyBest: 'Error prevention: constrain inputs, check them against known ranges, and confirm high-stakes actions.',
      wrongs: { 9: 'No error appeared, and that is the problem.' },
      fix: 'Format as "€65,000", show the band (€58k–72k), warn outside it, and show a preview of the letter before sending.',
      test: 'Audit corrected or withdrawn offers and test the form with typos on purpose.',
    },

    {
      role: 'hr',
      id: 'hr-leave',
      app: 'Peoplehub · leave requests',
      url: 'peoplehub.example/leave',
      title: 'Who else is off that week?',
      brief: 'An HR manager approves holiday requests for a team of twelve.',
      quote: 'I approved three people for the same week. Nobody was left to run payroll.',
      who: 'Fictional HR manager, Peoplehub',
      regions: [
        F('head', 'Header', row(hd('Leave requests'), chip('5 pending', 1)), 'Clear count.'),
        I(
          'req',
          'Request',
          card(
            '',
            `${row(`<span class="u">Sam Ito · 22–26 Feb</span>`, s('5 days'))}${row(bt('Decline'), bt('Approve', 1))}`,
          ),
        ),
        F('policy', 'Policy link', s('Holiday policy (PDF)'), 'Useful reference, easy to find.'),
      ],
      best: 6,
      also: [5],
      alsoWhy: { 5: 'Error prevention is also fair: the tool could warn about overlaps or minimum cover.' },
      issue:
        'Requests are approved one by one with no view of who else is away, so managers must remember the team calendar.',
      whyBest: 'Recognition rather than recall: show the team calendar and overlaps where the approval happens.',
      wrongs: { 7: 'Bulk approval would be faster, but also riskier without context.' },
      fix: 'Show a mini team calendar for those dates with overlaps highlighted and a minimum-cover warning.',
      test: 'Count overlap conflicts per quarter and observe approvals with the new view.',
    },

    {
      role: 'hr',
      id: 'hr-reject',
      app: 'Peoplehub · hiring pipeline',
      url: 'peoplehub.example/jobs/42',
      title: 'Rejected by a misclick',
      brief: 'An HR manager drags candidates between stages after interviews.',
      quote: 'I dropped our top candidate into Rejected by mistake. The email went out instantly.',
      who: 'Fictional HR manager, Peoplehub',
      regions: [
        F('job', 'Job header', hd('Product Designer', '38 candidates · 2 interviewers'), 'Clear role and numbers.'),
        I(
          'board',
          'Pipeline board',
          rowL(
            card('Interview', chip('Riley C.') + chip('Jo P.')),
            card('Offer', s('–')),
            card('Rejected (emails instantly)', chip('Ana R.')),
          ),
        ),
        F('filters', 'Filters', rowL(chip('All', 1), chip('Referrals')), 'Simple filters.'),
      ],
      best: 3,
      also: [5],
      alsoWhy: { 5: 'Error prevention is also fair: rejection deserves a confirmation step.' },
      issue: 'Moving a card to Rejected sends an irreversible email immediately, with no undo or delay.',
      whyBest: 'User control and freedom: offer undo, especially for actions with consequences for other people.',
      wrongs: { 1: "The column label even warns about the email; the problem is that it can't be undone." },
      fix: 'Queue rejection emails for 10 minutes with an Undo toast, and let people review the email before it goes.',
      test: 'Count rejections that were later reversed and ask recruiters about misclicks.',
    },

    {
      role: 'hr',
      id: 'hr-onboard',
      app: 'Peoplehub · new hire form',
      url: 'peoplehub.example/hires/new',
      title: 'Something went wrong',
      brief: "An HR manager enters a new hire's details: 20 fields, including bank and tax data.",
      quote: '"Something went wrong." All 20 fields were empty again.',
      who: 'Fictional HR manager, Peoplehub',
      regions: [
        I('msg', 'Error message', ban('Something went wrong. Please try again.', 'red')),
        I(
          'form',
          'Form fields',
          `${fld('Full name', '', true)}${fld('Tax ID', '', true)}${fld('IBAN', '', true)}${s('+ 17 more fields, all cleared')}`,
        ),
        F('save', 'Save button', bt('Save new hire', 1), 'A clear main action.'),
      ],
      best: 9,
      also: [5],
      alsoWhy: { 5: 'Error prevention is also fair: checking each field as you go would avoid the failed submit.' },
      issue: 'A vague error gives no cause or field, and everything typed is lost.',
      whyBest:
        'Help users recognize, diagnose and recover from errors: precise message, at the field, with the input kept.',
      wrongs: { 1: "There is feedback, but it isn't useful." },
      fix: 'Keep all input, highlight the field ("IBAN must have 22 characters for Germany"), and auto-save drafts.',
      test: 'Review form error logs and test the new form with sample (fictional) data.',
    },

    {
      role: 'hr',
      id: 'hr-schedule',
      app: 'Peoplehub · interviews',
      url: 'peoplehub.example/interviews/plan',
      title: 'Five interviewers, 23 emails',
      brief: 'An HR manager schedules a final-round panel with five interviewers.',
      quote: 'I email everyone, collect times, and build the calendar myself. Every single time.',
      who: 'Fictional HR manager, Peoplehub',
      regions: [
        F('cand', 'Candidate', card('Candidate', '<span class="u">Riley Chen · final round</span>'), 'Clear context.'),
        I(
          'panel',
          'Panel list',
          list([
            ['Jo Park', '', bt('Email')],
            ['Sam Ito', '', bt('Email')],
            ['Ana Ruiz', '', bt('Email')],
            ['Lee Moss', '', bt('Email')],
            ['Kai Brandt', '', bt('Email')],
          ]),
        ),
        F('len', 'Interview length', fld('Length', '45 min ▾'), 'A simple, clear setting.'),
      ],
      best: 7,
      also: [],
      issue:
        'Scheduling a panel is a manual, repetitive task: no shared availability, suggested slots or one-click invites.',
      whyBest: 'Flexibility and efficiency of use: automate or accelerate tasks experienced users do over and over.',
      wrongs: { 6: 'Nothing has to be remembered; the work is just slow and manual.' },
      fix: 'Show combined availability, suggest three slots, and send calendar invites to the panel and candidate in one step.',
      test: 'Time scheduling per panel and count emails per hire before and after.',
    },
  ];

  window.UXD_ROLES = { ROLES, CASES: C };
})();
