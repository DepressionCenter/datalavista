/* ============================================================
This file is part of DataLaVista™
10-constants.js: Constants, state object, and core DataLaVista objects.
Author(s): Gabriel Mongefranco; Jeremy Gluskin; Shelley Boa.
Created: 2026-03-24
Last Modified: 2026-12-30
Summary: Constants, state object, and core DataLaVista objects.
Notes: See README file for documentation and full license information.
Website: https://github.com/DepressionCenter/datalavista

Copyright (c) 2026 The Regents of the University of Michigan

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

/* ============================================================
    Data La Vista Core
    [I'll be backbone...]
  =============================================================== */
const DataLaVistaCore = {
  /* ===== CONSTANTS ===== */

  // Data Source icons (The origin or infrastructure hosting the data)
  DATA_SOURCE_ICONS: {
    sharepoint:  { icon: '☁️',  title: 'SharePoint Site' }, // Applies to lists, document libraries and files stored in SP/OneDrive
    database:         { icon: '🛢️', title: 'Database' },
    api:         { icon: '⇄',   title: 'API' },
    remote_file: { icon: '☁︎',  title: 'Remote File' }, // Non-SP remote files. Append \uFE0E if OS tries to force it to an emoji
    file_upload:      { icon: '💾',  title: 'File Upload' },
    default:     { icon: '🧊',  title: 'Data Source' }
  },

  // Table/source type icons — SharePoint has sub-keys (list vs library); others are flat.
  // TODO: Add file extension arrays to use in file picker
  TABLE_SOURCE_ICONS: {
    sharepoint: {
      list:    { icon: '📋', title: 'SharePoint List' },
      library: { icon: '📁', title: 'Document Library' }
    },
    json:    { icon: '📚', title: 'JSON' },
    csv:     { icon: '📄', title: 'CSV Spreadsheet' },
    excel:   { icon: '📗', title: 'Excel Spreadsheet' },
    default: { icon: '⏹️', title: 'Table' }
  },

  // Queries and views
  QUERY_ICONS: {
    view:          { icon: '🪟', title: 'Data View', desc: 'Table wrapper with expanded fields' },
    query_results: { icon: '✨',  title: 'Query Results', desc: 'Query results after user transformations' },
    filtered_results: { icon: '⇶', title: 'Filtered Results', desc: 'Query results with global filters applied' }
  },

  // Field type icons for display in field lists, query builder, etc.
  FIELD_TYPE_ICONS: {
    'text':         { icon: '📝', cls: 'type-text' },      // data shown as text
    'number':       { icon: '＃', cls: 'type-number' },   // data shown as numbers
    'date':         { icon: '📅', cls: 'type-date' },      // data shown as date
    'datetime':     { icon: '🕒', cls: 'type-date' },      // data shown as datetime
    'boolean':      { icon: '✅', cls: 'type-bool' },      // data shown as true/false
    'url':          { icon: '🌐', cls: 'type-url' },       // data shown as text or hyperlink
    'user':         { icon: '👤', cls: 'type-user' },      // SP single user/person
    'user-multi':   { icon: '👥', cls: 'type-user' },      // SP multi user/person
    'lookup':       { icon: '🔍', cls: 'type-lookup' },    // SP single lookup / single taxonomy
    'lookup-multi': { icon: '🔍', cls: 'type-lookup' },    // SP multi lookup / multi taxonomy / choice-multi
    'object':       { icon: '🗂️', cls: 'type-object' },    // single generic object
    'object-multi': { icon: '🗃️', cls: 'type-object' },  // array of objects (non-SharePoint)
    'array':        { icon: '☷', cls: 'type-array' },     // array of primitives    
    'default':      { icon: '❔', cls: 'type-text' }       // unknown/unclassified
  },

  DD_CATEGORIES: ['Data Source', 'Table', 'Query', 'View', 'Calculation', 'Transformation', 'Field', 'Widget', 'Dashboard'],

  DASHBOARD_TYPES: {
    datalavista: { icon: '📊', title: 'DataLaVista' },
    powerbi:     { icon: '📊', title: 'Power BI' },
    looker:      { icon: '📊', title: 'Looker' },
    tableau:     { icon: '📊', title: 'Tableau' },
    other:       { icon: '📊', title: 'Other' }
  },

  ALASQL_KEYWORDS: [
  'ATTACH', 'DETACH', 'SHOW', 'TABLES', 'DATABASES', 'FROM', 'SELECT', 'WHERE',
  'GROUP', 'BY', 'ORDER', 'HAVING', 'LIMIT', 'OFFSET', 'JOIN', 'LEFT', 'RIGHT',
  'INNER', 'OUTER', 'FULL', 'CROSS', 'ON', 'AS', 'DISTINCT', 'ALL', 'UNION',
  'INTERSECT', 'EXCEPT', 'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE',
  'CREATE', 'TABLE', 'DROP', 'ALTER', 'ADD', 'COLUMN', 'INDEX', 'VIEW', 'IF',
  'EXISTS', 'NOT', 'AND', 'OR', 'IN', 'IS', 'NULL', 'LIKE', 'BETWEEN', 'CASE',
  'WHEN', 'THEN', 'ELSE', 'END', 'CAST', 'CONVERT', 'TOP', 'WITH', 'ROLLUP',
  'CUBE', 'GROUPING', 'SETS', 'PIVOT', 'UNPIVOT', 'OVER', 'PARTITION', 'ROWS',
  'RANGE', 'PRECEDING', 'FOLLOWING', 'UNBOUNDED', 'CURRENT', 'ROW', 'FILTER',
  'WITHIN', 'RECURSIVE', 'LATERAL', 'APPLY', 'TABLESAMPLE', 'PERCENT',
  'TIES', 'FETCH', 'FIRST', 'NEXT', 'ONLY', 'ROWS', 'ONLY', 'SKIP', 'ARRAY',
  'MATRIX', 'OF', 'STRING', 'NUMBER', 'DATE', 'BOOLEAN', 'OBJECT', 'SEARCH',
  'REPLACE', 'REMOVE', 'RENAME', 'MODIFY', 'REINDEX', 'TRUNCATE', 'BEGIN',
  'COMMIT', 'ROLLBACK', 'TRANSACTION', 'SAVEPOINT', 'RELEASE',
  'DLV_ARRAY_MATCH', 'DLV_ARRAY_EMPTY', 'DLV_ARRAY_EXTRACT_ELEMENT', 'DLV_ARRAY_INCLUDES', 'COUNT_LOOKUP_VALUES',
  'DLV_JOIN', 'DLV_LOOKUP', 'DLV_UNNEST_LOOKUP', 'DLV_KEY', 'DLV_KEYS', 'DLV_DROP', 'DLV_DISPLAY', 'DLV_IDS',
  'DLV_EMAIL', 'DLV_EMAILS', 'DLV_PICTURE_URL', 'DLV_NORMALIZE_DATE',
  'DLV_TAX_LABELS', 'DLV_TAX_IDS', 'DLV_PARSE_BOOL', 'DLV_PARSE_DATE',
  'MEDIAN', 'MODE', 'STDEV', 'VAR', 'CV',
  'DLV_PERCENTILE_5', 'DLV_PERCENTILE_10', 'DLV_PERCENTILE_25', 'DLV_PERCENTILE_50',
  'DLV_PERCENTILE_75', 'DLV_PERCENTILE_90', 'DLV_PERCENTILE_95', 'DLV_IQR',
  'DLV_ARR_PERCENTILE_5', 'DLV_ARR_PERCENTILE_10', 'DLV_ARR_PERCENTILE_25', 'DLV_ARR_PERCENTILE_50',
  'DLV_ARR_PERCENTILE_75', 'DLV_ARR_PERCENTILE_90', 'DLV_ARR_PERCENTILE_95', 'DLV_ARR_IQR',
  'DLV_MERGE_LIST', 'DLV_MERGE_COUNT_DISTINCT', 'DLV_MERGE_MEDIAN', 'DLV_MERGE_MODE'
],

// Base Filter Conditions
QB_OPS: [
{ val: '=', label: '= equals' },
{ val: '!=', label: '≠ not equals' },
{ val: '>', label: '> greater than' },
{ val: '<', label: '< less than' },
{ val: '>=', label: '≥ greater or equal' },
{ val: '<=', label: '≤ less or equal' },
{ val: 'LIKE', label: '~ contains' },
{ val: 'NULL', label: '∅ is blank' },
{ val: 'NOTNULL', label: '✓ is not blank' },
],

// Additional filter options, applicable only to date data types
DATE_MACRO_OPS: [
{ val: 'TODAY', label: '= ☀️ Today', hasInput: false },
{ val: 'THIS_WEEK', label: '= 📆 This Week', hasInput: false },
{ val: 'LAST_WEEK', label: '= 📆 Last Week', hasInput: false },
{ val: 'THIS_BIZ_WEEK', label: '= 👩🏾‍💼 This Business Week', hasInput: false },
{ val: 'LAST_BIZ_WEEK', label: '= 👨🏻‍💼 Last Businss Week', hasInput: false },
{ val: 'THIS_MONTH', label: '= 📅 This Month', hasInput: false },
{ val: 'LAST_MONTH', label: '= 📅 Last Month', hasInput: false },
{ val: 'THIS_YEAR', label: '= 🎂 This Year', hasInput: false },
{ val: 'LAST_YEAR', label: '= 🎂 Last Year', hasInput: false },
{ val: 'THIS_FISCAL', label: '= 📒 This Fiscal Year', hasInput: false },
{ val: 'LAST_FISCAL', label: '= 📒 Last Fiscal Year', hasInput: false },
{ val: 'THIS_ACADEMIC', label: '= 🎓 This Academic Year', hasInput: false },
{ val: 'LAST_ACADEMIC', label: '= 🎓 Last Academic Year', hasInput: false },
{ val: 'PAST_X_DAYS', label: '= ⏳☀️ Past X Days', hasInput: true },
{ val: 'PAST_X_MONTHS', label: '= ⏳📅 Past X Months', hasInput: true },
{ val: 'PAST_X_YEARS', label: '= ⏳🎂 Past X Years', hasInput: true },
{ val: 'PAST_X_FISCAL', label: '= ⏳📒 Past X Fiscal years', hasInput: true }
],

  // Work around for Set lookup since DATE_MACRO_OPS is an array of objects
  DATE_MACRO_VALS: new Set([
    'TODAY',
    'THIS_WEEK',
    'LAST_WEEK',
    'THIS_BIZ_WEEK',
    'LAST_BIZ_WEEK',
    'THIS_MONTH',
    'LAST_MONTH',
    'THIS_YEAR',
    'LAST_YEAR',
    'THIS_FISCAL',
    'LAST_FISCAL',
    'THIS_ACADEMIC',
    'LAST_ACADEMIC',
    'PAST_X_DAYS',
    'PAST_X_MONTHS',
    'PAST_X_YEARS',
    'PAST_X_FISCAL'
  ]),

// Fields to skip when auto-detecting field types and relationships in SharePoint lists/libraries and JSON,
// as they are typically non-informative for visualization and can cause noise in type/relationship
// inference due to their special formats and values.
SKIP_FIELDS: new Set([
  "_ColorTag",
  "_ComplianceFlags",
  "_ComplianceTag",
  "_ComplianceTagUserId",
  "_ComplianceTagWrittenTime",
  "_IsRecord",
  "_LabelAppliedBy",
  "_LabelSetting",
  "_Level",
  "_ModerationComments",
  "_ModerationStatus",
  "_SysFlow",
  "_SysProfile",
  "_SysVersion",
  "_UIVersionString",
  "AccessPolicy",
  "AppAuthor",
  "AppEditor",
  "Author@odata.navigationLinkUrl",
  "CheckedOutUser",
  "CheckedOutUserId",
  "CheckoutUser",
  "CheckoutUserId",
  "ColorTag",
  "ComplianceAssetId",
  "ContentType",
  "ContentVersion",
  "Created_x0020_Date",
  "DocIcon",
  "Edit",
  "Editor@odata.navigationLinkUrl",
  "FSObjType",
  "FolderChildCount",
  "GUID",
  "HTML_x0020_File_x0020_Type",
  "ImageTags",
  "InstanceID",
  "IsCheckedoutToLocal",
  "IsCurrentVersion",
  "ItemChildCount",
  "Last_x0020_Modified",
  "MediaServiceImageTags",
  "MediaServiceLocation",
  "MetaInfo",
  "NoExecute",
  "OData__SysFlow",
  "OData__SysProfile",
  "OData__SysVersion",
  "Order",
  "OriginatorId",
  "ParentLeafName",
  "ParentUniqueId",
  "ParentVersionString",
  "ProgId",
  "ScopeId",
  "SortBehavior",
  "SourceNameConvertedDocument",
  "SourceNameConvertedDocumentId",
  "Source Version (Converted Document)",
  "SyncClientId",
  "TemplateUrl",
  "UIVersionString",
  "UniqueId",
  "WorkflowInstanceID",
  "WorkflowVersion",
  "odata.editLink",
  "odata.etag",
  "odata.id",
  "odata.link",
  "odata.navigationLinkUrl",
  "odata.type",
  "xd_ProgID",
  "xd_Signature"
]),

  // Widget types — single source of truth.
  // category: 'builtin'=non-chart | 'echarts'=standard ECharts | 'echarts-custom'=ECharts custom series | 'custom'=fully custom render
  // usesECharts:       renders via echarts.init()
  // supportsDataset:   uses ECharts dataset+encode pattern (false for echarts-custom — their series don't support it)
  // supportsInteraction: participates in cross-filter / cross-highlight
  // optionBuilder:     fn name string, listed in _dlvOptionBuilders in 60-design.js → returns full ECharts option object (overrides generic dataset path)
  // seriesBuilder:     fn name string → returns partial series config merged into generic series object
  // sqlBuilder:        fn name string → returns { sql, fromSrc } (overrides standard buildWidgetSQL path)
  // htmlRenderer:      fn name string → returns HTML string (for category:'custom' non-ECharts types)
  // dimensionLabels:   labels for each dimension slot shown in properties panel
  // seriesLabel:       label for the series/Y-fields section in properties panel
  WIDGET_TYPES: [
    { id: 'table',        label: 'Table',               icon: '▦',  category: 'builtin',       defaultTitle: 'Data Table',          usesECharts: false, supportsDataset: false, supportsInteraction: true,  optionBuilder: null,                  seriesBuilder: null,               sqlBuilder: null,               htmlRenderer: null, dimensionLabels: [],          seriesLabel: 'Columns'    },
    { id: 'bar',          label: 'Bar',                 icon: '▮',  category: 'echarts',        defaultTitle: 'Bar Chart',           usesECharts: true,  supportsDataset: true,  supportsInteraction: true,  optionBuilder: null,                  seriesBuilder: null,               sqlBuilder: null,               htmlRenderer: null, dimensionLabels: ['X Axis'], seriesLabel: 'Y Values'   },
    { id: 'line',         label: 'Line',                icon: '∿',  category: 'echarts',        defaultTitle: 'Line Chart',          usesECharts: true,  supportsDataset: true,  supportsInteraction: true,  optionBuilder: null,                  seriesBuilder: null,               sqlBuilder: null,               htmlRenderer: null, dimensionLabels: ['X Axis'], seriesLabel: 'Y Values'   },
    { id: 'pie',          label: 'Pie',                 icon: '◕',  category: 'echarts',        defaultTitle: 'Pie Chart',           usesECharts: true,  supportsDataset: true,  supportsInteraction: true,  optionBuilder: null,                  seriesBuilder: null,               sqlBuilder: null,               htmlRenderer: null, dimensionLabels: ['Label'],  seriesLabel: 'Values'     },
    { id: 'scatter',      label: 'Scatter',             icon: '⁙',  category: 'echarts',        defaultTitle: 'Scatter Plot',        usesECharts: true,  supportsDataset: true,  supportsInteraction: true,  optionBuilder: '_buildScatterOption', seriesBuilder: null,               sqlBuilder: null,               htmlRenderer: null, dimensionLabels: ['X Axis'], seriesLabel: 'Y Values'   },
    { id: 'violin',       label: 'Violin',              icon: '⧖',  category: 'echarts-custom', defaultTitle: 'Violin Plot',         usesECharts: true,  supportsDataset: false, supportsInteraction: false, optionBuilder: '_buildViolinOption',  seriesBuilder: null,               sqlBuilder: null,               htmlRenderer: null, dimensionLabels: ['Group'],  seriesLabel: 'Values'     },
    // { id: 'sleep_stages', label: 'Sleep Stages',        icon: '☾',  category: 'echarts-custom', defaultTitle: 'Sleep Stages',        usesECharts: true,  supportsDataset: false, supportsInteraction: false, optionBuilder: '_buildSleepStagesOption', seriesBuilder: null,            sqlBuilder: null,               htmlRenderer: null, dimensionLabels: ['Start'],  seriesLabel: 'Fields'     },
    // { id: 'agp_overlay',  label: 'Glucose Overlay',     icon: '≋',  category: 'echarts-custom', defaultTitle: 'Glucose Overlay',     usesECharts: true,  supportsDataset: false, supportsInteraction: false, optionBuilder: '_buildAgpOverlayOption', seriesBuilder: null,            sqlBuilder: '_buildAgpOverlaySql',  htmlRenderer: null, dimensionLabels: ['Datetime'], seriesLabel: 'Glucose Value' },
    // { id: 'agp_tir',      label: 'Time in Range',       icon: '▤',  category: 'echarts-custom', defaultTitle: 'Time in Range',       usesECharts: true,  supportsDataset: false, supportsInteraction: false, optionBuilder: '_buildAgpTirOption',  seriesBuilder: null,               sqlBuilder: '_buildAgpTirSql',      htmlRenderer: null, dimensionLabels: ['Datetime'], seriesLabel: 'Glucose Value' },
    { id: 'kpi',          label: 'KPI',                 icon: '★',  category: 'builtin',       defaultTitle: 'KPI',                 usesECharts: false, supportsDataset: false, supportsInteraction: false, optionBuilder: null,                  seriesBuilder: null,               sqlBuilder: null,               htmlRenderer: null, dimensionLabels: [],          seriesLabel: 'Metric'     },
    { id: 'text',         label: 'Text',                icon: 'T',   category: 'builtin',       defaultTitle: 'Text',                usesECharts: false, supportsDataset: false, supportsInteraction: false, optionBuilder: null,                  seriesBuilder: null,               sqlBuilder: null,               htmlRenderer: null, dimensionLabels: [],          seriesLabel: ''           },
    { id: 'placeholder',  label: 'Blank',               icon: '⬚',  category: 'builtin',       defaultTitle: '',                    usesECharts: false, supportsDataset: false, supportsInteraction: false, optionBuilder: null,                  seriesBuilder: null,               sqlBuilder: null,               htmlRenderer: null, dimensionLabels: [],          seriesLabel: ''           },
    { id: 'container',    label: 'Container',           icon: '⊟',  category: 'layout',        defaultTitle: 'Container',           usesECharts: false, supportsDataset: false, supportsInteraction: false, optionBuilder: null,                  seriesBuilder: null,               sqlBuilder: null,               htmlRenderer: null, dimensionLabels: [],          seriesLabel: ''           },
  ], // End WIDGET_TYPES

  // Computed from WIDGET_TYPES — no manual drift possible
  get ECHARTS_WIDGET_IDS()  { return new Set(this.WIDGET_TYPES.filter(t => t.usesECharts).map(t => t.id)); },
  get BUILTIN_CHART_IDS()   { return new Set(this.WIDGET_TYPES.filter(t => t.category === 'echarts').map(t => t.id)); },

  // Widget types where SELECT DISTINCT is applied when no aggregation is present
  DISTINCT_WIDGET_IDS: new Set(['table','bar','line','pie']),

  // Single source of truth for all aggregate type metadata.
  // label: full display name for dropdowns
  // icon: short symbol for pills / buttons
  // alias: SQL-safe PascalCase suffix appended to rollup column names (e.g. Contacts_Title_UniqueCount)
  // sqlFn: SQL function keyword emitted by aggToSQL() — preprocessSQL() transparently rewrites MIN/MAX → DLV_MIN/DLV_MAX
  // outputType: display type of the aggregate output, used for filter/sort panel display typing in rollup context
  // category: 'row' = GROUP BY aggregate | 'array' = operates on a single cell's array value (not valid in GROUP BY)
  AGG_META: {
    COUNT:          { label: 'COUNT',                            icon: '#',   alias: 'Count',       sqlFn: 'COUNT',               outputType: 'number', category: 'row'   },
    COUNT_DISTINCT: { label: 'COUNT DISTINCT',                   icon: '#*',  alias: 'UniqueCount',  sqlFn: 'COUNT_DISTINCT',       outputType: 'number', category: 'row'   },
    SUM:            { label: 'SUM',                              icon: '∑',   alias: 'Sum',          sqlFn: 'SUM',                 outputType: 'number', category: 'row'   },
    AVG:            { label: 'AVG',                              icon: 'x̄',   alias: 'Avg',          sqlFn: 'AVG',                 outputType: 'number', category: 'row'   },
    MIN:            { label: 'MIN',                              icon: '↓',   alias: 'Min',          sqlFn: 'MIN',                 outputType: 'number', category: 'row'   },
    MAX:            { label: 'MAX',                              icon: '↑',   alias: 'Max',          sqlFn: 'MAX',                 outputType: 'number', category: 'row'   },
    MEDIAN:         { label: 'MEDIAN',                           icon: 'med', alias: 'Median',       sqlFn: 'MEDIAN',              outputType: 'number', category: 'row'   },
    MODE:           { label: 'MODE',                             icon: 'Mo',  alias: 'Mode',         sqlFn: 'MODE',                outputType: 'text',   category: 'row'   },
    STDEV:          { label: 'STD DEV',                          icon: 'σ',   alias: 'StdDev',       sqlFn: 'STDEV',               outputType: 'number', category: 'row'   },
    VAR:            { label: 'VARIANCE',                         icon: 'σ²',  alias: 'Variance',     sqlFn: 'VAR',                 outputType: 'number', category: 'row'   },
    CV:             { label: 'CV (Coeff. of Variation)',         icon: 'CV',  alias: 'CV',           sqlFn: 'CV',                  outputType: 'number', category: 'row'   },
    LIST:           { label: 'LIST',                             icon: '≡',   alias: 'List',         sqlFn: 'GROUP_CONCAT',        outputType: 'text',   category: 'row'   },
    EARLIEST:       { label: 'EARLIEST',                         icon: '↓',   alias: 'Earliest',     sqlFn: 'MIN',                 outputType: 'date',   category: 'row'   },
    LATEST:         { label: 'LATEST',                           icon: '↑',   alias: 'Latest',       sqlFn: 'MAX',                 outputType: 'date',   category: 'row'   },
    FIRST_ALPHA:    { label: 'FIRST ALPHABETICALLY',             icon: 'A↓',  alias: 'FirstAlpha',   sqlFn: 'MIN',                 outputType: 'text',   category: 'row'   },
    LAST_ALPHA:     { label: 'LAST ALPHABETICALLY',              icon: 'A↑',  alias: 'LastAlpha',    sqlFn: 'MAX',                 outputType: 'text',   category: 'row'   },
    DLV_PERCENTILE_5:    { label: 'PERCENTILE 5th',              icon: 'P5',  alias: 'P5',   sqlFn: 'DLV_PERCENTILE_5',   outputType: 'number', category: 'row'   },
    DLV_PERCENTILE_10:   { label: 'PERCENTILE 10th',             icon: 'P10', alias: 'P10',  sqlFn: 'DLV_PERCENTILE_10',  outputType: 'number', category: 'row'   },
    DLV_PERCENTILE_25:   { label: 'PERCENTILE 25th (Q1)',        icon: 'P25', alias: 'P25',  sqlFn: 'DLV_PERCENTILE_25',  outputType: 'number', category: 'row'   },
    DLV_PERCENTILE_50:   { label: 'PERCENTILE 50th (Median)',    icon: 'P50', alias: 'P50',  sqlFn: 'DLV_PERCENTILE_50',  outputType: 'number', category: 'row'   },
    DLV_PERCENTILE_75:   { label: 'PERCENTILE 75th (Q3)',        icon: 'P75', alias: 'P75',  sqlFn: 'DLV_PERCENTILE_75',  outputType: 'number', category: 'row'   },
    DLV_PERCENTILE_90:   { label: 'PERCENTILE 90th',             icon: 'P90', alias: 'P90',  sqlFn: 'DLV_PERCENTILE_90',  outputType: 'number', category: 'row'   },
    DLV_PERCENTILE_95:   { label: 'PERCENTILE 95th',             icon: 'P95', alias: 'P95',  sqlFn: 'DLV_PERCENTILE_95',  outputType: 'number', category: 'row'   },
    DLV_IQR:             { label: 'IQR (Interquartile Range)',   icon: 'IQR', alias: 'IQR',  sqlFn: 'DLV_IQR',            outputType: 'number', category: 'row'   },
    DLV_ARR_PERCENTILE_5:  { label: 'PERCENTILE 5th (of array)',         icon: 'P5',  alias: 'P5',  sqlFn: 'DLV_ARR_PERCENTILE_5',  outputType: 'number', category: 'array' },
    DLV_ARR_PERCENTILE_10: { label: 'PERCENTILE 10th (of array)',        icon: 'P10', alias: 'P10', sqlFn: 'DLV_ARR_PERCENTILE_10', outputType: 'number', category: 'array' },
    DLV_ARR_PERCENTILE_25: { label: 'PERCENTILE 25th of array (Q1)',     icon: 'P25', alias: 'P25', sqlFn: 'DLV_ARR_PERCENTILE_25', outputType: 'number', category: 'array' },
    DLV_ARR_PERCENTILE_50: { label: 'PERCENTILE 50th of array (Median)', icon: 'P50', alias: 'P50', sqlFn: 'DLV_ARR_PERCENTILE_50', outputType: 'number', category: 'array' },
    DLV_ARR_PERCENTILE_75: { label: 'PERCENTILE 75th of array (Q3)',     icon: 'P75', alias: 'P75', sqlFn: 'DLV_ARR_PERCENTILE_75', outputType: 'number', category: 'array' },
    DLV_ARR_PERCENTILE_90: { label: 'PERCENTILE 90th (of array)',        icon: 'P90', alias: 'P90', sqlFn: 'DLV_ARR_PERCENTILE_90', outputType: 'number', category: 'array' },
    DLV_ARR_PERCENTILE_95: { label: 'PERCENTILE 95th (of array)',        icon: 'P95', alias: 'P95', sqlFn: 'DLV_ARR_PERCENTILE_95', outputType: 'number', category: 'array' },
    DLV_ARR_IQR:           { label: 'IQR of array',                      icon: 'IQR', alias: 'IQR', sqlFn: 'DLV_ARR_IQR',          outputType: 'number', category: 'array' },
    // TODO: Legacy only. Remove later.
    FIRST:        { label: 'FIRST',        icon: '⟨', alias: 'First', sqlFn: 'MIN',          outputType: 'text', category: 'row' },
    LAST:         { label: 'LAST',         icon: '⟩', alias: 'Last',  sqlFn: 'MAX',          outputType: 'text', category: 'row' },
    GROUP_CONCAT: { label: 'GROUP CONCAT', icon: '≡', alias: 'List',  sqlFn: 'GROUP_CONCAT', outputType: 'text', category: 'row' },
  }

} // End DataLaVistaCore

