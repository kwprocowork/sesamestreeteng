export function allowedStories(lessons,settings,completed=[]){const all=Object.keys(lessons),chosen=Array.isArray(settings.storyChoices)?settings.storyChoices.filter(id=>all.includes(id)):all,eligible=chosen.length?chosen:all,fresh=eligible.filter(id=>!completed.includes(id));return fresh.length?fresh:eligible;}

export function normalizeStoryPlan(plan, lessons) {
  if (!Array.isArray(plan)) return [null, null];
  const valid = id => typeof id === 'string' && Object.hasOwn(lessons, id);
  const first = valid(plan?.[0]) ? plan[0] : null;
  const second = valid(plan?.[1]) && plan[1] !== first ? plan[1] : null;
  return [first, second];
}

export function storyJourneyOptions(venues, plan, completedCount) {
  const reserved = completedCount === 0 ? plan[1] : null;
  const unreserved = reserved ? venues.filter(venue => venue.id !== reserved) : venues;
  const choices = unreserved.length ? unreserved : venues;
  return {choices, planned: choices.find(venue => venue.id === plan[completedCount])};
}

export function resolveStoryJourney(venues, plan, state) {
  const {choices, planned} = storyJourneyOptions(venues, plan, state.completed.length);
  const preset = planned?.id ?? null;
  const previousPreset = state.journeyPreset ?? null;
  const saved = choices.find(venue => venue.id === state.journeyDestination &&
    (preset ? venue.id === preset : previousPreset === null));
  return {choices, planned, preset, saved};
}
