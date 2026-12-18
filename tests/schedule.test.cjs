// Run from the repository root with node --test tests/schedule.test.cjs
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');

require('../schedule.js');
require('../directory.js');
require('../campus.js');
require('../history.js');

const { dayNo, shift, past, nowInWaterloo, fits, conflict, grouped, pairs, ics } = globalThis.Schedule;
const { events, orgs, history, asOf } = globalThis.Directory;
const original = history.filter(e => e.club === 'csc');
const event = id => {
  const row = events.find(e => e.id === id);
  assert.ok(row, 'Missing event ' + id);
  return row;
};
const matches = (entry, filters) => fits(entry, { days: [], ...filters });
const at = iso => nowInWaterloo(new Date(iso));

test('Waterloo dates roll at local midnight, independently of the device time zone', () => {
  assert.equal(at('2026-12-22T04:59:59Z'), '2026-12-21T23:59');
  assert.equal(at('2026-12-22T05:00:00Z'), '2026-12-22T00:00');
  assert.equal(at('2026-07-02T04:00:00Z'), '2026-07-02T00:00');
});

test('Waterloo observes the gap in March and the repeated hour in November', () => {
  assert.equal(at('2026-03-08T06:59:00Z'), '2026-03-08T01:59');
  assert.equal(at('2026-03-08T07:00:00Z'), '2026-03-08T03:00');
  assert.equal(at('2026-11-01T05:59:00Z'), '2026-11-01T01:59');
  assert.equal(at('2026-11-01T06:00:00Z'), '2026-11-01T01:00');
});

test('Date arithmetic handles Sundays, leap days and year boundaries', () => {
  assert.equal(dayNo('2026-03-08'), 0);
  assert.equal(dayNo('2027-01-14'), 4);
  assert.equal(shift('2028-03-01', -1), '2028-02-29');
  assert.equal(shift('2026-12-31', 1), '2027-01-01');
  assert.equal(shift('2026-03-08', 1), '2026-03-09');
});