/** Returns true if the widget type renders using an ECharts instance. @param {string} type */
function isEChartsWidget(type) {
  return DataLaVistaCore.ECHARTS_WIDGET_IDS.has(type);
}


/* ===== STATE ===== */
//const dlvRawState = {
const DataLaVistaState = {
  dataSources: {},   // dsName -> { type, url, auth, token (memory only, never saved to a dashboard), fileName, alias, tables: [internalTableKeys] },
  tables: {},        // internalName -> { displayName, alias, fields: [], data: [], loaded: false }
  queryMode: 'advanced',
  basicQB: { // Basic Query Builder
    tableName: null,
    selectedFields: [],
    fieldAggs: {},
    conditions: [],
    sorts: [],
    groupBy: [],
    rowLimit: 500
  },
  advancedQB: { // Advanced Query Builder
    nodes: {},
    joins: [],
    activeJoinIdx: -1,
    rowLimit: 500
  },
  sql: '',
  sqlLocked: false,
  queryColumns: [],
  queryColumnMeta: {},
  design: {
    title: '',
    showDashboardTitle: true,   // whether the title bar is visible in preview/report mode
    dashboardTitleTooltip: '',  // optional HTML tooltip (sanitized) shown via info icon next to title
    widgets: [],     // widget objects
    filters: [],     // { field, label, position }  — preview filter bar chips
    interactionMode: /** @type {'cross-filter'|'cross-highlight'|'none'} */ ('cross-filter'), // report-level default
    theme: /** @type {{palette:string[], fontFamily:string, fontSize:number|null, backgroundColor:string}} */ ({ palette: [], fontFamily: '', fontSize: null, backgroundColor: '' })
  },
  currentWidgetId: null,
  previewFilters: {},  // field -> value
  activeTab: 'query',
  qbCollapsed: false,
  qbSectionHeight: 60,  // percent
  charts: {},   // widgetId -> echarts instance
  isSpSite: false, // true if we detect we're running inside a SharePoint site (based on URL and/or presence of SharePoint JS objects)
  spSiteUrl: null, // if isSpSite=true, this holds the detected SharePoint site URL; otherwise null
  spPageMode: null,  // 'view' or 'edit' (only relevant if isSpSite=true)
  reportMode: 'view', // 'view' or 'edit' (can be set via ?reportMode=<val> param; defaults to 'view')
  reportUrl: null, // if ?report=<url> param is provided, this holds the URL of the report being edited
  relationships: [], // auto-detected and manual relationships: [{ id, source, childTableKey, childField, parentTableKey, parentField, joinType, spLookupField }]
  drillFilters: {},  // cross-widget click filters: { fieldName: value } — rebuilt on every chart/table click
  drillHighlight: null, // cross-highlight state: { field, value } — no re-query, pure ECharts dispatchAction
  FiscalYearStartMonth: 7,  // 1=Jan … 12=Dec; month when the fiscal year starts (default: 7 = July)
  _initialized: false
}; // End dlvRawState

