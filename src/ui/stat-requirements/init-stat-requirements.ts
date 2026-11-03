import {
  API_VERSION_SECTION_LENGTH_FIX,
  ICONS,
  INFO_COLOUR,
  UI_VALUE_HEIGHT,
  UI_VALUE_WIDTH,
  WINDOW_HEIGHT,
  WINDOW_WIDTH,
} from "../../constants";
import { TObjectiveAssistant } from "../../data-model/objective-assistant";
import { renderStatRequirementsTable } from "./render-stat-requirements-table";

export const REQUIREMENT_DETAILS_WIDTH = 150;
export const ICON_SIZE = 16;
export const MAX_STAT_REQUIREMENTS = 6;

export const initStatRequirements = (
  objectiveAssistant: TObjectiveAssistant,
  clickRow: Function,
) => {
  const newArray: number[] = [...Array(MAX_STAT_REQUIREMENTS).keys()];
  const requirementWidgets: any = [];
  newArray.forEach((index) => {
    requirementWidgets.push({
      name: `iconRequirement${index + 1}`,
      type: "button",
      x: WINDOW_WIDTH - REQUIREMENT_DETAILS_WIDTH,
      y: 58 + UI_VALUE_HEIGHT * 2 + ICON_SIZE * index,
      width: ICON_SIZE,
      height: ICON_SIZE,
      image: 29380,
      isVisible: false,
    });
    requirementWidgets.push({
      name: `labelRequirement${index + 1}`,
      type: "label",
      x: WINDOW_WIDTH - REQUIREMENT_DETAILS_WIDTH + 30,
      y: 58 + UI_VALUE_HEIGHT * 2 + ICON_SIZE * index + 6,
      width: REQUIREMENT_DETAILS_WIDTH,
      height: UI_VALUE_HEIGHT * 2,
      text: "",
      isVisible: false,
    });
  });

  const widgets = [
    {
      name: "labelRideName",
      type: "label",
      x: WINDOW_WIDTH - REQUIREMENT_DETAILS_WIDTH + 33,
      y: 75 + UI_VALUE_HEIGHT,
      width: 70,
      height: UI_VALUE_HEIGHT,
      text: "Select a ride",
    },
    {
      name: "labelStatRequirements",
      type: "label",
      x: 150,
      y: 50,
      width: UI_VALUE_WIDTH,
      height: UI_VALUE_HEIGHT,
      text: "Stat requirements",
    },
    {
      name: "groupDetails",
      type: "groupbox",
      x: WINDOW_WIDTH - REQUIREMENT_DETAILS_WIDTH - 5,
      y: 50 + UI_VALUE_HEIGHT,
      width: REQUIREMENT_DETAILS_WIDTH,
      height: 55,
      text: "Requirements",
    },
    ...requirementWidgets.flat(),
    {
      name: "overrideNote",
      type: "label",
      x: WINDOW_WIDTH - REQUIREMENT_DETAILS_WIDTH + 5,
      y: WINDOW_HEIGHT - 30,
      width: REQUIREMENT_DETAILS_WIDTH - 10,
      height: UI_VALUE_HEIGHT * 2,
      text: `${INFO_COLOUR}* Not required when ride\nhas at least one inversion`,
      isVisible: false,
    },
    {
      name: "lengthNote",
      type: "label",
      x: WINDOW_WIDTH - REQUIREMENT_DETAILS_WIDTH + 5,
      y: WINDOW_HEIGHT - 30,
      width: REQUIREMENT_DETAILS_WIDTH - 10,
      height: UI_VALUE_HEIGHT * 2,
      text: `${INFO_COLOUR}* ${context.apiVersion >= API_VERSION_SECTION_LENGTH_FIX ? "For multi-station rides\nuse only the 1st section" : "Multi-station rides may\ncalculate length wrong!"}`,
      isVisible: false,
    },

    ...renderStatRequirementsTable(
      objectiveAssistant,
      55 + UI_VALUE_HEIGHT,
      clickRow,
      WINDOW_WIDTH - REQUIREMENT_DETAILS_WIDTH - 5,
    ),
  ];

  return {
    image: ICONS.stats,
    widgets,
  };
};