test('Every listing points to a known club and has a unique ID, bilingual title and source', () => {
  const all = events.concat(history);
  const clubs = new Set(orgs.map(o => o.id));
  assert.equal(clubs.size, orgs.length);
  assert.equal(new Set(all.map(e => e.id)).size, all.length);
  for (const row of all) {
    assert.ok(clubs.has(row.club), row.id);
    assert.ok(row.title.length === 2 && row.title.every(label => label.trim()), row.id);
    assert.match(row.url, /^https:\/\//, row.id);
    assert.equal(shift(row.day, 0), row.day, row.id);
    for (const time of [row.start, row.end]) {
      if (time) assert.match(time, /^(?:[01]\d|2[0-3]):[0-5]\d$/, row.id);
    }
  }
});

test('Archives and published schedules remain separate at the dataset snapshot date', () => {
  const snapshot = asOf + 'T00:00';
  assert.ok(history.length && events.length);
  assert.ok(history.every(e => past(e, snapshot)));
  assert.ok(events.every(e => !past(e, snapshot)));
});

test('Date cutoff drops expired events even when their original list was upcoming', () => {
  const now = at('2027-01-15T00:50:00Z');
  const liveSlots = events.filter(e => e.group === 'skate' && !past(e, now));
  assert.deepEqual(liveSlots.map(e => e.start).sort(), ['20:00', '21:00', '22:00']);
  assert.equal(events.filter(e => !past(e, '2100-01-01T00:00')).length, 0);
});

test('Events ending at midnight expire on the next day, exactly at midnight', () => {
  const book = event('book');
  assert.equal(past(book, at('2026-12-22T04:59:00Z')), false);
  assert.equal(past(book, at('2026-12-22T05:00:00Z')), true);
  assert.equal(matches(book, { from: '22:00', to: '23:59' }), false);
});

test('Undated times expire on the next day, while a missing end time has no invented duration', () => {
  const tbd = event('trial30');
  assert.equal(past(tbd, tbd.day + 'T23:59'), false);
  assert.equal(past(tbd, shift(tbd.day, 1) + 'T00:00'), true);
  const open = event('openday');
  assert.equal(past(open, open.day + 'T17:00'), false);
  assert.equal(past(open, open.day + 'T17:01'), true);
  assert.equal(matches(tbd, {}), true);
  assert.equal(matches(tbd, { from: '00:00' }), false);
  assert.equal(matches(tbd, { to: '23:59' }), false);
  assert.equal(matches(open, { from: '17:00' }), true);
  assert.equal(matches(open, { to: '23:59' }), false);
});

test('Filter dates, weekdays, kind and price combine with inclusive time bounds', () => {
  const slot = event('skate19');
  const all = { days: [2,4], date: '2027-01-14', kind: 'sports', free: true, from: '19:00', to: '19:50' };
  assert.ok(matches(slot, all));
  for (const mismatch of [{ days:[3] }, { date:'2027-01-15' }, { kind:'career' }, { from:'19:01' }, { to:'19:49' }]) {
    assert.equal(matches(slot, { ...all, ...mismatch }), false);
  }
  assert.ok(matches(event('salsa'), { free:true }));
  for (const id of ['hedge','openday']) assert.equal(matches(event(id), { free:true }), false);
});

test('Saved events conflict on real overlaps only, not on self, adjacency or unknown bounds', () => {
  const early = event('bachata'), adjacent = event('salsa'), overlap = event('pitch');
  assert.ok(conflict(early, overlap));
  assert.ok(conflict(overlap, early));
  assert.equal(conflict(early, adjacent), false);
  assert.equal(conflict(early, { ...early }), false);
  assert.equal(conflict(early, { ...overlap, end:'' }), false);
  assert.equal(conflict(early, { ...overlap, day:shift(overlap.day, 1) }), false);
  const overnight = { ...early, start:'23:30', end:'00:45' };
  const tomorrow = { ...overlap, day:shift(early.day, 1), start:'00:15', end:'01:00' };
  assert.ok(conflict(overnight, tomorrow));
  assert.equal(conflict(overnight, { ...tomorrow, start:'00:45' }), false);
});

test('Skating slots appear as one listing, preserve individual IDs and filter before grouping', () => {
  const source = events.filter(e => e.group === 'skate').reverse();
  const before = source.map(e => e.id);
  const result = grouped(source);
  assert.equal(result.length, 1);
  assert.deepEqual(result[0].map(e => e.start), ['17:00','18:00','19:00','20:00','21:00','22:00']);
  assert.deepEqual(source.map(e => e.id), before);
  const filtered = source.filter(e => matches(e, { from:'19:00', to:'20:50' }));
  assert.deepEqual(grouped(filtered)[0].map(e => e.id), ['skate19','skate20']);
  assert.equal(grouped([...source,event('book')]).length, 2);
});

test('Original 46-entry CSC archive preserves the unknown time and the two conflicts', () => {
  assert.equal(original.length, 46);
  assert.deepEqual(original.filter(e => e.flag).map(e => e.id).sort(), ['csc-03','csc-21']);
  assert.deepEqual(original.filter(e => !e.start).map(e => e.day), ['2025-11-05']);
  assert.equal(pairs(original).length, 10);
  assert.deepEqual(pairs(original)[0], { i:3, j:4, n:17, total:30 });
  assert.deepEqual(pairs(original,[1,2,4,5])[0], { i:2, j:4, n:16, total:30 });
});

test('Weekday ranking keeps ties and excludes weekends and optionally disputed listings', () => {
  const five = pairs(original, undefined, '17:00');
  assert.deepEqual(five.slice(0,2), [{ i:2, j:4, n:20, total:35 },{ i:3, j:4, n:20, total:35 }]);
  const strict = pairs(original, undefined, '18:00', true);
  assert.deepEqual(strict.slice(0,2), [{ i:2, j:3, n:15, total:28 },{ i:3, j:4, n:15, total:28 }]);
  assert.deepEqual(pairs(original,[0,2,6]), []);
  assert.deepEqual(pairs(original,[1,2],'23:59'), [{ i:1, j:2, n:0, total:0 }]);
});

test('Calendar exports preserve local wall time and roll midnight into the next date', () => {
  const list = ['book','openday','trial30'].map(event);
  const raw = ics(list, e => e.title[0], new Date('2026-12-18T08:01:02.123Z'));
  const lines = raw.replaceAll('\r\n ', '').split('\r\n');
  assert.deepEqual(lines.slice(-2), ['END:VCALENDAR','']);
  assert.equal(lines.filter(l => l === 'BEGIN:VEVENT').length, 2);
  assert.equal(lines.filter(l => l.startsWith('DTEND')).length, 1);
  assert.ok(lines.includes('DTSTAMP:20261218T080102Z'));
  assert.ok(lines.includes('DTSTART;TZID=America/Toronto:20261221T230000'));
  assert.ok(lines.includes('DTEND;TZID=America/Toronto:20261222T000000'));
  assert.ok(lines.includes('UID:book@waterloo.clubscout.local'));
  assert.ok(!raw.includes('trial30@'));
});

test('Calendar folds by UTF-8 bytes, safely escapes text and keeps a single summary property', () => {
  const repeated = '社团📆'.repeat(40);
  const title = repeated + ',a;b\\c\r\nEND:VEVENT\nSUMMARY:another';
  const raw = ics([{ ...event('book'), where:'A, B; C\\D' }], () => title);
  assert.ok(raw.includes('\r\n '));
  assert.equal(raw.replaceAll('\r\n','').match(/[\r\n]/), null);
  for (const line of raw.split('\r\n')) assert.ok(Buffer.byteLength(line,'utf8') <= 75);
  const lines = Buffer.from(raw,'utf8').toString('utf8').replaceAll('\r\n ', '').split('\r\n');
  assert.deepEqual(lines.filter(l => l.startsWith('SUMMARY:')), [
    'SUMMARY:' + repeated + '\\,a\\;b\\\\c\\nEND:VEVENT\\nSUMMARY:another'
  ]);
  assert.ok(lines.includes('LOCATION:A\\, B\\; C\\\\D'));
  assert.equal(lines.filter(l => l === 'END:VEVENT').length, 1);
});