/** Returns the TABLE_SOURCE_ICONS entry for a table object from DataLaVistaState.tables. */
function getTableIcon(t) {
  if (t.sourceType === 'sharepoint') {
    return DataLaVistaCore.TABLE_SOURCE_ICONS.sharepoint[t.isDocLib ? 'library' : 'list'];
  }
  return DataLaVistaCore.TABLE_SOURCE_ICONS[t.sourceType] || DataLaVistaCore.TABLE_SOURCE_ICONS.default;
}

/**
 * Return the appropriate operator list for a given field display type.
 * @param {string} displayType - 'text','number','boolean','date','array', or subtype
 * @param {object} [options]
 * @param {boolean} [options.forArrayElement] - true for 2.6.1 element ops:
 *   excludes BETWEEN, date macros, and text string-match ops (contains/starts/ends).
 */
function getFilterOps(displayType = 'text', options = {}) {
  const { forArrayElement = false } = options;
  const dt = (displayType || 'text').toLowerCase();

  if (dt === 'boolean') {
    return [
      { val: '=',       label: '= equals' },
      { val: '!=',      label: '≠ not equals' },
      { val: 'NULL',    label: '∅ is blank' },
      { val: 'NOTNULL', label: '✓ is not blank' },
    ];
  }

  if (dt === 'number') {
    const ops = [
      { val: '=',   label: '= equals' },
      { val: '!=',  label: '≠ not equals' },
      { val: '>',   label: '> greater than' },
      { val: '>=',  label: '≥ greater or equal' },
      { val: '<',   label: '< less than' },
      { val: '<=',  label: '≤ less or equal' },
    ];
    if (!forArrayElement) ops.push({ val: 'BETWEEN', label: '⟷ is between' });
    ops.push(
      { val: 'NULL',    label: '∅ is blank' },
      { val: 'NOTNULL', label: '✓ is not blank' },
    );
    return ops;
  }

  if (dt === 'date' || dt === 'datetime') {
    const ops = [
      { val: '=',   label: '= equals' },
      { val: '!=',  label: '≠ not equals' },
      { val: '>',   label: '> after' },
      { val: '>=',  label: '≥ on or after' },
      { val: '<',   label: '< before' },
      { val: '<=',  label: '≤ on or before' },
    ];
    if (!forArrayElement) ops.push({ val: 'BETWEEN', label: '⟷ is between' });
    ops.push(
      { val: 'NULL',    label: '∅ is blank' },
      { val: 'NOTNULL', label: '✓ is not blank' },
    );
    if (!forArrayElement) ops.push(...DataLaVistaCore.DATE_MACRO_OPS);
    return ops;
  }

  // Object — is blank / is not blank only
  if (dt === 'object') {
    return [
      { val: 'NULL',    label: '∅ is blank' },
      { val: 'NOTNULL', label: '✓ is not blank' },
    ];
  }

  // Multi-value types — text ops on joined value + array-length ops
  if (dt === 'user-multi' || dt === 'lookup-multi') {
    const ops = [
      { val: '=',   label: '= equals' },
      { val: '!=',  label: '≠ not equals' },
      { val: 'STARTS_WITH',     label: '↦ starts with' },
      { val: 'NOT_STARTS_WITH', label: '↦ does not start with' },
      { val: 'ENDS_WITH',       label: '⇥ ends with' },
      { val: 'NOT_ENDS_WITH',   label: '⇥ does not end with' },
      { val: 'CONTAINS',        label: '~ contains' },
      { val: 'NOT_CONTAINS',    label: '≁ does not contain' },
      { val: 'NULL',            label: '∅ is blank' },
      { val: 'NOTNULL',         label: '✓ is not blank' },
      { val: 'ARR_LEN_EQ',      label: '# of elements equal to' },
      { val: 'ARR_LEN_NE',      label: '# of elements not equals' },
      { val: 'ARR_LEN_GT',      label: '# of elements greater than' },
      { val: 'ARR_LEN_GTE',     label: '# of elements greater or equal' },
      { val: 'ARR_LEN_LT',      label: '# of elements less than' },
      { val: 'ARR_LEN_LTE',     label: '# of elements less or equal' },
      { val: 'ARR_EMPTY',       label: 'is empty',     noInput: true },
      { val: 'ARR_NOT_EMPTY',   label: 'is not empty', noInput: true },
    ];
    return ops;
  }

  // Generic array — # of elements + is empty / is not empty (2.6.3)
  if (dt === 'array') {
    return [
      { val: 'ARR_LEN_EQ',    label: '# of elements equal to' },
      { val: 'ARR_LEN_NE',    label: '# of elements not equals' },
      { val: 'ARR_LEN_GT',    label: '# of elements greater than' },
      { val: 'ARR_LEN_GTE',   label: '# of elements greater or equal' },
      { val: 'ARR_LEN_LT',    label: '# of elements less than' },
      { val: 'ARR_LEN_LTE',   label: '# of elements less or equal' },
      { val: 'ARR_EMPTY',     label: 'is empty',     noInput: true },
      { val: 'ARR_NOT_EMPTY', label: 'is not empty', noInput: true },
    ];
  }

  // Text (default) — full string-match ops unless forArrayElement
  const ops = [
    { val: '=',   label: '= equals' },
    { val: '!=',  label: '≠ not equals' },
  ];
  if (!forArrayElement) {
    ops.push(
      { val: 'STARTS_WITH',     label: '↦ starts with' },
      { val: 'NOT_STARTS_WITH', label: '↦ does not start with' },
      { val: 'ENDS_WITH',       label: '⇥ ends with' },
      { val: 'NOT_ENDS_WITH',   label: '⇥ does not end with' },
      { val: 'CONTAINS',        label: '~ contains' },
      { val: 'NOT_CONTAINS',    label: '≁ does not contain' },
    );
  }
  ops.push(
    { val: 'NULL',    label: '∅ is blank' },
    { val: 'NOTNULL', label: '✓ is not blank' },
  );
  return ops;
}

