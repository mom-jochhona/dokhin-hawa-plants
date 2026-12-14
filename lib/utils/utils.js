export function getPitLocation(pit) {
  return `${pit.location.section} / ${pit.location.position}`;
}

export function getDate(dateString) {
  // dateString is in YYYYMMDD format.
  const date = parseDate(dateString);

  if (date === null) {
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

export function getPlantAge(plantationDateString, photographDateString) {
  const plantationDate = parseDate(plantationDateString);
  const photographDate = parseDate(photographDateString);

  if (!plantationDate || !photographDate || plantationDate > photographDate)
    return "";

  let months =
    (photographDate.getUTCFullYear() - plantationDate.getUTCFullYear()) * 12 +
    photographDate.getUTCMonth() -
    plantationDate.getUTCMonth();

  if (months < 1) {
    const days = Math.floor((photographDate - plantationDate) / 86400000);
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

export function setVisible(element, visible) {
  element.hidden = !visible;
}
