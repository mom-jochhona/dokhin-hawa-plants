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

function parseDate(dateString) {
  const match = /^(\d{4})(\d{2})(\d{2})$/.exec(dateString || "");
  if (!match) return null;

  const [, year, month, day] = match.map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }

  return date;
}

export function getPlantAge(plantationDate, photoDate) {
  const planted = parseDate(plantationDate);
  const photographed = parseDate(photoDate);

  if (!planted || !photographed || planted > photographed) return "";

  let months =
    (photographed.getUTCFullYear() - planted.getUTCFullYear()) * 12 +
    photographed.getUTCMonth() -
    planted.getUTCMonth();

  if (months < 1) {
    const days = Math.floor((photographed - planted) / 86400000);
    return `${days} ${days === 1 ? "day" : "days"}`;
  }

  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;
  const parts = [];

  if (years) parts.push(`${years} ${years === 1 ? "year" : "years"}`);
  if (remainingMonths) {
    parts.push(
      `${remainingMonths} ${remainingMonths === 1 ? "month" : "months"}`,
    );
  }

  return parts.join(", ");
}