/**
 * Returns grouped ops for array-of-scalar fields (2.6.2).
 * Options include optgroup-aware group property for renderOpsOptions().
 * @param {'text'|'number'|'date'|'boolean'} scalarType
 */
function getArrayScalarOps(scalarType) {
  const st = (scalarType || 'text').toLowerCase();
  const group1 = [];
  if (st === 'number' || st === 'date') {
    group1.push(
      { val: 'ARR_ANY_EQ',  label: 'any element equals',           group: 'By element value' },
      { val: 'ARR_ANY_NE',  label: 'any element not equals',       group: 'By element value' },
      { val: 'ARR_ANY_GT',  label: 'any element greater than',     group: 'By element value' },
      { val: 'ARR_ANY_GTE', label: 'any element greater or equal', group: 'By element value' },
      { val: 'ARR_ANY_LT',  label: 'any element less than',        group: 'By element value' },
      { val: 'ARR_ANY_LTE', label: 'any element less or equal',    group: 'By element value' },
    );
  } else {
    group1.push(
      { val: 'ARR_ANY_EQ', label: 'any element equals',     group: 'By element value' },
      { val: 'ARR_ANY_NE', label: 'any element not equals', group: 'By element value' },
    );
  }
  const pctStats = [
    { key: 'P5',  label: 'P5'  },
    { key: 'P10', label: 'P10' },
    { key: 'P25', label: 'P25 (Q1)' },
    { key: 'P50', label: 'P50 (Median)' },
    { key: 'P75', label: 'P75 (Q3)' },
    { key: 'P90', label: 'P90' },
    { key: 'P95', label: 'P95' },
    { key: 'IQR', label: 'IQR' },
  ];
  const cmpOps = [
    { sfx: 'EQ',  sym: '='  }, { sfx: 'NE',  sym: '≠' },
    { sfx: 'GT',  sym: '>'  }, { sfx: 'GTE', sym: '≥' },
    { sfx: 'LT',  sym: '<'  }, { sfx: 'LTE', sym: '≤' },
  ];
  const pctOps = (st === 'number' || st === 'date')
    ? pctStats.flatMap(s => cmpOps.map(c => ({
        val: `ARR_${s.key}_${c.sfx}`,
        label: `${s.label} ${c.sym}`,
        group: `By ${s.label}`,
      })))
    : [];
  return [
    ...group1,
    { val: 'ARR_CONTAINS',  label: 'contains value',                  group: 'By element value' },
    { val: 'ARR_LEN_EQ',    label: '# of elements equal to',         group: 'By # of elements' },
    { val: 'ARR_LEN_NE',    label: '# of elements not equals',       group: 'By # of elements' },
    { val: 'ARR_LEN_GT',    label: '# of elements greater than',     group: 'By # of elements' },
    { val: 'ARR_LEN_GTE',   label: '# of elements greater or equal', group: 'By # of elements' },
    { val: 'ARR_LEN_LT',    label: '# of elements less than',        group: 'By # of elements' },
    { val: 'ARR_LEN_LTE',   label: '# of elements less or equal',    group: 'By # of elements' },
    { val: 'ARR_EMPTY',     label: 'is empty',     noInput: true, group: 'Array' },
    { val: 'ARR_NOT_EMPTY', label: 'is not empty', noInput: true, group: 'Array' },
    ...pctOps,
  ];
}

