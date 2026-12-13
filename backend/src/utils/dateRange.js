/**
 * Parses a "YYYY-MM-DD" query param as a local calendar date at midnight,
 * avoiding the UTC-midnight shift that plain `new Date(string)` introduces.
 * @param {string} dateString
 * @returns {Date}
 */
function parseDateFrom(dateString) {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day, 0, 0, 0, 0);
}

/**
 * Parses a "YYYY-MM-DD" query param as the end of that local calendar day,
 * so a "to" filter includes every record from that day.
 * @param {string} dateString
 * @returns {Date}
 */
function parseDateTo(dateString) {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day, 23, 59, 59, 999);
}

module.exports = {
  parseDateFrom,
  parseDateTo,
};
