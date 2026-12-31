/* The ten heuristics and the everyday case file. All products and people are fictional. */
/* Ten heuristics: names from Nielsen (1994, NN/g); descriptions in our own words. */
const H = [
  null,
  { n: 'Visibility of system status', d: 'Keep people informed about what is happening, in good time.' },
  { n: 'Match between system and the real world', d: 'Use words, units and concepts people already know.' },
  { n: 'User control and freedom', d: 'Give a clear way out: back, cancel, skip, undo.' },
  { n: 'Consistency and standards', d: 'Same thing, same name and look; follow familiar conventions.' },
  { n: 'Error prevention', d: 'Design so mistakes are hard to make in the first place.' },
  { n: 'Recognition rather than recall', d: "Show options and information; don't make people remember them." },
  { n: 'Flexibility and efficiency of use', d: 'Offer shortcuts and bulk actions for frequent tasks.' },
  { n: 'Aesthetic and minimalist design', d: 'Remove what competes with the information that matters.' },
  {
    n: 'Help users recognize, diagnose and recover from errors',
    d: 'Say what went wrong, in plain words, and how to fix it.',
  },
  { n: 'Help and documentation', d: 'Offer help in context when a task needs explaining.' },
];

const svg = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const STAR = svg('<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>');
const TRASH = svg('<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>');
const FLAG = svg('<path d="M4 22V4M4 4h12l-2 4 2 4H4"/>');
const REPLY = svg('<path d="m9 14-5-5 5-5"/><path d="M4 9h11a5 5 0 0 1 5 5v6"/>');

