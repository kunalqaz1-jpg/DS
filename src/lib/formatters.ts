import {
  ALL_SESSIONS,
  BatchId,
  ComparisonTable,
  MASTER_CHEAT_SHEET_TABLE,
  QUICK_DECISION_GUIDE,
  SessionNote,
  getSessionsForBatch,
} from '../data/curriculum';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderBoldLeadHtml(bullet: string): string {
  const colonIdx = bullet.indexOf(':');
  if (colonIdx > 0 && colonIdx < 68) {
    const lead = bullet.slice(0, colonIdx + 1);
    const rest = bullet.slice(colonIdx + 1);
    return `<strong>${escapeHtml(lead)}</strong>${escapeHtml(rest)}`;
  }
  return escapeHtml(bullet);
}

function tableToMarkdown(table: ComparisonTable): string {
  const headerRow = `| ${table.headers.join(' | ')} |`;
  const sepRow = `| ${table.headers.map(() => '---').join(' | ')} |`;
  const bodyRows = table.rows.map((row) => `| ${row.join(' | ')} |`).join('\n');
  return `### ${table.title}\n\n${headerRow}\n${sepRow}\n${bodyRows}`;
}

function tableToHtml(table: ComparisonTable): string {
  const ths = table.headers
    .map(
      (h) =>
        `<th style="border:1px solid #cbd5e1;background:#eef2f7;padding:8px 10px;text-align:left;font-weight:bold;font-size:9.5pt;color:#0f172a;">${escapeHtml(h)}</th>`
    )
    .join('');
  const trs = table.rows
    .map(
      (row, idx) =>
        `<tr style="background:${idx % 2 === 1 ? '#f8fafc' : '#ffffff'};">${row
          .map(
            (cell) =>
              `<td style="border:1px solid #cbd5e1;padding:7px 10px;vertical-align:top;font-size:9.5pt;color:#1e293b;">${escapeHtml(cell)}</td>`
          )
          .join('')}</tr>`
    )
    .join('');
  return `<h3 style="font-family:Arial,sans-serif;color:#1e293b;font-size:12pt;margin:14px 0 6px 0;">${escapeHtml(table.title)}</h3>
<table style="border-collapse:collapse;width:100%;margin:6px 0 14px 0;">
<thead><tr>${ths}</tr></thead>
<tbody>${trs}</tbody>
</table>`;
}

export function sessionToMarkdown(session: SessionNote): string {
  const parts: string[] = [];
  parts.push(`## ${session.title}`);
  parts.push(`*Module: ${session.moduleLabel} · Estimated Study Time: ${session.readMinutes} min*\n`);

  parts.push(`### 1. Core Concepts & Intuition`);
  for (const block of session.coreConcepts) {
    parts.push(`#### ${block.heading}`);
    if (block.summary) {
      parts.push(block.summary);
    }
    for (const bullet of block.bullets) {
      const colonIdx = bullet.indexOf(':');
      if (colonIdx > 0 && colonIdx < 68) {
        parts.push(`- **${bullet.slice(0, colonIdx + 1)}**${bullet.slice(colonIdx + 1)}`);
      } else {
        parts.push(`- ${bullet}`);
      }
    }
    parts.push('');
  }

  if (session.formulas.length > 0) {
    parts.push(`### 2. Formulas & Key Rules`);
    for (const f of session.formulas) {
      parts.push(`- **${f.label}:** \`${f.expression}\` — ${f.meaning}`);
    }
    parts.push('');
  }

  parts.push(`### 3. Practical Python Code — ${session.codeExample.title}`);
  parts.push(`*${session.codeExample.description}*`);
  parts.push(`\`\`\`python\n${session.codeExample.code}\n\`\`\`\n`);

  if (session.comparisonTable) {
    parts.push(`### 4. Comparison Table`);
    parts.push(tableToMarkdown(session.comparisonTable) + '\n');
  }

  parts.push(`### 5. Interview Tip & Common Mistake`);
  parts.push(`- **Interview Tip — ${session.interviewTip.tipTitle}** ${session.interviewTip.tipBody}`);
  parts.push(`- **Common Mistake:** ${session.interviewTip.commonMistake}\n`);

  return parts.join('\n');
}

