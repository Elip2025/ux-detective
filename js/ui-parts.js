/* Small HTML builders for the fictional screens, used by cases.js and redesigns.js.
   Styles live in css/app.css (u-* classes). Input is always our own fixed content. */
(() => {
  'use strict';
  const style = css => (css ? ` style="${css}"` : '');
  const s = text => `<span class="u-s">${text}</span>`;
  const hd = (title, sub) => `<span class="u-h">${title}</span>${sub ? s(sub) : ''}`;
  const bt = (text, primary, css) => `<span class="u-btn${primary ? ' pri' : ''}"${style(css)}>${text}</span>`;
  const row = (...items) => `<span class="u-row">${items.join('')}</span>`;
  const rowL = (...items) => `<span class="u-row" style="justify-content:flex-start">${items.join('')}</span>`;
  const card = (label, inner, css) =>
    `<span class="u-card"${style(css)}>${label ? `<span class="u-lbl">${label}</span>` : ''}${inner}</span>`;
  const list = rows =>
    `<span class="u-list">${rows.map(r => `<span class="u-li"><span>${r[0]}</span><span>${r[1] || ''}</span><span>${r[2] || ''}</span></span>`).join('')}</span>`;
  const fld = (label, value, isPlaceholder) =>
    `<span class="u-lbl">${label}</span><span class="u-in"${isPlaceholder ? '' : ' style="color:#27272a"'}>${value}</span>`;
  const ban = (text, kind) => `<span class="u-ban${kind ? ` ${kind}` : ''}">${text}</span>`;
  const tog = rows =>
    rows
      .map(
        ([label, on]) => `<span class="u-tog"><span>${label}</span><span class="u-sw${on ? ' on' : ''}"></span></span>`,
      )
      .join('');
  const chip = (text, on) => `<span class="u-chip${on ? ' on' : ''}">${text}</span>`;
  const pill = text => `<span class="u-chip" style="margin:0;padding:2px 8px;font-size:.72rem">${text}</span>`;
  const kpi = (label, value, note, big) =>
    `<span class="u-card" style="display:inline-block;min-width:${big ? '100%' : '30%'};margin:0 4px 6px 0;padding:8px 10px"><span class="u-s">${label}</span><b style="font-family:var(--font-head);font-size:${big ? '1.3rem' : '1rem'}">${value}</b>${note ? s(note) : ''}</span>`;
  const bar = (percent, label) =>
    `<span style="display:block;height:6px;border-radius:3px;background:#e4e4e7;margin-top:6px"><span style="display:block;height:6px;border-radius:3px;background:#27272a;width:${percent}%"></span></span>${label ? s(label) : ''}`;
  const ok = text => `<span style="color:#15803d;font-weight:600">✓ ${text}</span>`;
  const warn = text => `<span style="color:#a16207;font-weight:600">⚠ ${text}</span>`;
  const danger = text => `<span class="u-btn" style="border-color:#b91c1c;color:#b91c1c">${text}</span>`;
  const search = (label, query, options) =>
    `<span class="u-lbl">${label}</span><span class="u-in" style="color:#27272a">${query}</span><span class="u-list" style="margin-top:4px">${options.map(o => `<span class="u-li"><span>${o}</span></span>`).join('')}</span>`;

  window.UXD_PARTS = {
    s,
    hd,
    bt,
    row,
    rowL,
    card,
    list,
    fld,
    ban,
    tog,
    chip,
    pill,
    kpi,
    bar,
    ok,
    warn,
    danger,
    search,
  };
})();