/**
 * Render <option> / <optgroup> HTML for an ops array.
 * Ops with a .group property are wrapped in <optgroup> elements.
 */
function renderOpsOptions(ops, selectedVal) {
  var html = '';
  var currentGroup = null;
  for (var _roi = 0; _roi < ops.length; _roi++) {
    var o = ops[_roi];
    var grp = o.group || null;
    if (grp !== currentGroup) {
      if (currentGroup !== null) html += '</optgroup>';
      if (grp !== null) html += '<optgroup label="' + grp + '">';
      currentGroup = grp;
    }
    var sel = (o.val === selectedVal) ? ' selected' : '';
    html += '<option value="' + o.val + '"' + sel + '>' + o.label + '</option>';
  }
  if (currentGroup !== null) html += '</optgroup>';
  return html;
}

/**
 * Build the value-input HTML for a filter condition row.
 * @param {string}  displayType   'boolean','date','number','text',…
 * @param {boolean} isMacro       c.op is a date-macro operator
 * @param {object}  macroMeta     DATE_MACRO_OPS entry (may be undefined)
 * @param {string}  value         Current condition value
 * @param {string}  handlerJS     JS for oninput/onchange (uses this.value)
 * @param {object}  [options]
 * @param {string}  [options.op]            Current op (needed for BETWEEN)
 * @param {string}  [options.value2]        Second value for BETWEEN
 * @param {string}  [options.val2HandlerJS] JS handler for second BETWEEN input
 * @param {string}  [options.tableKey]      For autosuggestions on text inputs
 * @param {string}  [options.fieldAlias]    For autosuggestions
 * @param {string}  [options.elementKey]    For autosuggestions on array element keys
 */
function buildFilterValueInput(displayType, isMacro, macroMeta, value, valFn, options = {}) {
  const { op = '', value2 = '', val2Fn = null, tableKey = '', fieldAlias = '', elementKey = '' } = options;
  const safeVal  = (value  != null ? String(value)  : '').replace(/"/g, '&quot;');
  const safeVal2 = (value2 != null ? String(value2) : '').replace(/"/g, '&quot;');
  const sep = `<span class="qb-between-sep" style="font-size:11px;color:var(--text-secondary);white-space:nowrap;padding:0 2px">and</span>`;
  var _cbKey  = valFn  ? _dlvRegPopupCb(function(v) { valFn(v);  }) : '';
  var _cb2Key = val2Fn ? _dlvRegPopupCb(function(v) { val2Fn(v); }) : '';

  // Boolean — true/false only, default true
  if (displayType === 'boolean') {
    return `<select class="form-input qb-val-input" data-action="dlv-cb" data-cb="${_cbKey}">
      <option value="true"  ${(!value || value === 'true')  ? 'selected' : ''}>True</option>
      <option value="false" ${value === 'false' ? 'selected' : ''}>False</option>
    </select>`;
  }

  // Date-macro with numeric input
  if (isMacro) {
    return macroMeta?.hasInput
      ? `<input type="number" class="form-input qb-val-input" placeholder="e.g. 3" min="1" value="${safeVal}" data-action="dlv-cb" data-cb="${_cbKey}"/>`
      : `<span class="qb-val-blank"></span>`;
  }

  // Date / Datetime
  if (displayType === 'date' || displayType === 'datetime') {
    if (op === 'BETWEEN') {
      return `<input type="date" class="form-input qb-val-input qb-between-input" value="${safeVal}" data-action="dlv-cb" data-cb="${_cbKey}"/>`
           + sep
           + `<input type="date" class="form-input qb-val-input qb-between-input" value="${safeVal2}" data-action="dlv-cb" data-cb="${_cb2Key}"/>`;
    }
    return `<input type="date" class="form-input qb-val-input" value="${safeVal}" data-action="dlv-cb" data-cb="${_cbKey}"/>`;
  }

  // Number
  if (displayType === 'number') {
    if (op === 'BETWEEN') {
      return `<input type="number" class="form-input qb-val-input qb-between-input" step="any" value="${safeVal}" data-action="dlv-cb" data-cb="${_cbKey}"/>`
           + sep
           + `<input type="number" class="form-input qb-val-input qb-between-input" step="any" value="${safeVal2}" data-action="dlv-cb" data-cb="${_cb2Key}"/>`;
    }
    return `<input type="number" class="form-input qb-val-input" step="any" value="${safeVal}" data-action="dlv-cb" data-cb="${_cbKey}"/>`;
  }

  // Array-length ops — integer only
  if (op && op.startsWith('ARR_LEN_')) {
    return `<input type="number" class="form-input qb-val-input" min="0" step="1" value="${safeVal}" data-action="dlv-cb" data-cb="${_cbKey}"/>`;
  }

  // Array any-element ops — numeric/date input for number or date scalar
  if (op && op.startsWith('ARR_ANY_')) {
    if (displayType === 'number') {
      return `<input type="number" class="form-input qb-val-input" step="any" value="${safeVal}" data-action="dlv-cb" data-cb="${_cbKey}"/>`;
    }
    if (displayType === 'date') {
      return `<input type="date" class="form-input qb-val-input" value="${safeVal}" data-action="dlv-cb" data-cb="${_cbKey}"/>`;
    }
  }

  // Text — with optional custom autosuggest dropdown
  if (tableKey && fieldAlias) {
    var tkAttr = tableKey.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
    var faAttr = fieldAlias.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
    var ekAttr = elementKey.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
    return '<input type="text" class="form-input qb-val-input" placeholder="value" value="' + safeVal + '"'
         + ' data-action="dlv-ac-cb" data-cb="' + _cbKey + '"'
         + ' data-dlv-ac="1" data-dlv-ac-tk="' + tkAttr + '" data-dlv-ac-fa="' + faAttr + '" data-dlv-ac-ek="' + ekAttr + '"/>';
  }

  return `<input type="text" class="form-input qb-val-input" placeholder="value" value="${safeVal}" data-action="dlv-cb" data-cb="${_cbKey}"/>`;
}

// ============================================================
// FILTER HELPER FUNCTIONS
// ============================================================

/**
 * Sniff the element type of a JavaScript array.
 * Returns: 'object-array' | 'number' | 'date' | 'boolean' | 'string' | 'array-array' | 'unknown'
 */
function sniffArrayType(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return 'unknown';
  const samples = arr.filter(v => v != null).slice(0, 20);
  if (!samples.length) return 'unknown';
  if (samples.some(v => Array.isArray(v))) return 'array-array';
  if (samples.some(v => typeof v === 'object' && !Array.isArray(v))) return 'object-array';
  const isoRe = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2})?/;
  if (samples.every(v => typeof v === 'boolean' || (typeof v === 'string' && (v.toLowerCase() === 'true' || v.toLowerCase() === 'false')))) return 'boolean';
  if (samples.every(v => typeof v === 'number' || (typeof v === 'string' && v.trim() !== '' && !isNaN(+v) && !isoRe.test(v)))) return 'number';
  if (samples.every(v => typeof v === 'string' && isoRe.test(v))) return 'date';
  if (samples.every(v => typeof v === 'string')) return 'string';
  return 'unknown';
}

