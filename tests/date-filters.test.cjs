/* ============================================================
This file is part of DataLaVista™
date-filters.test.cjs: Unit tests for relative date filters.
Author(s): Prince38901.
Created: 2026-12-28
Last Modified: 2026-12-28
Summary: Checks that date filters use half-open ranges so the last day of a period is included on date-time columns.
Notes: See README file for documentation and full license information.
Website: https://github.com/DepressionCenter/datalavista

Copyright © 2026 The Regents of the University of Michigan

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU General Public License as published by
the Free Software Foundation, either version 3 of the License, or (at your option) any later version.
This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU General Public License for more details.
You should have received a copy of the GNU General Public License along
with this program. If not, see <https://www.gnu.org/licenses/>.
================================================================ */

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { loadSource } = require('./load-source.cjs');

const get = loadSource();
const dateMacroToSQL = get('dateMacroToSQL');

const OPS = [
  'THIS_YEAR', 'LAST_YEAR', 'THIS_FISCAL', 'LAST_FISCAL',
  'THIS_ACADEMIC', 'LAST_ACADEMIC', 'THIS_MONTH', 'LAST_MONTH',
  'THIS_WEEK', 'LAST_WEEK', 'THIS_BIZ_WEEK', 'LAST_BIZ_WEEK',
  'TODAY', 'PAST_X_DAYS', 'PAST_X_MONTHS', 'PAST_X_YEARS', 'PAST_X_FISCAL',
];

function bounds(op, value) {
  const sql = dateMacroToSQL(op, value, '[c]');
  const match = /^\[c\] >= '(\d{4}-\d{2}-\d{2})' AND \[c\] < '(\d{4}-\d{2}-\d{2})'$/.exec(sql);
  assert.ok(match, `${op} should use a half-open range, got: ${sql}`);
  return { start: match[1], end: match[2] };
}

function shiftDay(day, delta) {
  const [y, m, d] = day.split('-').map(Number);
  const date = new Date(y, m - 1, d + delta);
  const pad = n => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

// The generated condition compares text, as AlaSQL does for these columns.
const passes = ({ start, end }, value) => value >= start && value < end;

for (const op of OPS) {
  test(`${op} includes the last day on a date-time column`, () => {
    const range = bounds(op, 7);
    const lastDay = shiftDay(range.end, -1);
    assert.ok(passes(range, `${range.start} 00:00:00`), 'first day, midnight');
    assert.ok(passes(range, `${lastDay} 00:00:00`), 'last day, midnight');
    assert.ok(passes(range, `${lastDay} 23:59:59`), 'last day, end of day');
    assert.ok(passes(range, lastDay), 'last day, date-only value');
    assert.ok(!passes(range, `${shiftDay(range.start, -1)} 23:59:59`), 'day before the period');
    assert.ok(!passes(range, `${range.end} 00:00:00`), 'day after the period');
    assert.ok(!passes(range, range.end), 'day after the period, date-only value');
  });
}

test('TODAY ends at a real tomorrow, even at a month end', () => {
  const { start, end } = bounds('TODAY');
  assert.equal(end, shiftDay(start, 1));
});

test('THIS_MONTH ends on the first day of next month', () => {
  const { start, end } = bounds('THIS_MONTH');
  assert.ok(start.endsWith('-01'));
  assert.ok(end.endsWith('-01'));
  assert.ok(end > start);
});

test('fiscal filters honour a January fiscal start month', () => {
  const state = get('DataLaVistaState');
  const before = state.FiscalYearStartMonth;
  try {
    state.FiscalYearStartMonth = 1;
    const { start, end } = bounds('THIS_FISCAL');
    assert.ok(start.endsWith('-01-01'), `start ${start}`);
    assert.ok(end.endsWith('-01-01'), `end ${end}`);
  } finally {
    state.FiscalYearStartMonth = before;
  }
});