export function sessionToPlainAppendText(session: SessionNote): string {
  const lines: string[] = [];
  lines.push(`\n\n${session.title}\n`);
  lines.push(`Module: ${session.moduleLabel} | Study Time: ${session.readMinutes} min\n`);

  lines.push(`\n1. Core Concepts & Intuition\n`);
  for (const block of session.coreConcepts) {
    lines.push(`${block.heading}\n`);
    if (block.summary) lines.push(`${block.summary}\n`);
    for (const b of block.bullets) {
      lines.push(`• ${b}\n`);
    }
  }

  if (session.formulas.length > 0) {
    lines.push(`\n2. Formulas & Key Rules\n`);
    for (const f of session.formulas) {
      lines.push(`• ${f.label}: ${f.expression} — ${f.meaning}\n`);
    }
  }

  lines.push(`\n3. Practical Python Code — ${session.codeExample.title}\n`);
  lines.push(`${session.codeExample.description}\n`);
  lines.push(`${session.codeExample.code}\n`);

  if (session.comparisonTable) {
    lines.push(`\n4. ${session.comparisonTable.title}\n`);
    lines.push(`${session.comparisonTable.headers.join(' | ')}\n`);
    for (const row of session.comparisonTable.rows) {
      lines.push(`${row.join(' | ')}\n`);
    }
  }

  lines.push(`\n5. Interview Tip & Common Mistake\n`);
  lines.push(`• Interview Tip (${session.interviewTip.tipTitle}) ${session.interviewTip.tipBody}\n`);
  lines.push(`• Common Mistake: ${session.interviewTip.commonMistake}\n`);

  return lines.join('');
}

export function sessionToHtml(session: SessionNote): string {
  const conceptsHtml = session.coreConcepts
    .map(
      (block) => `
      <h4 style="font-family:Arial,sans-serif;font-size:11pt;color:#0f172a;margin:10px 0 4px 0;">${escapeHtml(block.heading)}</h4>
      ${block.summary ? `<p style="font-size:10.5pt;line-height:1.5;color:#1e293b;margin:0 0 6px 0;">${escapeHtml(block.summary)}</p>` : ''}
      <ul style="margin:4px 0 8px 18px;padding:0;">
        ${block.bullets
          .map(
            (b) =>
              `<li style="font-size:10.2pt;line-height:1.5;color:#1e293b;margin:3px 0;">${renderBoldLeadHtml(b)}</li>`
          )
          .join('')}
      </ul>`
    )
    .join('');

  const formulasHtml = session.formulas.length
    ? `<h3 style="font-family:Arial,sans-serif;font-size:12.5pt;color:#0b57d0;margin:14px 0 6px 0;">2. Formulas &amp; Key Rules</h3>
       <ul style="margin:4px 0 10px 18px;padding:0;">
         ${session.formulas
           .map(
             (f) =>
               `<li style="font-size:10.2pt;line-height:1.5;color:#1e293b;margin:4px 0;"><strong>${escapeHtml(f.label)}:</strong> <span style="font-family:'Courier New',monospace;background:#f1f5f9;padding:1px 4px;">${escapeHtml(f.expression)}</span> — ${escapeHtml(f.meaning)}</li>`
           )
           .join('')}
       </ul>`
    : '';

  const tableHtml = session.comparisonTable
    ? `<h3 style="font-family:Arial,sans-serif;font-size:12.5pt;color:#0b57d0;margin:14px 0 6px 0;">4. Comparison Table</h3>${tableToHtml(session.comparisonTable)}`
    : '';

  return `
  <section style="margin-bottom:26px;">
    <h2 style="font-family:Georgia,serif;font-size:16pt;color:#0f172a;border-bottom:1px solid #cbd5e1;padding-bottom:4px;margin:22px 0 6px 0;">${escapeHtml(session.title)}</h2>
    <p style="font-size:9.5pt;color:#475569;margin:0 0 10px 0;"><em>${escapeHtml(session.moduleLabel)} &middot; ${session.readMinutes} min study</em></p>
    <h3 style="font-family:Arial,sans-serif;font-size:12.5pt;color:#0b57d0;margin:12px 0 6px 0;">1. Core Concepts &amp; Intuition</h3>
    ${conceptsHtml}
    ${formulasHtml}
    <h3 style="font-family:Arial,sans-serif;font-size:12.5pt;color:#0b57d0;margin:14px 0 6px 0;">3. Practical Python Code — ${escapeHtml(session.codeExample.title)}</h3>
    <p style="font-size:9.8pt;color:#475569;margin:0 0 6px 0;"><em>${escapeHtml(session.codeExample.description)}</em></p>
    <pre style="font-family:'Courier New',monospace;font-size:8.5pt;line-height:1.4;background:#f1f5f9;color:#0f172a;border:1px solid #cbd5e1;padding:10px 12px;white-space:pre-wrap;"><code>${escapeHtml(session.codeExample.code)}</code></pre>
    ${tableHtml}
    <h3 style="font-family:Arial,sans-serif;font-size:12.5pt;color:#0b57d0;margin:14px 0 6px 0;">5. Interview Tip &amp; Common Mistake</h3>
    <table style="border-collapse:collapse;width:100%;margin:6px 0 12px 0;">
      <tr>
        <td style="border:1px solid #cbd5e1;background:#f0f6ff;padding:10px 12px;font-size:10pt;color:#0f172a;">
          <p style="margin:0 0 6px 0;"><strong>Interview Tip — ${escapeHtml(session.interviewTip.tipTitle)}</strong> ${escapeHtml(session.interviewTip.tipBody)}</p>
          <p style="margin:0;"><strong>Common Mistake:</strong> ${escapeHtml(session.interviewTip.commonMistake)}</p>
        </td>
      </tr>
    </table>
  </section>`;
}

