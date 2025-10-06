export function addExpense(db, { amount, category, note = '', at = new Date().toISOString() }) {
  const id = `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
  db.expenses.push({ id, amount, category, note, at });
  return id;
}

export function listExpenses(db, { month } = {}) {
  return db.expenses.filter(e => !month || e.at.startsWith(month));
}

export function setEnvelope(db, category, monthlyBudget) {
  db.envelopes[category] = monthlyBudget;
}

export function envelopeReport(db, month) {
  const totals = {};
  for (const e of db.expenses) {
    if (!e.at.startsWith(month)) continue;
    totals[e.category] = (totals[e.category] || 0) + e.amount;
  }
  const report = [];
  for (const [cat, budget] of Object.entries(db.envelopes)) {
    const spent = totals[cat] || 0;
    report.push({ category: cat, budget, spent, remaining: budget - spent });
  }
  return report;
}

