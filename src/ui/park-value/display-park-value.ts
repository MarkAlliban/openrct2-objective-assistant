import { INFO_COLOUR, SUCCESS_COLOUR } from "../../constants";
import { formatCurrency } from "../../helpers/format-currency";
import {
  getBaseValueString,
  getRideName,
  getRidersString,
  getValueString,
} from "../../helpers/list-elements";
import {
  updateTimeData,
  updateWidget,
  updateWidgetList,
} from "../../helpers/update-widgets";
import { TObjectiveAssistant } from "../../data-model/objective-assistant";
import { TRideExtended } from "../../data-model/rides/get-extended-rides";

const renderParkValueTableRow = (ride: TRideExtended) => {
  const {
    typeData: { bonusValue = 0 },
  } = ride;
  const cols: string[] = [
    getRideName(ride),
    getRidersString(ride),
    `${bonusValue}`,
    getBaseValueString(ride),
    getValueString(ride),
  ];
  return cols;
};

export const displayParkValue = (
  window: Window,
  objectiveAssistant: TObjectiveAssistant,
) => {
  const { objective } = objectiveAssistant;

  const rides = objectiveAssistant.rides.filter(
    (ride) => ride.ride.classification === "ride",
  );

  const guestsRow =
    park.guests > 0
      ? [
          [
            `${INFO_COLOUR}Guests`,
            `${INFO_COLOUR}${park.guests}`,
            `${INFO_COLOUR}7`,
            `${INFO_COLOUR}${formatCurrency(park.guests * 70)}`,
            `${INFO_COLOUR}${formatCurrency(park.guests * 70)}`,
          ],
        ]
      : [];

  const parkValue =
    10 *
      rides.reduce(
        (a: number, ride) => a + (ride.finances?.valueCalculated || 0),
        0,
      ) +
    park.guests * 70;
  // Update park value widget
  const text = objective.parkValue
    ? `${parkValue >= objective.parkValue ? SUCCESS_COLOUR : ""}${formatCurrency(parkValue)} / ${formatCurrency(objective.parkValue)}`
    : `${formatCurrency(parkValue)}`;
  updateWidget(window, "textParkValue", text);

  // Update time limit indicator
  updateTimeData(window, objective, true);

  // Update ride list widget
  updateWidgetList(window, "listRides", [
    ...rides.map((ride: TRideExtended) => renderParkValueTableRow(ride)),
    ...guestsRow,
  ]);

  // Return the ride IDs
  return rides.map((ride: TRideExtended) => ride.ride.id);
};
