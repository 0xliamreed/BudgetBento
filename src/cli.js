#!/usr/bin/env node
import { load, save } from './store.js';
import { addExpense, listExpenses, setEnvelope, envelopeReport } from './model.js';

function printHelp() {
  console.log(`BudgetBento CLI
  add <amount> <category> [note]
  list [YYYY-MM]
  envelope <category> <amount>
  report <YYYY-MM>
`);
}

function main(argv) {
  const db = load();
  const [cmd, ...rest] = argv.slice(2);
  if (!cmd) return printHelp();

  switch (cmd) {
    case 'add': {
      const [amountStr, category, ...noteParts] = rest;
      const amount = parseFloat(amountStr);
      const note = noteParts.join(' ');
      if (isNaN(amount) || !category) return printHelp();
      const id = addExpense(db, { amount, category, note });
      save(db);
      console.log('added', id);
      break;
    }
    case 'list': {
      const [month] = rest;
      const items = listExpenses(db, { month });
      for (const e of items) console.log(`${e.at} ${e.category} - $${e.amount} ${e.note}`);
      break;
    }
    case 'envelope': {
      const [category, amountStr] = rest;
      const amount = parseFloat(amountStr);
      if (!category || isNaN(amount)) return printHelp();
      setEnvelope(db, category, amount);
      save(db);
      console.log('envelope set', category, amount);
      break;
    }
    case 'report': {
      const [month] = rest;
      if (!month) return printHelp();
      const rep = envelopeReport(db, month);
      for (const r of rep) console.log(`${r.category}: budget ${r.budget}, spent ${r.spent}, remaining ${r.remaining}`);
      break;
    }
    default:
      printHelp();
  }
}

main(process.argv);

