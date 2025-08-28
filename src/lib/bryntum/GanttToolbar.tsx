import {
  Button,
  ButtonListenersTypes,
  ColumnStore,
  DateField,
  DateFieldListenersTypes,
  DateHelper,
  Gantt,
  GanttFeaturesType,
  Menu,
  MenuItem,
  MenuItemListenersTypes,
  MenuListenersTypes,
  Model,
  NameColumn,
  Slider,
  SliderListenersTypes,
  TaskModel,
  TextFieldListenersTypes,
  Toast,
  Toolbar,
  ToolbarConfig,
  UndoRedoConfig,
  Widget,
} from "@bryntum/gantt";

class CheckboxMenuItem extends MenuItem {
  declare feature: keyof GanttFeaturesType;
  declare subGrid: string;
  declare wbs: boolean;
}

export default class GanttToolbar extends Toolbar {
  static type = "gantttoolbar";
  static $name = "GanttToolbar";

  gantt: Gantt;
  styleNode: HTMLElement;
  currentBaseline = 1;

  // constructor(...args: any[]) {
  //   super(...args);
  //   console.log('this baselinesMenu', this.baselinesMenu);
  // }

  static configurable = {
    items: [
      {
        type: "buttonGroup",
        items: [
          {
            type: "button",
            ref: "addTaskButton",
            color: "b-green",
            icon: "b-fa b-fa-plus",
            text: "",
            tooltip: "Create new task",
            onAction: "up.onAddTaskClick",
          },
        ],
      },
      {
        type: "buttonGroup",
        items: [
          {
            type: "button",
            ref: "editTaskButton",
            icon: "b-fa b-fa-pen",
            text: "",
            tooltip: "Edit selected task",
            onAction: "up.onEditTaskClick",
          },
          {
            type: "undoredo",
            ref: "undoRedo",
            items: {
              transactionsCombo: null,
            },
          } as UndoRedoConfig,
        ],
      },
      // {
      //   type: 'button',
      //   ref: 'setBaselines',
      //   text: 'Set Baseline',
      //   menu: [
      //     {
      //       text: 'Set baseline 1',
      //       onItem() {
      //         // @ts-ignore
      //         this.up('gantttoolbar').setBaseline(1);
      //       }
      //     },
      //     {
      //       text: 'Set baseline 2',
      //       onItem() {
      //         // @ts-ignore
      //         this.up('gantttoolbar').setBaseline(2);
      //       }
      //     },
      //     {
      //       text: 'Set baseline 3',
      //       onItem() {
      //         // @ts-ignore
      //         this.up('gantttoolbar').setBaseline(3);
      //       }
      //     }
      //   ]
      // },
      // {
      //   type: 'button',
      //   ref: 'showBaselines',
      //   text: 'Show Baselines',
      //   menu: [
      //     {
      //       text: `Baseline ${0}`,
      //       checked: true,
      //       onToggle({ checked }: { checked: boolean }) {
      //         // @ts-ignore
      //         this.up('gantttoolbar').toggleBaselineVisible(baseline, checked);
      //       }
      //     }
      //   ]
      // },
      {
        type: "button",
        ref: "makeBaseline",
        icon: "b-fa b-fa-plus",
        text: "Make Baseline",
        tooltip: "Make Baseline",
        onAction: "up.onMakeBaselineClick",
      },
      {
        type: "buttonGroup",
        items: [
          {
            type: "button",
            ref: "expandAllButton",
            icon: "b-fa b-fa-angle-double-down",
            tooltip: "Expand all",
            onAction: "up.onExpandAllClick",
          },
          {
            type: "button",
            ref: "collapseAllButton",
            icon: "b-fa b-fa-angle-double-up",
            tooltip: "Collapse all",
            onAction: "up.onCollapseAllClick",
          },
        ],
      },
      {
        type: "buttonGroup",
        items: [
          {
            type: "button",
            ref: "zoomInButton",
            icon: "b-fa b-fa-search-plus",
            tooltip: "Zoom in",
            onAction: "up.onZoomInClick",
          },
          {
            type: "button",
            ref: "zoomOutButton",
            icon: "b-fa b-fa-search-minus",
            tooltip: "Zoom out",
            onAction: "up.onZoomOutClick",
          },
          {
            type: "button",
            ref: "zoomToFitButton",
            icon: "b-fa b-fa-compress-arrows-alt",
            tooltip: "Zoom to fit",
            onAction: "up.onZoomToFitClick",
          },
          {
            type: "button",
            ref: "previousButton",
            icon: "b-fa b-fa-angle-left",
            tooltip: "Previous time span",
            onAction: "up.onShiftPreviousClick",
          },
          {
            type: "button",
            ref: "nextButton",
            icon: "b-fa b-fa-angle-right",
            tooltip: "Next time span",
            onAction: "up.onShiftNextClick",
          },
        ],
      },
      {
        type: "buttonGroup",
        items: [
          {
            type: "button",
            ref: "featuresButton",
            icon: "b-fa b-fa-tasks",
            text: "Features",
            tooltip: "Toggle features",
            toggleable: true,
            menu: {
              onItem: "up.onFeaturesClick",
              onBeforeShow: "up.onFeaturesShow",
              items: [
                {
                  type: "menuitem",
                  text: "Show WBS code",
                  checked: true,
                  wbs: true,
                  onItem: "up.onShowWBSToggle",
                },
                {
                  type: "menuitem",
                  text: "Draw dependencies",
                  cls: "b-separator",
                  feature: "dependencies",
                  checked: false,
                },
                {
                  type: "menuitem",
                  text: "Task labels",
                  feature: "labels",
                  checked: true,
                },
                {
                  type: "menuitem",
                  text: "Project lines",
                  feature: "projectLines",
                  checked: false,
                },
                {
                  type: "menuitem",
                  text: "Highlight non-working time",
                  feature: "nonWorkingTime",
                  checked: false,
                },
                {
                  type: "menuitem",
                  text: "Enable cell editing",
                  feature: "cellEdit",
                  checked: false,
                },
                {
                  type: "menuitem",
                  text: "Show baselines",
                  feature: "baselines",
                  checked: false,
                },
                {
                  type: "menuitem",
                  text: "Show rollups",
                  feature: "rollups",
                  checked: false,
                },
                {
                  type: "menuitem",
                  text: "Show progress line",
                  feature: "progressLine",
                  checked: false,
                },
                {
                  type: "menuitem",
                  text: "Parent area",
                  feature: "parentArea",
                  checked: false,
                },
                {
                  type: "menuitem",
                  text: "Hide schedule",
                  cls: "b-separator",
                  subGrid: "normal",
                  checked: false,
                },
              ],
            },
          },
        ],
      },
      {
        type: "button",
        color: "b-red",
        ref: "criticalPathsButton",
        icon: "b-fa b-fa-fire",
        text: "Critical paths",
        tooltip: "Highlight critical paths",
        toggleable: true,
        onAction: "up.onCriticalPathsClick",
      },
      {
        type: "button",
        ref: "settingsButton",
        icon: "b-fa b-fa-cogs",
        text: "Settings",
        tooltip: "Adjust settings",
        toggleable: true,
        menu: {
          type: "popup",
          anchor: true,
          cls: "settings-menu",
          layoutStyle: {
            flexDirection: "column",
          },
          onBeforeShow: "up.onSettingsShow",

          items: [
            {
              type: "slider",
              ref: "rowHeight",
              text: "Row height",
              width: "12em",
              showValue: true,
              min: 30,
              max: 70,
              onInput: "up.onSettingsRowHeightChange",
            },
            {
              type: "slider",
              ref: "barMargin",
              text: "Bar margin",
              width: "12em",
              showValue: true,
              min: 0,
              max: 10,
              onInput: "up.onSettingsMarginChange",
            },
            {
              type: "slider",
              ref: "duration",
              text: "Animation duration ",
              width: "12em",
              min: 0,
              max: 2000,
              step: 100,
              showValue: true,
              onInput: "up.onSettingsDurationChange",
            },
          ],
        },
      },
      {
        type: "button",
        ref: "exportExcel",
        icon: "b-fa b-fa-file-excel",
        text: "",
        tooltip: "Export to Excel",
        onAction: "up.onExportExcelClick",
      },
      {
        type: "datefield",
        ref: "startDateField",
        label: "Project start",
        flex: "0 0 17em",
        listeners: {
          change: "up.onStartDateChange",
        },
      },
      {
        type: "textfield",
        ref: "filterByName",
        cls: "filter-by-name",
        flex: "0 0 12.5em",
        // Label used for material, hidden in other themes
        label: "Find tasks by name",
        // Placeholder for others
        placeholder: "Find tasks by name",
        clearable: true,
        keyStrokeChangeDelay: 100,
        triggers: {
          filter: {
            align: "end",
            cls: "b-fa b-fa-filter",
          },
        },
        onChange: "up.onFilterChange",
      },
    ],
  } as ToolbarConfig;