export function buildBatchMarkdown(batch: BatchId): string {
  const parts: string[] = [];
  if (batch === 'part1' || batch === 'full') {
    parts.push(`# Supervised Machine Learning — Complete 22-Session Study Notes`);
    parts.push(`*TOPS Technologies Data Science Program · Google Docs Ready Study Guide*\n`);
    parts.push(`## Table of Contents`);
    for (const s of ALL_SESSIONS) {
      parts.push(`- **${s.title}**`);
    }
    parts.push(`- **1-Page Master Cheat Sheet Table**\n`);
  } else if (batch === 'part2') {
    parts.push(`# Supervised Machine Learning — Part 2 (Sessions 8–14)\n`);
  } else if (batch === 'part3') {
    parts.push(`# Supervised Machine Learning — Part 3 (Sessions 15–22)\n`);
  } else {
    parts.push(`# Supervised Machine Learning — 1-Page Master Cheat Sheet\n`);
  }

  for (const s of getSessionsForBatch(batch)) {
    parts.push(sessionToMarkdown(s));
    parts.push('---\n');
  }

  if (batch === 'cheatsheet' || batch === 'full') {
    parts.push(`## 1-Page Master Cheat Sheet`);
    parts.push(tableToMarkdown(MASTER_CHEAT_SHEET_TABLE) + '\n');
    parts.push(tableToMarkdown(QUICK_DECISION_GUIDE) + '\n');
  }

  return parts.join('\n');
}

