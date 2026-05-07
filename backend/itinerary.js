export function generatePlan(hours, places, routes) {
  let total = 0;
  let plan = [];
  let prev = null;

  for (let place of places) {
    let travel = 0;

    if (prev) {
      let route = routes.find(r => r.from === prev.id && r.to === place.id);
      travel = route ? route.travel_min : 15;
    }

    let needed = place.visit_duration_hr + travel / 60;

    if (total + needed <= hours) {
      if (travel > 0) {
        plan.push(`Travel to ${place.name} (${travel} mins)`);
      }

      plan.push(`${place.name} (${place.visit_duration_hr} hrs)`);
      total += needed;
      prev = place;
    }
  }

  return plan;
}