import {
  API_VERSION_SECTION_LENGTH_FIX,
  INFO_COLOUR,
  SUCCESS_COLOUR,
} from "../../constants";
import { getRideName, getTypeName } from "../../helpers/list-elements";
import {
  updateTimeData,
  updateWidget,
  updateWidgetList,
} from "../../helpers/update-widgets";
import { TObjectiveAssistant } from "../../data-model/objective-assistant";
import { TRideExtended } from "../../data-model/rides/get-extended-rides";

const renderGuestsTableRow = (ride: TRideExtended) => {
  const cols: string[] = [
    getRideName(ride),
    getTypeName(ride),
    `${ride.typeData.bonusValue}`,
  ];
  return cols;
};

export const displayGuests = (
  window: Window,
  objectiveAssistant: TObjectiveAssistant,
) => {
  const { objective, rides } = objectiveAssistant;

  // Calculate soft guest cap
  let softGuestCapPotential = rides.reduce((a: number, ride) => {
    const {
      typeData: { bonusValue = 0 },
    } = ride;
    return a + bonusValue;
  }, 0);
  let softGuestCapRealtime = rides.reduce((a: number, ride) => {
    const {
      typeData: { bonusValue = 0 },
    } = ride;
    return ride.ride.status === "open" && ride.breakdown === "none"
      ? a + bonusValue
      : a;
  }, 0);
  // Harder guest generation
  const harderWidget: LabelWidget = window.findWidget("labelHarder");
  if (park.getFlag("difficultGuestGeneration")) {
    if (!harderWidget.isVisible) harderWidget.isVisible = true;
    if (softGuestCapPotential > 1000) {
      softGuestCapPotential = 1000;
      softGuestCapRealtime = 1000;
    }
    rides.forEach((ride: TRideExtended) => {
      if (
        ((context.apiVersion >= API_VERSION_SECTION_LENGTH_FIX
          ? ride.ride.stations[0].segmentLength
          : ride.ride.rideLength) || 0) >= 600 &&
        (ride.ride.excitement || 0) >= 600
      ) {
        const {
          typeData: { bonusValue = 0 },
        } = ride;
        softGuestCapPotential += bonusValue * 2;
        if (ride.ride.status === "open" && ride.breakdown === "none")
          softGuestCapRealtime += bonusValue * 2;
      }
    });
  } else if (harderWidget.isVisible) harderWidget.isVisible = false;

  // Update current guests
  const colour =
    objective.guests && park.guests >= objective.guests ? SUCCESS_COLOUR : "";
  updateWidget(
    window,
    "textGuests",
    `${colour}${park.guests}${objective.guests ? ` / ${objective.guests}` : ""}`,
  );

  // Update the soft guest caps
  const capColour =
    objective.guests && park.suggestedGuestMaximum >= objective.guests
      ? SUCCESS_COLOUR
      : "";
  updateWidget(
    window,
    "textSoftGuestCap",
    `${capColour}${park.suggestedGuestMaximum} / ${softGuestCapPotential}${softGuestCapRealtime === park.suggestedGuestMaximum ? "" : ` => ${softGuestCapRealtime}`}`,
  );

  // Update time limit indicator
  updateTimeData(window, objective, true);

  // Combine stalls and facilities into one line each
  const { stallCount, stallBonus, facilityCount, facilityBonus } = rides.reduce(
    (
      a: {
        stallCount: number;
        stallBonus: number;
        facilityCount: number;
        facilityBonus: number;
      },
      ride: TRideExtended,
    ) => {
      const {
        typeData: { bonusValue = 0 },
      } = ride;
      return {
        stallCount:
          a.stallCount + (ride.ride.classification === "stall" ? 1 : 0),
        stallBonus:
          a.stallBonus +
          (ride.ride.classification === "stall" ? bonusValue : 0),
        facilityCount:
          a.facilityCount + (ride.ride.classification === "facility" ? 1 : 0),
        facilityBonus:
          a.facilityBonus +
          (ride.ride.classification === "facility" ? bonusValue : 0),
      };
    },
    { stallCount: 0, stallBonus: 0, facilityCount: 0, facilityBonus: 0 },
  );
  const stallsRow = stallCount
    ? [
        [
          `${INFO_COLOUR}Stalls`,
          `${INFO_COLOUR}x${stallCount}`,
          `${INFO_COLOUR}${stallBonus}`,
        ],
      ]
    : [];
  const facilitiesRow = facilityCount
    ? [
        [
          `${INFO_COLOUR}Facilities`,
          `${INFO_COLOUR}x${facilityCount}`,
          `${INFO_COLOUR}${facilityBonus}`,
        ],
      ]
    : [];

  const ridesFiltered = rides.filter(
    (ride: TRideExtended) =>
      !["stall", "facility"].includes(ride.ride.classification),
  );

  // Update ride list widget
  updateWidgetList(window, "listRides", [
    ...ridesFiltered.map((ride: TRideExtended) => renderGuestsTableRow(ride)),
    ...stallsRow,
    ...facilitiesRow,
  ]);

  // Return the ride IDs
  return ridesFiltered.map((ride: TRideExtended) => ride.ride.id);
};