export function buildBatchHtml(batch: BatchId): string {
  const sections: string[] = [];

  if (batch === 'part1' || batch === 'full') {
    sections.push(`
      <h1 style="font-family:Georgia,serif;font-size:22pt;color:#0f172a;margin:0 0 6px 0;">Supervised Machine Learning — Complete 22-Session Study Notes</h1>
      <p style="font-size:10.5pt;color:#475569;margin:0 0 16px 0;"><em>TOPS Technologies Data Science Program &middot; Formatted for Google Docs</em></p>
      <h2 style="font-family:Georgia,serif;font-size:15pt;color:#0f172a;margin:14px 0 6px 0;">Table of Contents</h2>
      <ul style="margin:4px 0 18px 20px;">
        ${ALL_SESSIONS.map((s) => `<li style="font-size:10pt;color:#1e293b;margin:2px 0;"><strong>${escapeHtml(s.title)}</strong></li>`).join('')}
        <li style="font-size:10pt;color:#1e293b;margin:2px 0;"><strong>1-Page Master Cheat Sheet Table</strong></li>
      </ul>
    `);
  } else if (batch === 'part2') {
    sections.push(
      `<h1 style="font-family:Georgia,serif;font-size:20pt;color:#0f172a;margin:0 0 12px 0;">Supervised Machine Learning — Part 2 (Sessions 8–14)</h1>`
    );
  } else if (batch === 'part3') {
    sections.push(
      `<h1 style="font-family:Georgia,serif;font-size:20pt;color:#0f172a;margin:0 0 12px 0;">Supervised Machine Learning — Part 3 (Sessions 15–22)</h1>`
    );
  } else {
    sections.push(
      `<h1 style="font-family:Georgia,serif;font-size:20pt;color:#0f172a;margin:0 0 12px 0;">Supervised Machine Learning — 1-Page Master Cheat Sheet</h1>`
    );
  }

  for (const s of getSessionsForBatch(batch)) {
    sections.push(sessionToHtml(s));
  }

  if (batch === 'cheatsheet' || batch === 'full') {
    sections.push(
      `<h2 style="font-family:Georgia,serif;font-size:16pt;color:#0f172a;border-bottom:1px solid #cbd5e1;padding-bottom:4px;margin:24px 0 10px 0;">1-Page Master Cheat Sheet</h2>`
    );
    sections.push(tableToHtml(MASTER_CHEAT_SHEET_TABLE));
    sections.push(tableToHtml(QUICK_DECISION_GUIDE));
  }

  return `<!doctype html><html><head><meta charset="utf-8"><title>ML Study Notes</title></head><body style="font-family:Arial,sans-serif;color:#0f172a;max-width:820px;">${sections.join('\n')}</body></html>`;
}

export function buildBatchAppendText(batch: BatchId): string {
  const parts: string[] = [];
  for (const s of getSessionsForBatch(batch)) {
    parts.push(sessionToPlainAppendText(s));
  }
  if (batch === 'cheatsheet' || batch === 'full') {
    parts.push(`\n\n${MASTER_CHEAT_SHEET_TABLE.title}\n`);
    parts.push(`${MASTER_CHEAT_SHEET_TABLE.headers.join(' | ')}\n`);
    for (const row of MASTER_CHEAT_SHEET_TABLE.rows) {
      parts.push(`${row.join(' | ')}\n`);
    }
    parts.push(`\n${QUICK_DECISION_GUIDE.title}\n`);
    for (const row of QUICK_DECISION_GUIDE.rows) {
      parts.push(`• ${row[0]} -> ${row[1]}\n`);
    }
  }
  return parts.join('');
}

export async function copyRichForGoogleDocs(html: string, plainText: string): Promise<void> {
  if (typeof ClipboardItem !== 'undefined' && navigator.clipboard?.write) {
    const item = new ClipboardItem({
      'text/html': new Blob([html], { type: 'text/html' }),
      'text/plain': new Blob([plainText], { type: 'text/plain' }),
    });
    await navigator.clipboard.write([item]);
    return;
  }
  await navigator.clipboard.writeText(plainText);
}

export async function copyPlainText(text: string): Promise<void> {
  await navigator.clipboard.writeText(text);
}

export function buildSingleSessionHtml(session: SessionNote): string {
  return `<!doctype html><html><head><meta charset="utf-8"></head><body style="font-family:Arial,sans-serif;color:#0f172a;">${sessionToHtml(session)}</body></html>`;
}
