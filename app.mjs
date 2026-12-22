import { normalizeFeedback, buildAlert, summarizeMonth } from './automation.mjs';
const rows = await fetch('./data/feedback.json').then(r=>r.json());
const alerts = [];
function renderRows() {
  const body = document.querySelector('#rows');
  body.replaceChildren();
  for (const row of rows) {
    const tr = document.createElement('tr');
    for (const value of [row.at, row.rating, row.comment, row.phone]) {
      const td = document.createElement('td');
      td.textContent = value; tr.append(td);
    }
    body.append(tr);
  }
}
renderRows();
const form = document.querySelector('#feedback-form');
const message = document.querySelector('#feedback-message');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  // TODO: normalizeFeedback({at:new Date().toISOString(), ...Object.fromEntries(new FormData(form))})
  // TODO: add row, buildAlert, save state, renderRows, renderSummary and renderAlerts.
  message.textContent = 'Навчальна заготовка: логіку надсилання ще не реалізовано.';
});
document.querySelector('#month').addEventListener('change', () => {
  // TODO: calculate and display summarizeMonth(rows, currentMonth).
});