/**
 * Return up to `limit` raw rows from an alasql _raw_ table (empty array if none).
 * @param {string} tableKey
 * @param {number} [limit]
 */
function _sampleRawRows(tableKey, limit = 100) {
  if (!tableKey) return [];
  const alasqlName = '_raw_' + tableKey;
  const /** @type {any} */ _alasql = (/** @type {any} */ (window)).alasql;
  if (!_alasql) return [];
  const existing = Object.keys(_alasql.tables).find(/** @param {string} k */ k => k.toLowerCase() === alasqlName.toLowerCase());
  if (!existing) return [];
  try { return _alasql(`SELECT TOP ${limit} * FROM [${existing}]`); } catch { return []; }
}

/**
 * Confirm that the LZ-String library is present. It is packed into the built script, so this only
 * fails when another script on the page kept it from loading.
 * @returns {Promise<void>} Rejects with a message the page can show when the library is missing.
 */
async function _ensureLZString() {
  if ((/** @type {any} */ (window)).LZString) return;
  throw new Error('The compression library did not load. Refresh the page and try again.');
}

/**
 * Decode base64 text into bytes. The build embeds the SQLite reader's WebAssembly file this way.
 * @param {string} text Base64 text with no line breaks.
 * @returns {Uint8Array} The decoded bytes.
 */
