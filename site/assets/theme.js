'use strict';
const root = document.documentElement;
const toggle = document.getElementById('theme-toggle');
let theme = 'auto';
try { const stored = localStorage.getItem('portfolio-theme'); if (['light','dark','auto'].includes(stored)) theme = stored; } catch { /* Storage may be disabled. */ }
function applyTheme() {
  if (theme === 'auto') root.removeAttribute('data-theme'); else root.dataset.theme = theme;
  toggle.textContent = `Theme: ${theme}`;
}
if (toggle) {
  applyTheme(); toggle.hidden = false;
  toggle.addEventListener('click', () => {
    theme = ({ auto: 'light', light: 'dark', dark: 'auto' })[theme];
    applyTheme();
    try { localStorage.setItem('portfolio-theme', theme); } catch { /* Theme still works in this tab. */ }
  });
}
const fixtures = {
  regression: { values: ['0.72','0.60','0.78','0.78'], failed: 1, status: 'BLOCKED · EXIT 1', note: 'Overall quality improves by 2 percentage points; coding falls by 10. The gate blocks the candidate.' },
  pass: { values: ['0.72','0.72','0.72','0.72'], failed: -1, status: 'PASS · EXIT 0', note: 'All four gates pass with a 2 percentage-point improvement.' }
};
const controls = document.getElementById('fixture-controls');
if (controls) {
  controls.hidden = false;
  const buttons = [...controls.querySelectorAll('button')];
  const rows = [...document.querySelectorAll('#gate-rows tr')];
  const status = document.getElementById('gate-status');
  const note = document.getElementById('gate-note');
  for (const button of buttons) button.addEventListener('click', () => {
    const fixture = fixtures[button.dataset.fixture];
    if (!fixture) return;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    rows.forEach((row, index) => {
      row.cells[2].textContent = fixture.values[index];
      const failed = index === fixture.failed;
      row.cells[3].textContent = failed ? 'FAIL' : 'PASS';
      row.cells[3].className = failed ? 'bad' : 'good';
    });
    status.textContent = fixture.status;
    status.className = `status ${fixture.failed === -1 ? 'pass' : 'fail'}`;
    note.textContent = fixture.note;
  });
}