  // Called when toolbar is added to the Gantt panel
  set parent(parent) {
    super.parent = parent;
    const me = this;

    me.gantt = parent as Gantt;
    me.gantt.project.on({
      load: "updateStartDateField",
      refresh: "updateStartDateField",
      thisObj: me,
    });

    me.styleNode = document.createElement("style");
    document.head.appendChild(me.styleNode);
  }

  get parent() {
    return super.parent;
  }

  updateStartDateField() {
    const startDateField = this.widgetMap.startDateField as DateField;
    startDateField.value = this.gantt.project.startDate;
    // This handler is called on project.load/propagationComplete, so now we have the
    // initial start date. Prior to this time, the empty (default) value would be
    // flagged as invalid.
    startDateField.required = true;
  }

  // region controller methods

  async onAddTaskClick() {
    const { gantt } = this,
      added = gantt.taskStore.rootNode.appendChild({
        name: "New task",
        duration: 1,
      }) as Model;

    // wait for immediate commit to calculate new task fields
    await gantt.project.commitAsync();

    // scroll to the added task
    await gantt.scrollRowIntoView(added);

    await gantt.features.cellEdit.startEditing({
      record: added,
      field: "name",
    });
  }

  async onEditTaskClick() {
    const { gantt } = this;

    if (gantt.selectedRecord) {
      await gantt.editTask(gantt.selectedRecord as TaskModel);
    } else {
      Toast.show("First select the task you want to edit");
    }
  }

