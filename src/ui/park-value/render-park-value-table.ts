import { UI_VALUE_HEIGHT, WINDOW_HEIGHT, WINDOW_WIDTH } from "../../constants";
import { TObjectiveAssistant } from "../../data-model/objective-assistant";
import { renderSortingButtons } from "../../helpers/render-sorting-buttons";

export const renderParkValueTable = (
	objectiveAssistant: TObjectiveAssistant,
  y: number,
  clickRow: Function,
  tableWidth = WINDOW_WIDTH,
) => {
  // Get the columns to display
  const cols = [
    {
      header: "Ride",
      canSort: true,
    },
    {
      header: "Riders",
      width: 40,
      canSort: true,
    },
    {
      header: "Bonus",
      width: 50,
      canSort: true,
    },
    {
      header: "Base",
      width: 70,
      canSort: true,
    },
    {
      header: "Value",
      width: 70,
      canSort: true,
    },
  ];

  // Add auto-width to any that don't have width specified
  const usedWidth = cols.reduce((a, c) => a + (c.width || 0), 0);
  const colsToShare = cols.reduce((a, c) => a + (c.width ? 0 : 1), 0);
  if (colsToShare)
    cols.forEach((c) => {
      if (!c.width) c.width = (tableWidth - 10 - usedWidth) / colsToShare;
    });

  // Make sorting buttons
  const widgets = renderSortingButtons(objectiveAssistant, cols, y);

  // Add the rides list
  widgets.push({
    name: "listRides",
    type: "listview",
    x: 5,
    y: y + UI_VALUE_HEIGHT,
    width: tableWidth - 10,
    height: WINDOW_HEIGHT - y - UI_VALUE_HEIGHT - 5,
    isStriped: true,
    canSelect: false,
    columns: cols,
    items: [],
    onClick: (row: number, col: number) => clickRow(row, col),
  });

  return widgets;
};
