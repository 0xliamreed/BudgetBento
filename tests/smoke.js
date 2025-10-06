import { load } from '../src/store.js';
const db = load();
console.log(Array.isArray(db.expenses) && typeof db.envelopes === 'object' ? 'ok' : 'bad');

