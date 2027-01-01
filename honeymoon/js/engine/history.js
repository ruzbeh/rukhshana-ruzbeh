// The server keeps only what each send replaced. Walking back from the set in force now rebuilds every earlier one.
export const earlierVersions = (current, sends) => [...(sends || [])].reverse().reduce(({versions, later}, {at, was}) => {
  const answers = {...later};
  Object.entries(was || {}).forEach(([id, entry]) => {
    if (entry) answers[id] = entry;
    else delete answers[id];
  });
  return {versions: [...versions, {at, answers}], later: answers};
}, {versions: [], later: current || {}}).versions;

// One step for every time the trip could have moved: someone sent changes, or both finished an extra round. Newest first.
export function iterations(shared) {
  if (!shared?.sentAt) return [];
  const people = Object.keys(shared.answers);
  const sends = Object.fromEntries(people.map(person => [person,
    [{at: shared.sentAt[person], answers: shared.answers[person]}, ...earlierVersions(shared.answers[person], shared.earlier?.[person])]]));
  const finished = shared.rounds.filter(round => round.answers);
  const bothKnownFrom = Math.max(...people.map(person => sends[person].at(-1).at));
  const moments = [...new Set([...people.flatMap(person => sends[person].map(({at}) => at)), ...finished.map(({doneAt}) => doneAt)])]
    .filter(at => at >= bothKnownFrom).sort((first, second) => second - first);
  return moments.map(at => {
    const inForce = Object.fromEntries(people.map(person => [person, sends[person].find(send => send.at <= at)]));
    return {
      at,
      first: at === bothKnownFrom,
      sentAt: Object.fromEntries(people.map(person => [person, inForce[person].at])),
      changedBy: at === bothKnownFrom ? [] : people.filter(person => inForce[person].at === at),
      rounds: at === bothKnownFrom ? [] : finished.filter(({doneAt}) => doneAt === at).map(round => shared.rounds.indexOf(round) + 1),
      kept: (shared.trips || []).find(trip => trip.at === at) || null,
      shared: {...shared, answers: Object.fromEntries(people.map(person => [person, inForce[person].answers])), rounds: finished.filter(({doneAt}) => doneAt <= at)}
    };
  });
}

export const dayText = at => new Date(at).toLocaleDateString('en-GB', {weekday: 'short', day: 'numeric', month: 'short'}).replace(',', '');
export const timeText = at => new Date(at).toLocaleTimeString('en-GB', {hour: 'numeric', minute: '2-digit', hour12: true}).replace(/\s+/g, ' ');