  onExpandAllClick = () => this.gantt.expandAll();

  setBaseline = (index: number) => {
    this.gantt.taskStore.setBaseline(index);
  };

  toggleBaselineVisible = (index: number, visible: boolean) => {
    this.gantt.element.classList[visible ? "remove" : "add"](
      `b-hide-baseline-${index}`
    );
  };

  onMakeBaselineClick: ButtonListenersTypes["click"] = () => {
    // get selected task
    // const selectedTask = this.gantt.selectedRecord as TaskModel;
    // if (!selectedTask) {
    //   Toast.show('Please select a task to make a baseline');
    //   return;
    // }
    // selectedTask.taskStore.setBaseline(this.currentBaseline);

    // add baseline to selected task only , do it

    this.gantt.taskStore.setBaseline(this.currentBaseline);
    const nextBaseline = this.currentBaseline + 1;
    // this.toggleBaselineVisible(nextBaseline, true);
    this.currentBaseline = nextBaseline;
  };

  onCollapseAllClick = () => this.gantt.collapseAll();

  onZoomInClick = () => this.gantt.zoomIn();

  onZoomOutClick = () => this.gantt.zoomOut();

  onZoomToFitClick = () =>
    this.gantt.zoomToFit({
      leftMargin: 50,
      rightMargin: 50,
    });

  onShiftPreviousClick = () => this.gantt.shiftPrevious();

  onShiftNextClick = () => this.gantt.shiftNext();

