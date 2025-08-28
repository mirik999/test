// @ts-nocheck
import { TaskModel } from "@bryntum/gantt";

// Your extended Task class, now with all custom fields defined.
export default class Task extends TaskModel {
  // This declaration helps TypeScript know about your custom field.
  declare deadline: Date;

  // Declarations for the other custom fields for better TypeScript support
  declare plannedStartDate: Date;
  declare plannedEndDate: Date;
  declare actualStartDate: Date;
  declare actualEndDate: Date;
  declare baselineStartDate: Date;
  declare baselineEndDate: Date;
  declare budget: number;
  declare weight: number;
  declare progress: number;

  static get fields() {
    // We merge your existing 'deadline' field with the new ones.
    return [
      // Your original custom field
      { name: "deadline", type: "date" },

      // Additional fields required by your columns
      { name: "plannedStartDate", type: "date" },
      { name: "plannedEndDate", type: "date" },
      { name: "actualStartDate", type: "date" },
      { name: "actualEndDate", type: "date" },
      { name: "baselineStartDate", type: "date" },
      { name: "baselineEndDate", type: "date" },
      { name: "budget", type: "number" },
      { name: "weight", type: "number" },
      // Note: 'percentDone' is a standard field. If 'progress' is the same,
      // you can map it using dataSource or just use 'percentDone' as the field in your column.
      // If they are different concepts, defining 'progress' is correct.
      { name: "progress", type: "number" },
    ];
  }

  // Override the set startDate to sync with planned dates
  set startDate(date) {
    super.startDate = date;
    // Sync to planned start date when Gantt start date changes
    if (date && !this.isSettingPlannedDate) {
      this.isSettingPlannedDate = true;
      this.plannedStartDate = date;
      this.isSettingPlannedDate = false;
    }
  }

  get startDate() {
    return super.startDate;
  }

  // Override the set endDate to sync with planned dates
  set endDate(date) {
    super.endDate = date;
    // Sync to planned end date when Gantt end date changes
    if (date && !this.isSettingPlannedDate) {
      this.isSettingPlannedDate = true;
      this.plannedEndDate = date;
      this.isSettingPlannedDate = false;
    }
  }

  get endDate() {
    return super.endDate;
  }

  // Override planned date setters to sync with Gantt dates
  set plannedStartDate(date) {
    this.set("plannedStartDate", date);
    // Sync to Gantt start date when planned date changes
    if (date && !this.isSettingPlannedDate) {
      this.isSettingPlannedDate = true;
      super.startDate = date;
      this.isSettingPlannedDate = false;
    }
  }

  get plannedStartDate() {
    return this.get("plannedStartDate");
  }

  set plannedEndDate(date: Date) {
    this.set("plannedEndDate", date);
    // Sync to Gantt end date when planned date changes
    if (date && !this.isSettingPlannedDate) {
      this.isSettingPlannedDate = true;
      super.endDate = date;
      this.isSettingPlannedDate = false;
    }
  }

  get plannedEndDate() {
    return this.get("plannedEndDate");
  }

  // Your existing custom logic remains unchanged.
  get isLate() {
    // Check if deadline exists and is a valid date before comparing
    return (
      this.deadline &&
      this.deadline instanceof Date &&
      this.endDate > this.deadline
    );
  }

  get status() {
    let status = "Not started";

    if (this.isCompleted) {
      status = "Completed";
    } else if (this.isLate) {
      status = "Late";
    } else if (this.isStarted) {
      status = "Started";
    }

    return status;
  }
}