/* Each case: one best heuristic, optional "also defensible" ones, regions to inspect (issue: true = a problem). */
const CASES = [
  {
    id: 'upload',
    app: 'Cloudnest · file sharing',
    url: 'cloudnest.example/upload',
    title: 'The upload that never ends',
    brief: 'A project lead needs to share a large slide deck with their team before a meeting.',
    quote: 'I sat there for five minutes. I had no idea if it was still going, so I uploaded it again.',
    who: 'Fictional user, Cloudnest',
    regions: [
      {
        id: 'crumb',
        label: 'Breadcrumb and title',
        html: '<span class="u-s">My files / Team space</span><span class="u-h">Upload files</span>',
        why: 'The breadcrumb tells people where the file will land. That is good status information.',
      },
      {
        id: 'drop',
        label: 'Drop zone',
        html: '<span class="u-drop"><span class="u-ico" aria-hidden="true">↑</span><span>Drag files here or <u>browse</u></span><span class="u-s">Up to 2 GB per file</span></span>',
        why: 'Clear instructions and a visible size limit. This part does its job.',
      },
      {
        id: 'file',
        label: 'File row',
        issue: true,
        html: '<span class="u-card u-file"><span class="u-ico" aria-hidden="true">PPT</span><span class="grow"><span class="u" style="color:#a1a1aa">q3-review-deck.pptx</span><span class="u-s">48 MB</span></span><span class="u-s">&nbsp;</span></span>',
      },
      {
        id: 'share',
        label: 'Footer buttons',
        html: '<span class="u-row"><span class="u-btn ghost">Cancel</span><span class="u-btn pri">Done</span></span>',
        why: 'Cancel and Done are clear, conventional labels.',
      },
    ],
    best: 1,
    also: [],
    issue:
      'The file row is greyed out with no progress bar, percentage or "uploaded" state. People cannot tell whether the upload is running, finished or stuck, so they wait, leave or upload again.',
    whyBest:
      'The system is busy but tells the user nothing. Visibility of system status asks for timely feedback, especially for slow actions.',
    wrongs: {
      9: 'No error has happened yet; the problem is missing feedback while things are working.',
      5: 'Duplicate uploads are a symptom. The cause is that the status is invisible.',
    },
    fix: 'Show a progress bar with percentage and time left, then a clear "Uploaded" tick. Keep Done disabled, with a reason, until the upload completes.',
    test: 'Ask five people to upload a large file on a throttled connection and note who waits, retries or gives up.',
  },

  {
    id: 'delete',
    app: 'Teamly · workspace settings',
    url: 'teamly.example/settings/workspace',
    title: 'One click from disaster',
    brief: 'An admin renames a workspace every quarter. Last week a colleague deleted one by accident.',
    quote: 'I meant to click Duplicate. Everything was gone, 214 projects.',
    who: 'Fictional admin, Teamly',
    regions: [
      {
        id: 'head',
        label: 'Workspace header',
        html: '<span class="u-row"><span><span class="u-h">Northwind Studio</span><span class="u-s">Business plan · 214 projects</span></span><span class="u-ico" aria-hidden="true">NS</span></span>',
        why: 'Name, plan and project count are clear and useful.',
      },
      {
        id: 'members',
        label: 'Members list',
        html: '<span class="u-card"><span class="u-lbl">Members</span><span class="u-row"><span>12 people · 3 admins</span><span class="u-btn">Manage</span></span></span>',
        why: 'A standard summary with one clear action. Nothing risky here.',
      },
      {
        id: 'actions',
        label: 'Workspace actions',
        issue: true,
        html: '<span class="u-card"><span class="u-lbl">Workspace actions</span><span class="u-row" style="justify-content:flex-start"><span class="u-btn">Rename</span><span class="u-btn">Duplicate</span><span class="u-btn">Delete workspace</span></span><span class="u-s" style="margin-top:8px">Deleting removes all projects immediately.</span></span>',
      },
    ],
    best: 5,
    also: [3],
    issue:
      'A permanent, high-impact action looks exactly like two harmless ones and sits right next to them. There is no confirmation, no typed check and no grace period.',
    whyBest:
      'Error prevention: the design makes a costly slip easy. Separating, styling and confirming destructive actions stops the mistake before it happens.',
    alsoWhy: {
      3: 'User control and freedom is also defensible: there is no undo or recovery period after the mistake. Prevention comes first, though, because the damage is instant.',
    },
    wrongs: {
      4: 'The buttons are consistent with each other; that consistency is actually part of the problem.',
      9: 'There is no error message to improve. The issue is that the error is so easy to make.',
    },
    fix: 'Move Delete into a separate "Danger zone", style it as destructive, ask people to type the workspace name, and keep a 30-day restore option.',
    test: 'Check support tickets and logs for accidental deletions, and run a quick first-click test on the settings page.',
  },

  {
    id: 'recipe',
    app: 'Hearth · recipe app',
    url: 'hearth.example/recipes/lemon-cake',
    title: 'Preheat to what?',
    brief: 'A home cook follows a cake recipe on their phone, with flour on their hands.',
    quote: 'I had to google how to convert it. My oven only shows degrees.',
    who: 'Fictional home cook, Hearth',
    regions: [
      {
        id: 'photo',
        label: 'Recipe photo and title',
        html: '<span class="u-photo" aria-hidden="true"></span><span class="u-h" style="margin-top:8px">Lemon olive oil cake</span><span class="u-s">Serves 8 · 55 min</span>',
        why: 'A photo, name and time are exactly what a cook scans for.',
      },
      {
        id: 'step',
        label: 'Step 2 text',
        issue: true,
        html: '<span class="u-step"><b>Step 2 of 6</b><span class="u" style="margin-top:4px">Preheat the oven to 453.15 K. Combine 0.25 kg sugar with 3 units of lemon zest.</span></span>',
      },
      {
        id: 'timer',
        label: 'Step controls',
        html: '<span class="u-row"><span class="u-btn">← Step 1</span><span class="u-btn">Start 40 min timer</span><span class="u-btn pri">Step 3 →</span></span>',
        why: 'Large, clearly labelled controls that suit a messy kitchen.',
      },
    ],
    best: 2,
    also: [],
    issue:
      'The recipe uses Kelvin, kilograms with decimals and vague "units". Home cooks think in °C or °F, grams or cups, and "zest of 1 lemon".',
    whyBest:
      "Match between system and the real world: speak the user's language, using units and concepts from their everyday world, not the system's internal format.",
    wrongs: {
      10: 'A conversion guide would help, but it treats the symptom. The recipe should use familiar units in the first place.',
      4: 'The units are not inconsistent within the app; they are simply unfamiliar.',
    },
    fix: 'Show 180 °C (or 350 °F, by region), 250 g sugar and "zest of 1 lemon", with a unit switch in settings.',
    test: 'Watch three cooks follow the recipe and note where they pause, convert or ask a question.',
  },

  {
    id: 'expenses',
    app: 'Expensa · approvals',
    url: 'expensa.example/approvals',
    title: '38 receipts, one at a time',
    brief: 'A team manager approves expense receipts every Friday. Most are small, routine claims.',
    quote: 'It takes me 40 minutes. Open, approve, back, open, approve, back…',
    who: 'Fictional manager, Expensa',
    regions: [
      {
        id: 'count',
        label: 'Header and count',
        html: '<span class="u-row"><span class="u-h">Waiting for you</span><span class="u-chip on" style="margin:0">38 receipts</span></span>',
        why: 'The count sets expectations. That is helpful status information.',
      },
      {
        id: 'filter',
        label: 'Filters',
        html: '<span class="u-row" style="justify-content:flex-start"><span class="u-in" style="color:#27272a">This month ▾</span><span class="u-in" style="color:#27272a">All teams ▾</span></span>',
        why: 'Standard filters, clearly labelled. Fine as they are.',
      },
      {
        id: 'list',
        label: 'Receipt list',
        issue: true,
        html: '<span class="u-list"><span class="u-li"><span>Taxi · Jo Park</span><span>€18.40</span><span class="u-btn">Review →</span></span><span class="u-li"><span>Lunch · Sam Ito</span><span>€12.90</span><span class="u-btn">Review →</span></span><span class="u-li"><span>Train · Ana Ruiz</span><span>€46.00</span><span class="u-btn">Review →</span></span><span class="u-li"><span class="u-s">+ 35 more</span><span></span><span></span></span></span>',
      },
    ],
    best: 7,
    also: [],
    issue:
      'Every receipt needs its own page, even routine low-value claims. There is no multi-select, bulk approve, keyboard shortcut or rule such as "auto-approve under €25".',
    whyBest:
      'Flexibility and efficiency of use: frequent users need accelerators for repetitive work, while the one-by-one path can stay for newcomers and unusual claims.',
    wrongs: {
      8: 'The screen is actually clean. The pain comes from the number of steps, not visual clutter.',
      1: 'The count and list are visible; status is fine.',
    },
    fix: 'Add checkboxes with "Approve selected", inline approve on each row, keyboard shortcuts, and an optional rule for small claims.',
    test: 'Time a manager approving a realistic batch before and after, and ask how often they review routine claims in detail.',
  },

  {
    id: 'signup',
    app: 'Mintly · budgeting app',
    url: 'mintly.example/signup',
    title: 'Invalid input. Now what?',
    brief: 'A new user tries to create an account on their lunch break.',
    quote: 'It just said invalid. It wiped my password, so I tried three more times and gave up.',
    who: 'Fictional sign-up, Mintly',
    regions: [
      {
        id: 'banner',
        label: 'Error banner',
        issue: true,
        html: '<span class="u-ban red">Error 422: invalid input.</span>',
      },
      {
        id: 'email',
        label: 'Email field',
        html: '<span class="u-lbl">Email</span><span class="u-in" style="color:#27272a">riley@example.com</span>',
        why: 'The email was kept after the error, so it does not need retyping. Good.',
      },
      {
        id: 'pw',
        label: 'Password field',
        issue: true,
        html: '<span class="u-lbl">Password</span><span class="u-in err">&nbsp;</span>',
      },
      {
        id: 'cta',
        label: 'Sign-up button',
        html: '<span class="u-btn pri wide">Create account</span><span class="u-s" style="text-align:center;margin-top:6px">Already have an account? Log in</span>',
        why: 'A clear main action with an alternative for returning users.',
      },
    ],
    best: 9,
    also: [2, 5],
    issue:
      "The message is a code and doesn't say which field is wrong or why. The password field is emptied, so people guess, retype and fail again.",
    whyBest:
      'Help users recognize, diagnose and recover from errors: messages should be in plain words, point to the problem and suggest a fix.',
    alsoWhy: {
      2: 'Match with the real world is also fair: "Error 422" is system jargon.',
      5: 'Error prevention is also fair: showing the password rules before submitting would avoid the error.',
    },
    wrongs: { 1: 'The system did give feedback, just not useful feedback. That makes it an error-message problem.' },
    fix: 'Show "Password needs at least 12 characters" next to the field, check it as people type (with a show/hide toggle), and list the rules up front.',
    test: 'Review sign-up analytics for repeat submissions and drop-off after an error, then test the new message with five people.',
  },

  {
    id: 'onboarding',
    app: 'Snapwise · photo app',
    url: 'snapwise.example/welcome',
    title: 'Trapped in the welcome tour',
    brief: 'A returning user reinstalls the app and just wants to edit one photo.',
    quote: "Seven screens about my interests. I couldn't go back or skip, so I closed the app.",
    who: 'Fictional user, Snapwise',
    regions: [
      {
        id: 'progress',
        label: 'Progress',
        html: '<span class="u-s">Step 3 of 7</span><span class="u-steps" aria-hidden="true"><span class="on">&nbsp;</span><span class="on">&nbsp;</span><span class="on">&nbsp;</span><span>&nbsp;</span><span>&nbsp;</span><span>&nbsp;</span><span>&nbsp;</span></span>',
        why: 'Showing "3 of 7" is good status feedback; at least people know how long it is.',
      },
      {
        id: 'chips',
        label: 'Interest choices',
        html: '<span class="u-h">What do you love to shoot?</span><span class="u" style="margin-top:10px"><span class="u-chip on">Travel</span><span class="u-chip">Food</span><span class="u-chip on">Pets</span><span class="u-chip">Portraits</span><span class="u-chip">City</span></span>',
        why: 'Clear, tappable choices with a visible selected state.',
      },
      {
        id: 'footer',
        label: 'Bottom of the screen',
        issue: true,
        html: '<span class="u-btn pri wide">Continue</span>',
      },
    ],
    best: 3,
    also: [7],
    issue:
      'The only way forward is Continue. There is no Back, Skip or close, so people who chose wrongly or just want to start are stuck.',
    whyBest:
      "User control and freedom: people need a clearly marked exit when they end up somewhere they don't want to be.",
    alsoWhy: {
      7: 'Flexibility and efficiency is also defensible: experienced, returning users should be able to skip the tour.',
    },
    wrongs: {
      1: 'Progress is actually visible ("Step 3 of 7").',
      8: 'Each screen is simple; the problem is being unable to leave it.',
    },
    fix: 'Add Back and "Skip for now" on every step, a close button, and let people change interests later in settings.',
    test: 'Compare completion and day-1 retention for a version with Skip; interview a few people who quit during onboarding.',
  },

  {
    id: 'energy',
    app: 'Voltly · energy account',
    url: 'voltly.example/home',
    title: 'Where do I pay?',
    brief: 'A customer logs in for one reason: their bill is due in two days.',
    quote: 'I scrolled past three adverts and a quiz. I missed the payment link twice.',
    who: 'Fictional customer, Voltly',
    regions: [
      {
        id: 'hello',
        label: 'Greeting',
        html: '<span class="u-h">Good morning, Dana</span><span class="u-s">Account 40-118-2207</span>',
        why: 'A short greeting and account number reassure people they are in the right place.',
      },
      {
        id: 'promos',
        label: 'Promotions stack',
        issue: true,
        html: '<span class="u-promo"><b>Win a smart thermostat!</b> Take our 2-minute quiz →</span><span class="u-promo"><b>New:</b> Voltly Green+ tariff. Compare plans →</span><span class="u-promo"><b>Tip of the day:</b> Fridges like 4 °C.</span><span class="u-promo"><b>Refer a friend</b> and get €50 →</span>',
      },
      {
        id: 'pay',
        label: 'Bill line',
        issue: true,
        html: '<span class="u-tiny">Bill €84.20 due in 2 days · <u>pay</u></span>',
      },
    ],
    best: 8,
    also: [],
    issue:
      'Four promotions push the one thing most visitors came for (the due bill) into a tiny grey line at the bottom.',
    whyBest:
      'Aesthetic and minimalist design: every extra unit of content competes with the relevant information and lowers its visibility.',
    wrongs: {
      1: 'The bill status does exist; it is drowned out rather than missing.',
      4: 'Small grey text is a hierarchy problem caused by clutter, not inconsistency.',
    },
    fix: 'Lead with a clear "Bill €84.20 due Friday" card and a Pay button. Move promotions below, and show one at a time.',
    test: 'Run a five-second test ("What can you do here?") and a first-click test on "Pay my bill".',
  },

  {
    id: 'hotel',
    app: 'Stayfinder · hotel booking',
    url: 'stayfinder.example/book/confirm',
    title: 'Which room was it again?',
    brief: 'A traveller compared rooms on step 1 and is now confirming the booking on their phone.',
    quote: 'It asked for the room code. I had to go back and write it down.',
    who: 'Fictional traveller, Stayfinder',
    regions: [
      {
        id: 'stepper',
        label: 'Step indicator',
        html: '<span class="u-steps"><span>1 Room</span><span>2 Guests</span><span class="on">3 Confirm</span></span>',
        why: 'People can see where they are in a three-step flow. That works.',
      },
      {
        id: 'code',
        label: 'Room code field',
        issue: true,
        html: '<span class="u-lbl">Room code (from step 1)</span><span class="u-in">e.g. DLX-K2</span>',
      },
      {
        id: 'price',
        label: 'Price summary',
        html: '<span class="u-card u-row"><span>3 nights · 2 guests</span><b style="font-family:var(--font-head)">€412</b></span>',
        why: 'Total, nights and guests are shown together. Nothing to remember.',
      },
      {
        id: 'cta',
        label: 'Confirm button',
        html: '<span class="u-btn pri wide">Confirm booking</span>',
        why: 'A single, clearly labelled main action.',
      },
    ],
    best: 6,
    also: [5],
    issue: 'The flow asks people to recall a code they saw two screens ago, instead of showing the room they chose.',
    whyBest:
      'Recognition rather than recall: make information visible when it is needed rather than relying on memory.',
    alsoWhy: { 5: 'Error prevention is also fair: typing a code invites typos and booking the wrong room.' },
    wrongs: {
      2: 'The code is unfamiliar, but even a friendly name would still have to be remembered.',
      3: "Going back is possible; the issue is that people shouldn't need to.",
    },
    fix: 'Show the chosen room (photo, name, bed type) on the confirm screen with a "Change room" link. Remove the code field.',
    test: 'Track how often people go back from step 3 and how often wrong room codes are entered.',
  },

  {
    id: 'mail',
    app: 'Postbox · email',
    url: 'postbox.example/inbox',
    title: 'Why did my email disappear?',
    brief: 'A new user moved over from another email app and is cleaning up their inbox.',
    quote: 'I starred an important email to keep it, and it vanished.',
    who: 'Fictional user, Postbox',
    regions: [
      {
        id: 'tools',
        label: 'Toolbar',
        issue: true,
        html: `<span class="u-tb"><span class="u-tool">${REPLY}<span>Reply</span></span><span class="u-tool">${STAR}<span>Delete</span></span><span class="u-tool">${TRASH}<span>Archive</span></span><span class="u-tool">${FLAG}<span>Unread</span></span></span>`,
      },
      {
        id: 'search',
        label: 'Search box',
        html: '<span class="u-in">Search mail</span>',
        why: 'A familiar search box with a clear placeholder.',
      },
      {
        id: 'list',
        label: 'Message list',
        html: '<span class="u-mail"><i></i><span><b>Invoice for March</b> · Kai Studio</span><span class="u-s">09:12</span></span><span class="u-mail read"><i></i><span>Team lunch on Friday? · Mo</span><span class="u-s">Mon</span></span><span class="u-mail read"><i></i><span>Your order has shipped · Parcelly</span><span class="u-s">Sun</span></span>',
        why: 'Unread dots, sender and time follow common email patterns.',
      },
    ],
    best: 4,
    also: [5],
    issue:
      'The star icon deletes and the bin archives. Across almost every other email app those icons mean "mark important" and "delete", so habits lead people astray.',
    whyBest:
      'Consistency and standards: people spend most of their time in other products and expect the same symbols to mean the same things.',
    alsoWhy: { 5: 'Error prevention is also defensible: the mismatch causes predictable slips with no confirmation.' },
    wrongs: {
      2: 'Icons are a convention issue rather than a real-world-language one; the labels themselves are plain words.',
      3: 'An undo would soften the damage, but the root cause is the broken convention.',
    },
    fix: 'Use the standard icons (star = important, bin = delete, box = archive), keep the text labels, and add an undo toast after delete.',
    test: 'Run an icon-recognition test without labels, and watch new users complete "Mark this as important".',
  },

  {
    id: 'invoice',
    app: 'Invoicer · freelancer tool',
    url: 'invoicer.example/invoices/new',
    title: 'Settings nobody can explain',
    brief: 'A freelance illustrator is about to send their first invoice to a business client in another EU country.',
    quote: 'Reverse charge? Small business scheme? I had no idea which to switch on, so I emailed my accountant.',
    who: 'Fictional freelancer, Invoicer',
    regions: [
      {
        id: 'client',
        label: 'Client details',
        html: '<span class="u-card"><span class="u-lbl">Bill to</span><span class="u" style="color:#27272a">Azulejo Studio Lda · Lisbon</span><span class="u-s">client@azulejo.example</span></span>',
        why: 'Clear client details; nothing to explain here.',
      },
      {
        id: 'tax',
        label: 'Tax settings',
        issue: true,
        html: '<span class="u-card"><span class="u-lbl">Tax settings (required before sending)</span><span class="u-tog"><span>Apply reverse charge</span><span class="u-sw"></span></span><span class="u-tog"><span>Small business scheme</span><span class="u-sw"></span></span><span class="u-tog"><span>Show net amounts</span><span class="u-sw on"></span></span></span>',
      },
      {
        id: 'send',
        label: 'Send button',
        html: '<span class="u-row"><span class="u-btn">Preview PDF</span><span class="u-btn pri">Send invoice</span></span>',
        why: 'Preview before sending is a nice safety net.',
      },
    ],
    best: 10,
    also: [2],
    issue:
      'Complex, consequential settings appear with no explanation, example or link to help, at the exact moment people have to decide.',
    whyBest:
      'Help and documentation: some tasks genuinely need explaining. The best help is short, in context and focused on the decision at hand.',
    alsoWhy: {
      2: 'Match with the real world is also defensible: the labels are specialist terms. But even plain labels would need a short explanation here.',
    },
    wrongs: {
      8: 'The screen is tidy; the problem is missing explanation, not clutter.',
      5: 'Better help would prevent mistakes, but the gap itself is the missing help.',
    },
    fix: 'Add a one-line explanation and an info link under each switch, plus a short "Which applies to me?" checker. (This is a fictional example, not tax advice.)',
    test: 'Ask five freelancers to set up an invoice for a foreign client and note where they hesitate or leave the page.',
  },
];
