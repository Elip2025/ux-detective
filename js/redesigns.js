/* UX Detective: redesigned ("After") versions of each case's problem regions, keyed by case id, then region id.
   Shown after the player answers. Fictional content only. */
(() => {
  const s = t => `<span class="u-s">${t}</span>`;
  const hd = (t, sub) => `<span class="u-h">${t}</span>${sub ? s(sub) : ''}`;
  const bt = (t, pri, extra) => `<span class="u-btn${pri ? ' pri' : ''}"${extra ? ` style="${extra}"` : ''}>${t}</span>`;
  const row = (...x) => `<span class="u-row">${x.join('')}</span>`;
  const rowL = (...x) => `<span class="u-row" style="justify-content:flex-start">${x.join('')}</span>`;
  const card = (lbl, inner, extra) => `<span class="u-card"${extra ? ` style="${extra}"` : ''}>${lbl ? `<span class="u-lbl">${lbl}</span>` : ''}${inner}</span>`;
  const list = rows => `<span class="u-list">${rows.map(r => `<span class="u-li"><span>${r[0]}</span><span>${r[1] || ''}</span><span>${r[2] || ''}</span></span>`).join('')}</span>`;
  const fld = (lbl, val, ph) => `<span class="u-lbl">${lbl}</span><span class="u-in"${ph ? '' : ' style="color:#27272a"'}>${val}</span>`;
  const ban = (t, kind) => `<span class="u-ban${kind ? ' ' + kind : ''}">${t}</span>`;
  const chip = (t, on) => `<span class="u-chip${on ? ' on' : ''}">${t}</span>`;
  const pill = t => `<span class="u-chip" style="margin:0;padding:2px 8px;font-size:.72rem">${t}</span>`;
  const kpi = (l, v, n, big) => `<span class="u-card" style="display:inline-block;min-width:${big ? '100%' : '30%'};margin:0 4px 6px 0;padding:8px 10px"><span class="u-s">${l}</span><b style="font-family:var(--font-head);font-size:${big ? '1.3rem' : '1rem'}">${v}</b>${n ? `<span class="u-s">${n}</span>` : ''}</span>`;
  const bar = (pct, lbl) => `<span style="display:block;height:6px;border-radius:3px;background:#e4e4e7;margin-top:6px"><span style="display:block;height:6px;border-radius:3px;background:#27272a;width:${pct}%"></span></span>${lbl ? s(lbl) : ''}`;
  const ok = t => `<span style="color:#15803d;font-weight:600">✓ ${t}</span>`;
  const warn = t => `<span style="color:#a16207;font-weight:600">⚠ ${t}</span>`;
  const danger = t => `<span class="u-btn" style="border-color:#b91c1c;color:#b91c1c">${t}</span>`;
  const search = (lbl, q, opts) => `<span class="u-lbl">${lbl}</span><span class="u-in" style="color:#27272a">${q}</span><span class="u-list" style="margin-top:4px">${opts.map(o => `<span class="u-li"><span>${o}</span></span>`).join('')}</span>`;

  window.UXD_FIXES = {
    /* Everyday apps */
    upload: { file: `<span class="u-card u-file"><span class="u-ico">PPT</span><span class="grow"><span class="u">q3-review-deck.pptx</span>${s('31 of 48 MB · about 20 s left')}${bar(64)}</span><span class="u-s">64%</span></span>` },
    delete: { actions: `${card('Workspace actions', rowL(bt('Rename'), bt('Duplicate')))}${card('Danger zone', `${danger('Delete workspace…')}${s('Asks you to type the name. Restorable for 30 days.')}`, 'border-color:#fecaca;margin-top:8px')}` },
    recipe: { step: `<span class="u-step"><b>Step 2 of 6</b><span class="u" style="margin-top:4px">Preheat the oven to 180 °C (350 °F). Mix 250 g sugar with the zest of 1 lemon.</span>${s('Units: metric ▾')}</span>` },
    expenses: { list: `${rowL(`<span class="u-chip on" style="margin:0">☑ 3 selected</span>`, bt('Approve selected', 1), s('Shortcut: A'))}${list([['☑ Taxi · Jo Park', '€18.40', bt('✓')], ['☑ Lunch · Sam Ito', '€12.90', bt('✓')], ['☑ Train · Ana Ruiz', '€46.00', bt('✓')]])}` },
    signup: {
      banner: ban('Check the password: it needs at least 12 characters.', 'red'),
      pw: `<span class="u-lbl">Password</span><span class="u-in err" style="color:#27272a">•••••••• <span style="float:right" class="u-s">Show</span></span><span class="u-s" style="color:#991b1b">8 of 12 characters. Add 4 more.</span>`
    },
    onboarding: { footer: row(bt('← Back'), s('Skip for now'), bt('Continue', 1)) },
    energy: {
      promos: card('', `${row(hd('Bill €84.20', 'Due in 2 days'), bt('Pay now', 1))}`, 'border:1.5px solid #27272a'),
      pay: `<span class="u-promo"><b>Tip:</b> fridges like 4 °C. <u>More offers</u></span>`
    },
    hotel: { code: card('Your room', `${row(`<span class="u">Deluxe King · city view</span>`, `<u class="u-s">Change room</u>`)}${s('1 king bed · breakfast included')}`) },
    mail: { tools: `<span class="u-tb"><span class="u-tool"><svg viewBox="0 0 24 24"><path d="m9 14-5-5 5-5"/><path d="M4 9h11a5 5 0 0 1 5 5v6"/></svg><span>Reply</span></span><span class="u-tool"><svg viewBox="0 0 24 24"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></svg><span>Important</span></span><span class="u-tool"><svg viewBox="0 0 24 24"><path d="M3 4h18v4H3zM5 8v12h14V8M10 12h4"/></svg><span>Archive</span></span><span class="u-tool"><svg viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg><span>Delete</span></span></span>${s('Deleted? Undo appears for 10 seconds.')}` },
    invoice: { tax: card('Tax settings (required before sending)', `<span class="u-tog"><span>Apply reverse charge<br>${s('For business clients in another EU country. <u>Does this apply?</u>')}</span><span class="u-sw on"></span></span><span class="u-tog"><span>Small business scheme<br>${s('Only if your yearly turnover is under the limit. <u>Learn more</u>')}</span><span class="u-sw"></span></span>${s('Fictional example, not tax advice.')}`) },

    /* Project manager */
    'pm-export': { export: `${row(bt('Preview'), bt('⟳ Preparing PDF…', 1, 'opacity:.7'))}${s('Usually takes 10 seconds. We\'ll show a download link here.')}` },
    'pm-assign': { assignee: search('Assignee', 'Sa', ['👤 Sam Ito · Design', '👤 Sara Lind · Finance']) },
    'pm-dash': {
      charts: card('Needs attention', `${list([['Vendor contract signed', 'Atlas', warn('2 days late')], ['Data migration', 'Harbor', warn('At risk')], ['Pilot launch', 'Nimbus', warn('Owner missing')]])}`, 'border:1.5px solid #27272a'),
      risk: s('Activity metrics → <u>Insights tab</u>')
    },
    'pm-status': { list: list([['Atlas', 'Jo Park', pill('● On track')], ['Harbor', 'Sam Ito', pill('● On track')], ['Juniper', 'Ana Ruiz', pill('▲ At risk')], ['Nimbus', 'Lee Moss', pill('● On track')]]) },

    /* Product Owner */
    'po-reorder': { rows: `${s('Drag ⋮⋮ to reorder, or use the row menu')}${list([['⋮⋮ Export to CSV', '5 pts', bt('⋯ Move to top')], ['⋮⋮ Dark mode for reports', '8 pts', bt('⋯')], ['⋮⋮ SSO for enterprise', '13 pts', bt('⋯')]])}` },
    'po-capacity': { sum: `${row(hd('Sprint 24', '14 items selected'), `<b style="font-family:var(--font-head)">61 / 48 pts</b>`)}${bar(100)}${s('Capacity 48 pts · 2 people away 22–26 Feb')}<span class="u">${warn('13 points over capacity')}</span>` },
    'po-burndown': { chart: card('Burndown', `${ban('Data is 2 days old. Sync paused on Tuesday. <u>Refresh</u>', 'red')}<span class="u-photo" style="height:60px;margin-top:6px;background:linear-gradient(170deg,#fff 48%,#27272a 49%,#27272a 51%,#fff 52%)"></span>${s('Last updated Tue 09:14')}`) },
    'po-present': { ctrl: row(bt('← Back'), s('3 / 8 · Esc to exit'), bt('Exit'), bt('Next →', 1)) },
    'po-roadmap': { lanes: list([['Now', 'Single sign-on for enterprise'], ['Next', 'Export reports to Excel, Faster search'], ['Later', 'Mobile approvals (exploring)']]) },

    /* Scrum Master */
    'sm-reveal': { tools: `${rowL(bt('Group cards'), bt('Start vote'))}${s('Anonymous retro: authors are never shown.')}` },
    'sm-standup': { people: `${s('3 of 8 posted · 1 blocked')}${list([['Jo Park', ok('Posted')], ['Sam Ito', warn('Blocked: waiting on API keys')], ['Ana Ruiz', s('Away today')]])}` },
    'sm-actions': { list: `${rowL(`<span class="u-chip on" style="margin:0">☑ 7 selected</span>`, bt('Send to backlog', 1))}${list([['☑ Review PRs within 24 h', 'Jo'], ['☑ Name an owner per epic', 'Sam'], ['☑ Pair on flaky tests', 'Ana']])}${s('Owners are kept; items link back to this retro.')}` },
    'sm-health': { scale: card('', `<span class="u">Can we finish work without waiting on other teams?</span>${s('1 = we wait most days · 5 = we rarely wait')}${rowL(chip('1'), chip('2'), chip('3'), chip('4'), chip('5'))}${s('<u>Why we ask this</u>')}`) },
    'sm-lastretro': { board: card('Last retro\'s actions', `${list([['Review PRs within 24 h', 'Jo', ok('Done')], ['Name an owner per epic', 'Sam', warn('Not done')]])}${s('Then add new cards below.')}`) },

    /* Accountant */
    'acc-journal': {
      lines: `${list([['6100 Rent', 'Dr 2,400.00'], ['2100 Accruals', 'Cr 2,040.00'], ['<b>Totals</b>', '<b>Dr 2,400.00 · Cr 2,040.00</b>']])}<span class="u">${warn('Difference 360.00. Balance the entry to post.')}</span>`
    },
    'acc-import': { err: ban('1,283 rows imported. Row 212 skipped: "31/11/2026" is not a valid date. <u>Fix row</u> · <u>Download skipped rows</u>', 'red') },
    'acc-account': { acct: search('GL account', 'trav', ['6420 Travel · used last time for Railway Co.', '6425 Travel, international']) },
    'acc-close': { tasks: `${bar(50, '2 of 4 done · Day 3 of 5')}${list([['Bank reconciliations', 'Jo', ok('Done')], ['Accruals', 'Sam', ok('Done')], ['Fixed assets', 'Ana', pill('In progress')], ['Intercompany', 'Lee', warn('Blocked')]])}` },

    /* Business analyst */
    'ba-priority': { list: `${s('Priority scale: MoSCoW (project setting)')}${list([['REQ-12 Upload photos', pill('Must')], ['REQ-13 Track status', pill('Must')], ['REQ-14 Live chat', pill('Could')], ['REQ-15 Save draft', pill('Should')]])}` },
    'ba-process': { menu: `${card('Check policy', rowL(bt('Rename'), bt('Delete step')))}${row(s('Step deleted. Neighbours reconnected.'), bt('Undo', 1))}` },
    'ba-trace': { opts: card('Trace options', `<span class="u-tog"><span>Show links both ways<br>${s('Each test also lists the requirement it covers.')}</span><span class="u-sw"></span></span><span class="u-tog"><span>Flag changed links for review<br>${s('Marks tests when their requirement changes.')}</span><span class="u-sw on"></span></span>${s('<u>How traceability works</u>')}`) },
    'ba-form': { fields: `${fld('Title *', '', true)}${fld('Description *', '', true)}${row(fld('Priority *', 'Must ▾'), fld('Source *', 'Workshop 3 ▾'))}${s('▸ More details (30 optional fields)')}` },
    'ba-stake': { who: search('Requested by', 'Ma', ['👤 Maya Okafor · Claims lead', '👤 Marc Weber · Compliance']) },

    /* Developer */
    'dev-build': { log: `${ban('1 test failed: <b>invite.spec.ts:48</b> expected 201, got 409 (duplicate email)', 'red')}${rowL(bt('Open in editor'), bt('Rerun failed test', 1), s('Full log'))}` },
    'dev-deploy': { state: `${row(`<span class="u">Rolling out · 3 of 10 pods</span>`, s('7 min · usually 9'))}${bar(30, 'Build ✓ · Migrate ✓ · Roll out ⟳ · Health checks –')}${s('Another deploy is locked until this one finishes.')}` },
    'dev-migrate': {
      env: `<span class="u-ban red"><b>PRODUCTION</b> · prod-eu · live customer data</span>`,
      run: `${fld('Type "prod-eu" to run', '', true)}${row(bt('Dry run'), bt('Run on production', 1, 'opacity:.5'))}${s('Backup from 09:00 found ✓')}`
    },
    'dev-api': { headers: `${rowL(chip('Saved: List open invoices', 1), chip('Create invoice'), chip('+ Save'))}${card('Headers', `${fld('Authorization', 'Bearer {{token}}  · from env "staging"')}`)}${s('Ctrl+Enter to send')}` },
    'dev-review': { actions: rowL(`<span class="u-btn" style="background:#15803d;border-color:#15803d;color:#fff">✓ Approve</span>`, `<span class="u-btn" style="border-color:#b91c1c;color:#b91c1c">Request changes</span>`, bt('Comment')) },

    /* AI engineer */
    'ai-train': { status: `${row(`<span class="u">Epoch 2 of 3 · step 1,840</span>`, s('ETA 40 min'))}${bar(62)}<span class="u-photo" style="height:44px;margin-top:6px;background:linear-gradient(160deg,#fff 40%,#27272a 41%,#27272a 43%,#fff 44%)"></span><span class="u">${warn('Eval loss flat for 30 min. Consider stopping.')}</span>` },
    'ai-eval': { data: `<span class="u-lbl">Dataset</span><span class="u-list"><span class="u-li"><span>support · <b>Test</b> (held out)</span><span>${pill('Safe')}</span></span><span class="u-li"><span>support · Validation</span></span><span class="u-li" style="color:#a1a1aa"><span>support · Train (used to train v4)</span><span>${pill('Blocked')}</span></span></span>` },
    'ai-prompt': { out: `<span class="u-row" style="align-items:stretch">${card('v6', s('Hi! To reset your password, open Settings…'), 'flex:1')}${card('v7', s('Thanks for reaching out! To reset your…'), 'flex:1')}</span>${s('Run history: 12 runs · diff prompts')}` },
    'ai-guard': { mode: card('Personal data redaction', `${rowL(chip('Strict'), chip('Lenient'), chip('Hybrid', 1))}${s('Hybrid: removes emails, phone numbers and IBANs; keeps first names.')}${card('Example', s('"Hi, I\'m Ana, call me on [phone removed]"'), 'margin-top:6px')}${s('<u>Read the policy docs</u>')}`) },
    'ai-promote': { promote: card('', `${rowL(bt('Canary 5%', 1), bt('50%'), bt('100%'))}${row(s('v3 stays ready.'), bt('↺ Roll back to v3'))}${s('Auto-rollback if complaints rise 20%.')}`) },

    /* Entrepreneur */
    'ent-publish': { top: `${row(s('Saved · 3 unpublished changes'), rowL(bt('Preview'), bt('Publish…', 1)))}${s('Version history: restore any earlier version')}` },
    'ent-metrics': {
      tiles: `${kpi('Cash runway', '5 months', 'Burn €38k/mo · target 12+', true)}${kpi('Revenue', '€21k', '+12% MoM')}${kpi('Active customers', '318')}`,
      runway: s('Social metrics → <u>Marketing tab</u>')
    },
    'ent-dns': { error: `${ban('CNAME for <b>www</b> not found.', 'red')}${card('Add this record at your registrar', `<span class="u" style="font-family:ui-monospace,monospace;font-size:.8rem">www  CNAME  sites.sitecraft.example</span>${row(s('Changes can take up to 24 h.'), bt('Copy'))}`)}` },
    'ent-send': { after: card('', `${hd('Campaign 12')}${ok('Sent to 2,040 subscribers at 10:02')}${row(s('Opens 38% · Clicks 6%'), bt('Duplicate as new'))}`) },

    /* CEO */
    'ceo-dash': { tiles: `${card('Exceptions', warn('Churn 4.1%, doubled since October'), 'border:1.5px solid #27272a;margin-bottom:6px')}${kpi('Revenue', '€1.2M', '98% of plan')}${kpi('Churn', '4.1%', 'Target 2%')}${kpi('Cash runway', '19 mo')}${s('More metrics →')}` },
    'ceo-okr': { okr: list([['Grow paid customers to 400', '320 (80%)', pill('On track')], ['Launch in two new markets', '1 of 2', pill('At risk')], ['Cut support response to 2 h', '6 h', pill('Off track')]]) },
    'ceo-fresh': { total: `${ban('Sync with CRM failed 19 days ago. <u>Fix connection</u>', 'red')}${card('Weighted pipeline', `<b style="font-family:var(--font-head);font-size:1.4rem;color:#a1a1aa">€4.8M</b>${s('As of 22 Nov · may be out of date')}`)}` },
    'ceo-colors': { trends: `${kpi('Revenue', '€3.4M', ok('▲ 6% better than plan'))}${kpi('Costs', '€2.1M', ok('▼ 4% better than plan'))}${kpi('Churn', '3.2%', warn('▲ 0.4pt worse'))}` },
    'ceo-approve': { req: card('', `${row(`<b style="font-family:var(--font-head)">Customer support tooling</b>`, `<b style="font-family:var(--font-head)">€48,000</b>`)}${s('Requested by Ana Ruiz, Head of Support · BR-3391')}<span class="u" style="font-size:.84rem;margin-top:4px">Replaces two tools; saves €22k a year from Q3.</span>${s('Ops budget left after approval: €112k')}`) },

    /* HR manager */
    'hr-offer': {
      salary: `${fld('Annual salary', '€650,000')}<span class="u">${warn('10× above the band for this role (€58k–72k). Did you mean €65,000?')}</span>`,
      send: row(bt('Preview letter'), bt('Send offer', 1, 'opacity:.5'))
    },
    'hr-leave': { req: card('', `${row(`<span class="u">Sam Ito · 22–26 Feb</span>`, s('5 days'))}${s('Also away: Jo P. (22–24), Lee M. (22–26)')}<span class="u">${warn('Payroll cover would be 0 people')}</span>${row(bt('Decline'), bt('Approve anyway'))}`) },
    'hr-reject': { board: `${rowL(card('Interview', chip('Riley C.') + chip('Jo P.')), card('Offer', s('–')), card('Rejected', chip('Ana R.')))}${row(s('Rejection email for Ana R. sends in 10 min.'), bt('Undo', 1))}` },
    'hr-onboard': {
      msg: ban('Check 1 field: IBAN.', 'red'),
      form: `${fld('Full name', 'Riley Chen')}${fld('Tax ID', '12 345 678 901')}<span class="u-lbl">IBAN</span><span class="u-in err" style="color:#27272a">DE89 3704 0044 0532 0130</span><span class="u-s" style="color:#991b1b">German IBANs have 22 characters; this has 20.</span>${s('Draft saved 10:41')}`
    },
    'hr-schedule': { panel: card('Suggested slots (all 5 free)', `${rowL(chip('Tue 10:00', 1), chip('Wed 14:30'), chip('Thu 09:00'))}${row(s('Invites go to the panel and Riley.'), bt('Send invites', 1))}`) }
  };
})();
