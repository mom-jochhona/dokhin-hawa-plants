export function getPitLocation(pit) {
  return `${pit.location.section} / ${pit.location.position}`;
}

export function getDate(dateString) {
  // dateString is in YYYYMMDD format.
  const match = dateString.match(/^(\d{4})(\d{2})(\d{2})$/);
  if (!match) return dateString;

  const [, year, month, day] = match;
  const date = new Date(Number(year), Number(month) - 1, Number(day));

  // Reject impossible dates rather than displaying a misleading date.
  if (
    date.getFullYear() !== Number(year) ||
    date.getMonth() !== Number(month) - 1 ||
    date.getDate() !== Number(day)
  ) {
    return dateString;
  }

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  }).format(date);
}
