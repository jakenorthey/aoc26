import fs from "fs";

const route = fs.readFileSync("two.txt", "utf8");

console.log(route);

const waypoints = "roygbv";

const runRobot = (route: string) => {
  let curWaypoint = "r";

  let totalDistance = 0;
  for (let i = 0; i < route.length; i++) {
    const nextWaypoint = route[i];
    const curWaypointIndex = waypoints.indexOf(curWaypoint);
    const nextWaypointIndex = waypoints.indexOf(nextWaypoint);
    const distance =
      curWaypointIndex < nextWaypointIndex
        ? nextWaypointIndex - curWaypointIndex
        : nextWaypointIndex + 6 - curWaypointIndex;
    curWaypoint = nextWaypoint;
    totalDistance += distance;
  }
  console.log(totalDistance);
};

runRobot(route);

const maximizeRoute = () => {
  const waypointCounts = [0, 0, 0, 0, 0, 0];
  for (let i = 0; i < route.length; i++) {
    const nextWaypoint = route[i];
    const nextWaypointIndex = waypoints.indexOf(nextWaypoint);
    waypointCounts[nextWaypointIndex]++;
  }
  let optimizedRoute = "r".repeat(waypointCounts[0]);
  for (let i = 5; i > 0; i--) {
    optimizedRoute += waypoints[i].repeat(waypointCounts[i]);
  }
  runRobot(optimizedRoute);
};

maximizeRoute();
