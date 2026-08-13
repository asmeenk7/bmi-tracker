export function formatDate(isoString) {
  const date = new Date(isoString);
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatDateShort(isoString) {
  const date = new Date(isoString);
  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
  });
}

export function formatTickForGranularity(isoString, granularity) {
  const date = new Date(isoString);
  if (granularity === 'year') {
    return date.toLocaleDateString(undefined, { year: 'numeric' });
  }
  if (granularity === 'month') {
    return date.toLocaleDateString(undefined, { month: 'short', year: '2-digit' });
  }
  return formatDateShort(isoString);
}
