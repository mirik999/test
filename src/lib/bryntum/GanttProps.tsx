// @ts-nocheck
import { BryntumGanttProps } from "@bryntum/gantt-react";

import "./StatusColumn";
import "./GanttToolbar";

import { MyXlsProvider } from "./excel-export";

export const ganttProps: BryntumGanttProps = {
  // startDate: '2024-01-12',
  // endDate: '2024-03-24',

  // Remove field mapping - we handle this in the data transformer
  // startDateField: 'plannedStartDate',
  // endDateField: 'plannedEndDate',

  // Force manual scheduling to prevent automatic date recalculation
  schedulingMode: "Manual",

  tbar: { type: "gantttoolbar" },

  dependencyIdField: "wbsCode",

  selectionMode: { cell: true, dragSelect: true, rowNumber: true },

  resourceImageFolderPath: "users/",

  columns: [
    { type: "wbs", hidden: true, field: "id", text: "ID" },
    { type: "name", field: "name", showWbs: true, text: "Name", width: 250 },
    // { type: 'duration', field: 'duration', text: 'Duration', width: 150, readOnly: true },
    {
      type: "startdate",
      field: "plannedStartDate",
      text: "Planned Start Date",
      width: 200,
    },
    {
      type: "enddate",
      field: "plannedEndDate",
      text: "Planned End Date",
      width: 200,
    },
    {
      type: "startdate",
      field: "actualStartDate",
      text: "Actual Start Date",
      width: 200,
    },
    {
      type: "enddate",
      field: "actualEndDate",
      text: "Actual End Date",
      width: 200,
    },
    {
      type: "startdate",
      field: "baselineStartDate",
      text: "Baseline Start Date",
      width: 200,
    },
    {
      type: "enddate",
      field: "baselineEndDate",
      text: "Baseline End Date",
      width: 200,
    },
    { type: "number", field: "budget", text: "Budget", width: 150 },
    {
      type: "percentdone",
      mode: "bar",
      field: "progress",
      text: "Progress",
      width: 150,
    },
    {
      type: "percentdone",
      mode: "bar",
      field: "weight",
      text: "Weight",
      width: 150,
    },
    // { type: 'resourceassignment', width: 120, showAvatars: trwue },
    // { type: 'percentdone', mode: 'circle', width: 70 },
    // { type: 'predecessor', width: 112 },
    // { type: 'successor', width: 112 },
    // { type: 'schedulingmodecolumn' },
    // { type: 'calendar' },
    // { type: 'constrainttype' },
    // { type: 'constraintdate' },
    // { type: 'statuscolumn' },
    // { type: 'date', text: 'Deadline', field: 'deadline' }
    // { type: 'addnew' }
  ],

  subGridConfigs: { locked: { flex: 3 }, normal: { flex: 4 } },

  columnLines: false,

  rollupsFeature: { disabled: true },

  baselinesFeature: { disabled: false },

  progressLineFeature: { disabled: true, statusDate: new Date(2024, 0, 25) },

  filterFeature: true,

  dependencyEditFeature: true,

  timeRangesFeature: { showCurrentTimeLine: true },

  labelsFeature: { before: { field: "name", editor: { type: "textfield" } } },

  printFeature: { disabled: false },

  pdfExportFeature: { keepPathName: false },

  excelExporterFeature: {
    disabled: false,
    keepPathName: false,
    xlsProvider: MyXlsProvider,
  },

  parentAreaFeature: { disabled: true },

  cellEditFeature: { addNewAtEnd: false },

  // === MODIFIED SECTION FOR TASK EDITOR ===
  taskEditFeature: {
    items: {
      generalTab: {
        items: {
          name: {}, // Keep the name field

          // Main Gantt dates (now populated from planned dates via transformer)
          startDate: {
            type: "startdate",
            label: "Planned Start Date", // Show user-friendly label
            flex: 1,
            minWidth: 300,
          },
          endDate: {
            type: "enddate",
            label: "Planned End Date", // Show user-friendly label
            flex: 1,
            minWidth: 300,
          },

          // Remove these default fields
          effort: false,
          percentDone: false,

          // Add your other custom date fields.
          actualStartDate: {
            type: "datefield",
            label: "Actual Start Date",
            name: "actualStartDate",
            flex: 1,
            minWidth: 300,
          },
          actualEndDate: {
            type: "datefield",
            label: "Actual End Date",
            name: "actualEndDate",
            flex: 1,
            minWidth: 300,
          },
          baselineStartDate: {
            type: "datefield",
            label: "Baseline Start Date",
            name: "baselineStartDate",
            flex: 1,
            minWidth: 300,
          },
          baselineEndDate: {
            type: "datefield",
            label: "Baseline End Date",
            name: "baselineEndDate",
            flex: 1,
            minWidth: 300,
          },
          // Add your number fields
          budget: {
            type: "numberfield",
            label: "Budget",
            name: "budget",
            flex: 1,
            minWidth: 300,
          },
          weight: {
            type: "numberfield",
            label: "Weight",
            name: "weight",
            flex: 1,
            minWidth: 300,
          },
          progress: {
            type: "numberfield",
            label: "Progress",
            name: "progress",
            min: 0,
            max: 100, // Assuming progress is a percentage
            minWidth: 200,
          },

          duration: false,
          // If you want to keep the duration field, uncomment this:
          // duration: {}
        },
      },
      // You can also customize other tabs or remove them entirely
      // For example, to remove the 'notesTab':
      // notesTab: false
    },
  },
  // =======================================
};