function _dlvBase64ToBytes(text) {
  const binary = atob(text);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

/**
 * Get a sample array value from a table's raw data for a given internal field name.
 * Returns null if data is not loaded or no array values are found.
 * @param {string} tableKey
 * @param {string} fieldInternalName
 */
function getArraySampleForField(tableKey, fieldInternalName) {
  for (const row of _sampleRawRows(tableKey)) {
    const val = row[fieldInternalName];
    if (Array.isArray(val) && val.length > 0) return val;
  }
  return null;
}

/**
 * Extract sorted object-key metadata from a sample array of objects.
 * Returns [{key, type}] excluding keys whose values are objects or arrays.
 */
function getObjectKeysFromSample(arr) {
  const sample = Array.isArray(arr)
    ? arr.find(v => v != null && typeof v === 'object' && !Array.isArray(v))
    : (arr && typeof arr === 'object' && !Array.isArray(arr) ? arr : null);
  if (!sample) return [];
  return Object.keys(sample)
    .filter(k => { const v = sample[k]; return v == null || (typeof v !== 'object' && !Array.isArray(v)); })
    .sort()
    .map(k => {
      if (k.toLowerCase() === 'id') return { key: k, type: 'number' };
      const v = sample[k];
      return { key: k, type: typeof v === 'number' ? 'number' : (typeof v === 'boolean' ? 'boolean' : 'text') };
    });
}

/**
 * Return sorted [{key, type}] entries for an object or array-of-objects field.
 * Checks SP-specific displayType presets first, then samples raw data.
 * @param {string} tableKey
 * @param {string} fieldAlias   The field's alias (as used in cols/conditions)
 * @param {string} displayType  Field displayType string
 */
function getObjectKeysForField(tableKey, fieldAlias, displayType) {
  const dt = (displayType || '').toLowerCase();
  // SP lookup / person / taxonomy presets
  if (dt === 'lookup' || dt === 'lookup-multi')
    return [{ key: 'Id', type: 'number' }, { key: 'Title', type: 'text' }];
  if (dt === 'user' || dt === 'user-multi')
    return [{ key: 'Id', type: 'number' }, { key: 'Title', type: 'text' }, { key: 'Name', type: 'text' }, { key: 'Email', type: 'text' }];
  if (dt === 'taxonomyfieldtypemulti' || dt === 'taxonomyfieldtype' || dt === 'taxonomyfield' || dt === 'taxonomy' || dt === 'taxkeyword' || dt === 'taxonomy-multi' || dt === 'taxkeyword-multi')
    return [{ key: 'TermGuid', type: 'text' }, { key: 'Label', type: 'text' }];

  if (!tableKey) return [];
  const t = DataLaVistaState.tables[tableKey];

  // Find internal name for alias
  const fieldMeta = t && t.fields && t.fields.find(/** @param {any} f */ f => f.alias === fieldAlias);
  const internalName = fieldMeta ? fieldMeta.internalName : fieldAlias;

  for (const row of _sampleRawRows(tableKey)) {
    const val = row[internalName];
    if (val == null) continue;
    // Array of objects
    if (Array.isArray(val) && val.length > 0 && typeof val[0] === 'object' && val[0] !== null && !Array.isArray(val[0])) {
      return getObjectKeysFromSample(val[0]);
    }
    // Plain object
    if (typeof val === 'object' && !Array.isArray(val)) {
      return getObjectKeysFromSample(val);
    }
  }
  return [];
}

/**
 * Classify a field's displayType into a structured info object used by
 * renderConditionRows and condToSQL.
 * Always returns a complete object: { baseType, isObject, isArrayObjects, isArrayScalar, scalarType, objectKeys }
 */
function classifyDisplayType(displayType, tableKey, fieldInternalName, fieldAlias) {
  const dt = (displayType || 'text').toLowerCase();
  const _base = (bt, extra) => Object.assign(
    { baseType: bt, isObject: false, isArrayObjects: false, isArrayScalar: false, scalarType: null, objectKeys: null },
    extra
  );
  const _arrObjTypes = ['lookup','lookup-multi','user','user-multi','taxonomy','taxkeyword','taxonomy-multi','taxkeyword-multi'];

  if (dt === 'boolean')  return _base('boolean');
  if (dt === 'number')   return _base('number');
  if (dt === 'date')     return _base('date');
  if (dt === 'datetime') return _base('date');

  if (_arrObjTypes.includes(dt))
    return _base('array-objects', { isArrayObjects: true, objectKeys: getObjectKeysForField(tableKey, fieldAlias, dt) });

  if (dt === 'object')
    return _base('object', { isObject: true, objectKeys: getObjectKeysForField(tableKey, fieldAlias, 'object') });

  if (dt === 'array-number')  return _base('array-scalar', { isArrayScalar: true, scalarType: 'number' });
  if (dt === 'array-date')    return _base('array-scalar', { isArrayScalar: true, scalarType: 'date' });
  if (dt === 'array-string')  return _base('array-scalar', { isArrayScalar: true, scalarType: 'text' });
  if (dt === 'array-boolean') return _base('array-scalar', { isArrayScalar: true, scalarType: 'boolean' });

  if (dt === 'array') {
    const internalName = (() => {
      if (!tableKey) return fieldInternalName || fieldAlias;
      const t = DataLaVistaState.tables[tableKey];
      const f = t && t.fields && t.fields.find(x => x.alias === fieldAlias);
      return f ? f.internalName : (fieldInternalName || fieldAlias);
    })();
    const sample = getArraySampleForField(tableKey, internalName);
    if (sample) {
      const arrType = sniffArrayType(sample);
      if (arrType === 'object-array') return _base('array-objects', { isArrayObjects: true, objectKeys: getObjectKeysFromSample(sample) });
      if (arrType === 'number')  return _base('array-scalar', { isArrayScalar: true, scalarType: 'number' });
      if (arrType === 'date')    return _base('array-scalar', { isArrayScalar: true, scalarType: 'date' });
      if (arrType === 'string')  return _base('array-scalar', { isArrayScalar: true, scalarType: 'text' });
      if (arrType === 'boolean') return _base('array-scalar', { isArrayScalar: true, scalarType: 'boolean' });
    }
    return _base('array-other');
  }

  // text / default / unknown
  return _base('text');
}

/**
 * Find the table key that contains a field with the given alias.
 * Returns null if not found.
 */
function findTableKeyForAlias(alias) {
  for (const [tkey, t] of Object.entries(DataLaVistaState.tables)) {
    if (t.fields && t.fields.some(f => f.alias === alias)) return tkey;
  }
  return null;
}

/**
 * Build a LIKE pattern from user input.
 * Quoted values use ~-escape for % and _; unquoted values treat * as % and ? as _.
 * @param {string} raw       Raw user input
 * @param {'contains'|'starts'|'ends'} matchType
 * @returns {{ pat: string, esc: boolean }}
 */
function _buildLikePat(raw, matchType) {
  const dblQ = raw.startsWith('"') && raw.endsWith('"') && raw.length >= 2;
  const sglQ = raw.startsWith("'") && raw.endsWith("'") && raw.length >= 2;
  if (dblQ || sglQ) {
    let s = raw.slice(1, -1).replace(/'/g, "''").replace(/%/g, '~%').replace(/_/g, '~_');
    const pat = matchType === 'starts' ? s + '%' : matchType === 'ends' ? '%' + s : '%' + s + '%';
    return { pat, esc: true };
  }
  let s = raw.replace(/'/g, "''").replace(/\*/g, '%').replace(/\?/g, '_');
  const pat = matchType === 'starts' ? s + '%' : matchType === 'ends' ? '%' + s : '%' + s + '%';
  return { pat, esc: false };
}

/** Format a raw string value for safe use in a SQL literal. */
function _fmtSQLVal(raw, displayType) {
  if (raw === 'true' || raw === 'false') return raw;
  if ((displayType === 'number') && raw !== '' && !isNaN(raw)) return raw;
  if (raw !== '' && !isNaN(raw) && displayType !== 'text' && displayType !== 'default') return raw;
  return `'${raw.replace(/'/g, "''")}'`;
}

/**
 * Convert a condition object to a SQL WHERE fragment (no leading conjunction).
 * Centralises clause generation so all four SQL-build sites use identical logic.
 * @param {object} c           - {field, op, value, value2, elementKey}
 * @param {string} colExpr     - SQL column expression e.g. [alias].[FieldName]
 * @param {string} displayType - field's displayType for type-aware SQL generation
 */
function condToSQL(c, colExpr, displayType) {
  const op  = c.op  || '=';
  const raw  = c.value  != null ? String(c.value)  : '';
  const raw2 = c.value2 != null ? String(c.value2) : '';
  const dt   = (displayType || 'text').toLowerCase();

  // ── lookup type: redirect to *Data column ────────────────────────────────
  // colExpr is e.g. [alias].[FieldName] → dataColExpr = [alias].[FieldNameData]
  const isLookup = dt === 'lookup';
  const dataColExpr = isLookup ? colExpr.replace(/\]$/, 'Data]') : colExpr;
  const ek   = c.elementKey || (isLookup ? 'Title' : '');

  // ── no-value ops ──────────────────────────────────────────────────────────
  if (op === 'NULL') {
    if (isLookup) {
      return `(${dataColExpr} IS NULL OR ${dataColExpr}->length = 0)`;
    }
    if (dt === 'number' || dt === 'boolean' || dt === 'date') {
      return `${colExpr} IS NULL`;
    }
    if (dt === 'text' || dt === 'default' || dt === '') {
      return `(${colExpr} IS NULL OR TRIM(COALESCE(${colExpr}, '')) IN ('', 'null', 'NULL', 'undefined', '#N/A', '#NA', '#VALUE!', '#REF!', 'NaN'))`;
    }
    return `${colExpr} IS NULL`;
  }
  if (op === 'NOTNULL') {
    if (isLookup) {
      return `(${dataColExpr} IS NOT NULL AND ${dataColExpr}->length > 0)`;
    }
    if (dt === 'number' || dt === 'boolean' || dt === 'date') {
      return `${colExpr} IS NOT NULL`;
    }
    if (dt === 'text' || dt === 'default' || dt === '') {
      return `(${colExpr} IS NOT NULL AND TRIM(COALESCE(${colExpr}, '')) NOT IN ('', 'null', 'NULL', 'undefined', '#N/A', '#NA', '#VALUE!', '#REF!', 'NaN'))`;
    }
    return `${colExpr} IS NOT NULL`;
  }

  // ── date macros ───────────────────────────────────────────────────────────
  if (DataLaVistaCore.DATE_MACRO_VALS.has(op)) {
    return dateMacroToSQL(op, raw, colExpr) || `${colExpr} IS NOT NULL`;
  }

  // ── BETWEEN ───────────────────────────────────────────────────────────────
  if (op === 'BETWEEN') {
    if (dt === 'date') {
      const v1 = raw  ? `'${raw.replace(/'/g, "''")}'`  : 'NULL';
      const v2 = raw2 ? `'${raw2.replace(/'/g, "''")}'` : 'NULL';
      return `${colExpr} BETWEEN ${v1} AND ${v2}`;
    }
    const v1 = raw  !== '' && !isNaN(raw)  ? raw  : '0';
    const v2 = raw2 !== '' && !isNaN(raw2) ? raw2 : '0';
    return `${colExpr} BETWEEN ${v1} AND ${v2}`;
  }

  // ── text match ops ────────────────────────────────────────────────────────
  if (op === 'CONTAINS' || op === 'NOT_CONTAINS') {
    const not = op === 'NOT_CONTAINS' ? 'NOT ' : '';
    const { pat, esc } = _buildLikePat(raw, 'contains');
    return esc ? `${colExpr} ${not}LIKE '${pat}' ESCAPE '~'` : `${colExpr} ${not}LIKE '${pat}'`;
  }
  if (op === 'STARTS_WITH' || op === 'NOT_STARTS_WITH') {
    const not = op === 'NOT_STARTS_WITH' ? 'NOT ' : '';
    const { pat, esc } = _buildLikePat(raw, 'starts');
    return esc ? `${colExpr} ${not}LIKE '${pat}' ESCAPE '~'` : `${colExpr} ${not}LIKE '${pat}'`;
  }
  if (op === 'ENDS_WITH' || op === 'NOT_ENDS_WITH') {
    const not = op === 'NOT_ENDS_WITH' ? 'NOT ' : '';
    const { pat, esc } = _buildLikePat(raw, 'ends');
    return esc ? `${colExpr} ${not}LIKE '${pat}' ESCAPE '~'` : `${colExpr} ${not}LIKE '${pat}'`;
  }

  // ── legacy LIKE (~ contains) ──────────────────────────────────────────────
  if (op === 'LIKE') {
    return `${colExpr} LIKE '%${raw.replace(/'/g, "''")}%'`;
  }

  // ── array empty/not-empty ─────────────────────────────────────────────────
  if (op === 'ARR_EMPTY')     return `DLV_ARRAY_EMPTY(${colExpr}) = true`;
  if (op === 'ARR_NOT_EMPTY') return `DLV_ARRAY_EMPTY(${colExpr}) = false`;

  // ── array scalar — contains (substring/value match) ─────────────────────
  if (op === 'ARR_CONTAINS') {
    const v = _fmtSQLVal(raw, dt);
    return `DLV_ARRAY_MATCH(${colExpr}, 'contains', ${v})`;
  }

  // ── array scalar — any-element comparisons ────────────────────────────────
  if (op.startsWith('ARR_ANY_')) {
    const aop = { ARR_ANY_EQ:'=', ARR_ANY_NE:'!=', ARR_ANY_GT:'>', ARR_ANY_GTE:'>=', ARR_ANY_LT:'<', ARR_ANY_LTE:'<=' }[op] || '=';
    const v = _fmtSQLVal(raw, dt);
    return `DLV_ARRAY_MATCH(${colExpr}, '${aop}', ${v})`;
  }

  // ── array scalar — # of elements comparisons ─────────────────────────────
  if (op.startsWith('ARR_LEN_')) {
    const lop = { ARR_LEN_EQ:'=', ARR_LEN_NE:'!=', ARR_LEN_GT:'>', ARR_LEN_GTE:'>=', ARR_LEN_LT:'<', ARR_LEN_LTE:'<=' }[op] || '=';
    const v = raw !== '' && !isNaN(raw) ? raw : '0';
    return `${colExpr}->length ${lop} ${v}`;
  }

  // ── array scalar — percentile / IQR comparisons ───────────────────────────
  if (op.startsWith('ARR_P') || op.startsWith('ARR_IQR')) {
    const m = op.match(/^ARR_(P\d+|IQR)_(EQ|NE|GT|GTE|LT|LTE)$/);
    if (m) {
      const cmpMap = { EQ:'=', NE:'!=', GT:'>', GTE:'>=', LT:'<', LTE:'<=' };
      const cmp = cmpMap[/** @type {keyof typeof cmpMap} */ (m[2])];
      const fn  = m[1] === 'IQR' ? 'DLV_ARR_IQR' : `DLV_ARR_PERCENTILE_${m[1].slice(1)}`;
      const v   = _fmtSQLVal(raw, dt);
      return `${fn}(${colExpr}) ${cmp} ${v}`;
    }
  }

  // ── array-of-objects — DLV_ARRAY_INCLUDES ────────────────────────────────
  if (ek && ['=','!=','>','>=','<','<='].includes(op)) {
    const arrExpr = isLookup ? dataColExpr : colExpr;
    const v = _fmtSQLVal(raw, dt);
    if (op === '=') return `DLV_ARRAY_INCLUDES(${arrExpr}, '${ek}', ${v})`;
    return `DLV_ARRAY_INCLUDES(${arrExpr}, '${ek}', ${v}, '${op}')`;
  }

  // ── standard comparison ────────────────────────────────────────────────────
  const val = _fmtSQLVal(raw, dt);
  return `${colExpr} ${op} ${val}`;
}

// ============================================================
// CUSTOM AUTOSUGGEST DROPDOWN
// ============================================================
// Replaces the <datalist> approach with a floating dropdown that:
//   - Shows immediately on focus (no typing required)
//   - Filters as you type
//   - Tracks scroll so the popup follows the input
//   - Caches suggestions per (tableKey|fieldAlias|elementKey)
// ──────────────────────────────────────────────────────────────
var _dlvAcCache = {}; // suggestion cache: cacheKey (tableKey|fieldAlias|elementKey) → string[]

/** Evict all cached suggestions whose key starts with `prefix`. */
function _dlvAcEvict(prefix) {
  for (const k of Object.keys(_dlvAcCache)) {
    if (k.startsWith(prefix)) delete _dlvAcCache[k];
  }
}

function _dlvAcLoad(tableKey, fieldAlias, elementKey, displayType) {
  const key = (tableKey || '') + '|' + (fieldAlias || '') + '|' + (elementKey || '');
  if (_dlvAcCache[key]) return _dlvAcCache[key]; // only populated entries are cached
  const values = [];
  try {
    const fa = fieldAlias || '';
    // For lookup fields, default ek = 'Title' and expand the *Data column
    const isLookup = (displayType || '').toLowerCase() === 'lookup';
    const ek = elementKey || (isLookup ? 'Title' : '');
    const columnToExpand = isLookup ? fa + 'Data' : fa;

    if (ek) {
      // ── Array-of-objects element key: use DLV_ARRAY_EXTRACT_ELEMENT ─────────
      // Resolve the view name; DLV_ARRAY_EXTRACT_ELEMENT queries it directly
      const vname = (typeof CyberdynePipeline !== 'undefined' && CyberdynePipeline.rawTableToView && CyberdynePipeline.rawTableToView[tableKey])
        || tableKey;
      // Embed as SQL literals — FROM table-functions don't support ? parameters
      const vnameEsc = vname.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
      const opts = JSON.stringify({ columnToExpand, element: ek }).replace(/'/g, "\\'");
      const rows = alasql('SELECT * FROM DLV_ARRAY_EXTRACT_ELEMENT("' + vnameEsc + '", \'' + opts + '\')');
      for (var ei = 0; ei < rows.length; ei++) {
        const v = rows[ei][ek];
        if (v != null && v !== '') values.push(String(v));
      }
      // Results are already distinct and sorted by DLV_ARRAY_EXTRACT_ELEMENT
    } else {
      // ── Scalar / text field: query via AlaSQL ─────────────────────────────
      let fromSrc = null;
      if (tableKey) {
        const vname = (typeof CyberdynePipeline !== 'undefined' && CyberdynePipeline.rawTableToView && CyberdynePipeline.rawTableToView[tableKey])
          || tableKey;
        fromSrc = '[' + vname + ']';
      }
      if (!fromSrc) {
        if (alasql.tables && alasql.tables['dlv_results']) fromSrc = '[dlv_results]';
      }
      if (fromSrc) {
        const col = '[' + fa + ']';
        const sql = 'SELECT DISTINCT ' + col + ' AS col FROM ' + fromSrc
          + ' WHERE ' + col + ' IS NOT NULL ORDER BY ' + col + ' LIMIT 1000';
        const rows = alasql(sql);
        for (var i = 0; i < rows.length; i++) {
          const r = rows[i];
          if (r.col != null && r.col !== '') values.push(String(r.col));
        }
      }
    }
  } catch (_) { /* silently fail — data may not be loaded yet */ }

  // Only cache non-empty results; empty means data wasn't ready — retry on next focus
  if (values.length) _dlvAcCache[key] = values;
  return values;
}

function _dlvAcSelect(inputEl, v) {
  const savedAll = inputEl['_dlvAcAll'];
  inputEl['_dlvAcAll'] = null; // suppress re-open from the dispatched input event
  inputEl.value = v;
  inputEl.dispatchEvent(new Event('input', { bubbles: true }));
  inputEl['_dlvAcAll'] = savedAll;
  const popup = document.querySelector('.dlv-ac-popup');
  if (popup) { popup['_dlvCleanup'] && popup['_dlvCleanup'](); popup.remove(); }
}

function _dlvAcRender(inputEl) {
  // Remove any existing popup
  const old = document.querySelector('.dlv-ac-popup');
  if (old) { old['_dlvCleanup'] && old['_dlvCleanup'](); old.remove(); }

  const all = inputEl['_dlvAcAll'];
  if (!all || !all.length) return;

  const query    = (inputEl.value || '').toLowerCase();
  const filtered = query ? all.filter(function(v) { return v.toLowerCase().includes(query); }) : all;
  if (!filtered.length) return;

  const popup = document.createElement('div');
  popup.className = 'dlv-ac-popup';
  popup['_dlvFocusIdx'] = -1;

  filtered.slice(0, 100).forEach(function(v, idx) {
    const item = document.createElement('div');
    item.className = 'dlv-ac-item';
    item.textContent = v;
    item.dataset.idx = String(idx);
    item.addEventListener('mousedown', function(e) { e.preventDefault(); }); // keep input focused
    item.addEventListener('click', function() { _dlvAcSelect(inputEl, v); });
    popup.appendChild(item);
  });

  document.body.appendChild(popup);

  function reposition() {
    const r   = inputEl.getBoundingClientRect();
    const minW = Math.max(r.width, 280); // at least 280px (~40 chars)
    popup.style.top      = (r.bottom + 1) + 'px';
    popup.style.left     = r.left + 'px';
    popup.style.minWidth = minW + 'px';
    popup.style.width    = 'auto';
  }
  reposition();

  let rafId;
  const onScroll = function() { cancelAnimationFrame(rafId); rafId = requestAnimationFrame(reposition); };
  window.addEventListener('scroll', onScroll, { capture: true, passive: true });

  function cleanup() {
    window.removeEventListener('scroll', onScroll, { capture: true });
    cancelAnimationFrame(rafId);
  }
  popup['_dlvCleanup'] = cleanup;
}

function _dlvAcMoveFocus(popup, delta) {
  const items = popup.querySelectorAll('.dlv-ac-item');
  if (!items.length) return;
  let idx = popup['_dlvFocusIdx'] + delta;
  if (idx < 0) idx = items.length - 1;
  if (idx >= items.length) idx = 0;
  popup['_dlvFocusIdx'] = idx;
  items.forEach(function(el) { el.classList.remove('focused'); });
  const target = items[idx];
  target.classList.add('focused');
  target.scrollIntoView({ block: 'nearest' });
}

/** Show autosuggest dropdown — called onfocus on text filter inputs. */
function dlvAcShow(inputEl, tableKey, fieldAlias, elementKey) {
  // Always (re)load if not yet cached with results; empty _dlvAcAll means previous load got no data
  if (!inputEl['_dlvAcAll'] || !inputEl['_dlvAcAll'].length) {
    inputEl['_dlvAcAll'] = _dlvAcLoad(tableKey, fieldAlias, elementKey);
  }
  _dlvAcRender(inputEl);
}

/** Re-filter the autosuggest dropdown — called oninput on text filter inputs. */
function dlvAcFilter(inputEl) {
  if (inputEl['_dlvAcAll'] && inputEl['_dlvAcAll'].length) _dlvAcRender(inputEl);
}

/**
 * Keyboard navigation — called onkeydown on text filter inputs.
 * ArrowDown/Up: navigate items. Enter: select focused item. Escape: close.
 */
function dlvAcKeydown(inputEl, e) {
  const popup = document.querySelector('.dlv-ac-popup');
  if (!popup) {
    // No popup open — ArrowDown opens it
    if (e.key === 'ArrowDown') { e.preventDefault(); _dlvAcRender(inputEl); }
    return;
  }
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    _dlvAcMoveFocus(popup, 1);
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    _dlvAcMoveFocus(popup, -1);
  } else if (e.key === 'Enter') {
    const focused = popup.querySelector('.dlv-ac-item.focused');
    if (focused) {
      e.preventDefault();
      _dlvAcSelect(inputEl, focused.textContent);
    }
    // If nothing focused, let Enter bubble normally (submit/apply)
  } else if (e.key === 'Escape') {
    e.preventDefault();
    popup['_dlvCleanup'] && popup['_dlvCleanup']();
    popup.remove();
  }
}

/** Hide dropdown with a small delay so item clicks can register — called onblur. */
function dlvAcBlur(inputEl) {
  setTimeout(function() {
    const popup = document.querySelector('.dlv-ac-popup');
    if (popup) { popup['_dlvCleanup'] && popup['_dlvCleanup'](); popup.remove(); }
  }, 150);
}


// ============================================================
// SAFE JSON HELPERS
// ============================================================
/**
 * Safely parse drag-and-drop dataTransfer payload.
 * Returns null (never throws) if the data is missing, empty,
 * "[object Object]", or otherwise not valid JSON.
 */
function safeDragParse(event) {
  try {
    const raw = event && event.dataTransfer
      ? (event.dataTransfer.getData('application/x-datalavista') ||
        event.dataTransfer.getData('text/plain') || '')
      : '';
    if (!raw || raw === '[object Object]' || raw.trim()[0] !== '{') return null;
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

/**
 * Safely set drag data on both our custom MIME type and text/plain.
 * Always call this instead of raw setData so safeDragParse works.
 */
function safeDragSet(event, obj) {
  const json = JSON.stringify(obj);
  try { event.dataTransfer.setData('application/x-datalavista', json); } catch (e) { }
  try { event.dataTransfer.setData('text/plain', json); } catch (e) { }
}

/**
 * Parse a JSON string from user input — shows a friendly error instead of throwing.
 */
function safeJSONParse(str, label) {
  try {
    if (!str || typeof str !== 'string' || !str.trim()) throw new Error('Empty input');
    return JSON.parse(str);
  } catch (e) {
    toast((label || 'JSON') + ' parse error: ' + e.message, 'error');
    return null;
  }
}

/* Misc. Helpers */

// Compare two values with SQL-like operators, treating null/undefined as SQL NULL (null = null is true, but null < 5 is false).
function sqlCompare(a, op, b) {
    // Null checks
    if (op === '='  || op === '==') return a == null ? b == null : a === b;  // null = null is true
    if (op === '!=' || op === '<>') return a == null ? b != null : a !== b;
    if (a == null || b == null) return false; // < > <= >= against null is always false

    const aNum = parseFloat(a);
    const bNum = parseFloat(b);
    const useNumeric = !isNaN(aNum) && !isNaN(bNum);

    const lhs = useNumeric ? aNum : String(a);
    const rhs = useNumeric ? bNum : String(b);

    switch (op) {
        case '<':  return lhs <  rhs;
        case '<=': return lhs <= rhs;
        case '>':  return lhs >  rhs;
        case '>=': return lhs >= rhs;
        default:   return false;
    }
}