  onStartDateChange: DateFieldListenersTypes["change"] = async ({
    value,
    userAction,
  }) => {
    // Scroll to date only when user changes the date, not for the initial set
    if (value && userAction) {
      await this.gantt.scrollToDate(DateHelper.add(value, -1, "week"), {
        block: "start",
      });

      await this.gantt.project.setStartDate(value);
    }
  };

  onFilterChange: TextFieldListenersTypes["change"] = ({ value }) => {
    if (value === "") {
      this.gantt.taskStore.clearFilters();
    } else {
      value = value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      this.gantt.taskStore.filter({
        filters: (task: TaskModel) =>
          task.name && task.name.match(new RegExp(value, "i")),
        replace: true,
      });
    }
  };

  onFeaturesClick: MenuListenersTypes["item"] = ({ item }) => {
    const { gantt } = this,
      checkbox = item as Widget as CheckboxMenuItem;

    if (checkbox.feature) {
      const feature = gantt.features[checkbox.feature];
      feature.disabled = !feature.disabled;
    } else if (checkbox.subGrid) {
      const subGrid = gantt.subGrids[checkbox.subGrid];
      subGrid.collapsed = !subGrid.collapsed;
    }
  };

  onFeaturesShow: MenuListenersTypes["beforeShow"] = ({ source }) => {
    const { gantt } = this,
      menu = source as Menu;

    (menu.items as Widget[]).map((item) => {
      const checkbox = item as CheckboxMenuItem,
        { feature, wbs } = checkbox;

      if (feature) {
        // a feature might be not presented in the gantt
        // (the code is shared between "advanced" and "php" demos which use a bit different set of features)
        if (gantt.features[feature]) {
          checkbox.checked = !gantt.features[feature].disabled;
        }
        // hide not existing features
        else {
          item.hide();
        }
      } else if (wbs) {
        checkbox.checked = (
          (this.gantt.columns as ColumnStore).get("name") as NameColumn
        ).showWbs;
      } else {
        checkbox.checked = gantt.subGrids[checkbox.subGrid].collapsed;
      }
    });
  };

  onSettingsShow: MenuListenersTypes["beforeShow"] = ({ source }) => {
    const { gantt } = this,
      { widgetMap } = source,
      rowHeight = widgetMap.rowHeight as Slider,
      barMargin = widgetMap.barMargin as Slider,
      duration = widgetMap.duration as Slider;

    rowHeight.value = gantt.rowHeight;
    barMargin.value = gantt.barMargin;
    barMargin.max = gantt.rowHeight / 2 - 5;
    duration.value = gantt.transitionDuration;
  };

  onSettingsRowHeightChange: SliderListenersTypes["input"] = ({ value }) => {
    this.gantt.rowHeight = value;

    const button = this.widgetMap.settingsButton as Button,
      menu = button.menu as Menu,
      slider = menu.widgetMap.barMargin as Slider;

    slider.max = value / 2 - 5;
  };

  onSettingsMarginChange: SliderListenersTypes["input"] = ({ value }) =>
    (this.gantt.barMargin = value);

  onSettingsDurationChange: SliderListenersTypes["input"] = ({ value }) => {
    this.gantt.transitionDuration = value;
    this.styleNode.innerHTML = `.b-animating .b-gantt-task-wrap { transition-duration: ${value / 1000}s !important; }`;
  };

  onCriticalPathsClick: ButtonListenersTypes["click"] = ({ source }) =>
    (this.gantt.features.criticalPaths.disabled = !source.pressed);

  onShowWBSToggle: MenuItemListenersTypes["item"] = ({ item }) =>
    (((this.gantt.columns as ColumnStore).get("name") as NameColumn).showWbs =
      item.checked);

  onExportExcelClick: ButtonListenersTypes["click"] = ({ source }) => {
    this.gantt.features.excelExporter.export({
      filename: "gantt-export-" + new Date().toISOString(),
      csv: true,
    });
  };

  // endregion
}

// Register this widget type with its Factory
GanttToolbar.initClass();
