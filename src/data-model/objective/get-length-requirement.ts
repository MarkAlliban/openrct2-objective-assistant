export const getLengthRequirement = (objective: ScenarioObjective): number | null => {
  if (objective.length) return objective.length;

  // Before 0.5.7, objective.length was declared but not populated.
  // There are only 4 official scenarios that use this objective:
  if (scenario.name === "Octagon Park") return 1200;
  if (scenario.name === "Nevermore Park") return 1400;
  if (scenario.name === "Ghost Town") return 1200;
  if (scenario.name === "Rollercoaster Heaven") return 1000;

	// Before 0.5.7, for custom scenarios, we don't know the length.
  return null;
};
