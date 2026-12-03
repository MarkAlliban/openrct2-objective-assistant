export const clickRideWindow = (rideId: number | undefined) => {
  if (rideId === undefined) return;
  const ride = map.getRide(rideId);
  if (ride && ride.stations.length > 0) {
    const tile = ride.stations[0].start;
    ui.mainViewport.scrollTo(tile);
  }
};
