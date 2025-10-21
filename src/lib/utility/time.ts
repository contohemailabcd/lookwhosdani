/**
 * Convert UTC time to Jakarta timezone (Asia/Jakarta)
 * @param date - Date object or ISO string
 * @returns ISO string in Jakarta timezone
 */
const toJakartaTime = (date: Date | string = new Date()): string => {
  const dateObj = typeof date === "string" ? new Date(date) : date;

  // Format ke timezone Jakarta
  const jakartaTime = new Date(
    dateObj.toLocaleString("en-US", { timeZone: "Asia/Jakarta" })
  );

  return jakartaTime.toISOString();
};

/**
 * Get current time in Jakarta timezone
 * @returns ISO string in Jakarta timezone
 */
const getNowJakarta = (): string => {
  return toJakartaTime();
};

export { toJakartaTime, getNowJakarta };
