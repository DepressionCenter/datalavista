/* ============================================================
This file is part of DataLaVista™
data.test.cjs: Unit tests for column names and chart queries.
Author(s): Gabriel Mongefranco.
Created: 2026-10-27
Last Modified: 2026-12-30
Summary: Checks the column renaming that keeps tables queryable and the SQL built for conditioned chart series.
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

// Values from the sandbox have their own Object and Array types, so compare plain copies
const plain = value => JSON.parse(JSON.stringify(value));

// Column names that contain ] or ' stop AlaSQL from querying the table, so they are renamed on load
test('columns named with brackets or apostrophes are renamed, and other columns keep their names', () => {
  const result = loadSource()('CyberdynePipeline').makeColumnNamesQueryable({
    tableName: 'Weights',
    fields: [
      { internalName: 'Weight [kg]', alias: 'WeightKg' },
      { internalName: "Participant's Group", alias: 'ParticipantsGroup' },
      { internalName: 'constructor', alias: 'Constructor' },
    ],
    data: [{ 'Weight [kg]': 70, "Participant's Group": 'G1', constructor: 'c1' }],
  });
  assert.deepEqual(plain(result.fields.map(f => f.internalName)), ['Weight (kg)', 'Participant_s Group', 'constructor']);
  assert.deepEqual(plain(result.data), [{ 'Weight (kg)': 70, 'Participant_s Group': 'G1', constructor: 'c1' }]);
});

test('a renamed column never replaces a column that appears only in later rows', () => {
  const result = loadSource()('CyberdynePipeline').makeColumnNamesQueryable({
    tableName: 'Weights',
    fields: [{ internalName: 'Weight [kg]', alias: 'WeightKg' }],
    data: [{ 'Weight [kg]': 10 }, { 'Weight [kg]': 20, 'Weight (kg)': 999 }],
  });
  assert.deepEqual(plain(result.data), [{ 'Weight (kg)_2': 10 }, { 'Weight (kg)_2': 20, 'Weight (kg)': 999 }]);
});

test('foreign keys follow renamed columns', () => {
  const result = loadSource()('CyberdynePipeline').makeColumnNamesQueryable({
    tables: [
      { tableName: 'Visits', metadata: { internalTableName: 'Visits' }, fields: [{ internalName: "Owner's Id", alias: 'OwnersId' }], data: [{ "Owner's Id": 1 }] },
      { tableName: 'Owners', metadata: { internalTableName: 'Owners' }, fields: [{ internalName: 'id', alias: 'Id' }], data: [{ id: 1 }] },
    ],
    foreignKeys: [{ fromTable: 'Visits', fromCol: "Owner's Id", toTable: 'Owners', toCol: 'id' }],
  });
  assert.deepEqual(plain(result.foreignKeys), [{ fromTable: 'Visits', fromCol: 'Owner_s Id', toTable: 'Owners', toCol: 'id' }]);
});

// A SUM series with conditions adds up the field over matching rows; the Count field counts them
test('conditioned SUM and Count series build the right SQL', () => {
  // Stands in for the query results the chart reads from
  const alasql = () => [{ Grp: 'x', Status: 'Active', Budget: 100 }];
  alasql.tables = { dlv_results: {} };
  const active = [{ field: 'Status', op: '=', value: 'Active' }];
  const { sql } = loadSource({ alasql })('buildWidgetSQL')({
    id: 'w1', type: 'bar', dimensions: ['Grp'], seriesProps: [
      { field: 'Budget', agg: 'SUM', conditions: active },
      { field: '__dlv_count__', agg: '', conditions: active },
      { field: 'Budget', agg: 'SUM', conditions: [] },
    ],
  });
  assert.match(sql, /SUM\(CASE WHEN \[Status\] = 'Active' THEN \[Budget\] ELSE 0 END\)/);
  assert.match(sql, /SUM\(CASE WHEN \[Status\] = 'Active' THEN 1 ELSE 0 END\)/);
  assert.match(sql, /SUM\(\[Budget\]\)/);
  assert.match(sql, /FROM \[dlv_results\] GROUP BY \[Grp\]/);
});

// Run the query builder's SQL against the copy of AlaSQL shipped with the app.
function joinFixture(left, right) {
  const alasql = require('../src/lib/alasql.min.js');
  const get = loadSource({ alasql, Date });
  get('setupAlaSQL')();
  const db = new alasql.Database();
  db.exec('CREATE TABLE [Visits]');
  db.exec('CREATE TABLE [Readings]');
  db.tables.Visits.data = left;
  db.tables.Readings.data = right;
  const state = get('DataLaVistaState');
  const pairs = [
    { fromKey: 'pid', toKey: 'subject' },
    { fromKey: 'slot', toKey: 'minuteNo' },
    { fromKey: 'site', toKey: 'location' },
  ];
  function build(type, count, keysConj = 'AND') {
    state.advancedQB = {
      nodes: {
        a: { tableName: 'Visits', selectedFields: ['visitId'] },
        b: { tableName: 'Readings', selectedFields: ['readingId'] },
      },
      nodeAliases: { a: 'v', b: 'r' },
      joins: [{ type, fromNode: 'a', toNode: 'b', keys: pairs.slice(0, count), keysConj }],
    };
    get('rebuildAdvancedSQL')();
    return state.sql;
  }
  return { build, run: sql => db.exec(get('preprocessSQL')(sql)) };
}

test('multi-column joins preserve duplicate matches, missing rows, types and key boundaries', () => {
  const shared = { id: 1 };
  const { build, run } = joinFixture([
    { visitId: 1, pid: 1, slot: 'am', site: 'East' },
    { visitId: 2, pid: null, slot: 'am', site: 'East' },
    { visitId: 3, pid: 'a\u0001string:b', slot: 'c', site: 'West' },
    { visitId: 4, pid: "O'Brien", site: 'West' },
    { visitId: 5, pid: shared, slot: 'am', site: 'West' },
  ], [
    { readingId: 10, subject: 1, minuteNo: 'am', location: 'East' },
    { readingId: 11, subject: 1, minuteNo: 'am', location: 'West' },
    { readingId: 12, subject: '1', minuteNo: 'am', location: 'East' },
    { readingId: 13, subject: null, minuteNo: 'am', location: 'East' },
    { readingId: 14, subject: 'a', minuteNo: 'b\u0001string:c', location: 'West' },
    { readingId: 15, subject: "O'Brien", location: 'West' },
    { readingId: 16, subject: shared, minuteNo: 'am', location: 'West' },
    { readingId: 17, subject: { id: 1 }, minuteNo: 'am', location: 'West' },
  ]);
  for (const type of ['INNER', 'LEFT', 'RIGHT']) {
    for (const count of [2, 3]) {
      const sql = build(type, count);
      assert.match(sql, /ON DLV_KEY\(/);
      const oldCondition = '[v].[pid] = [r].[subject] AND [v].[slot] = [r].[minuteNo]' +
        (count === 3 ? ' AND [v].[site] = [r].[location]' : '');
      const saved = sql.replace(/ON .+/, 'ON ' + oldCondition);
      assert.deepEqual(run(sql), run(saved));
    }
  }
  assert.ok(build('LEFT', 1).includes('ON [v].[pid] = [r].[subject]\n'));
  assert.ok(build('INNER', 2, 'OR').includes('ON [v].[pid] = [r].[subject] OR [v].[slot] = [r].[minuteNo]'));
});

test('date keys match by time, without matching numbers or invalid dates', () => {
  const { build, run } = joinFixture([
    { visitId: 1, pid: 'A', slot: new Date(0) },
    { visitId: 2, pid: 'A', slot: new Date(NaN) },
  ], [
    { readingId: 10, subject: 'A', minuteNo: new Date(0) },
    { readingId: 11, subject: 'A', minuteNo: 0 },
    { readingId: 12, subject: 'A', minuteNo: new Date(1) },
    { readingId: 13, subject: 'A', minuteNo: new Date(NaN) },
  ]);
  assert.deepEqual(run(build('INNER', 2)), [{ visitId: 1, readingId: 10 }]);
});
