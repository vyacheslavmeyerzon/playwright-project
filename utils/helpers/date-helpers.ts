/**
 * Get current date in specified format
 * @param format - Date format (default: 'YYYY-MM-DD')
 */
export function getCurrentDate(format = 'YYYY-MM-DD'): string {
  const date = new Date();
  return formatDate(date, format);
}

/**
 * Get current date and time
 * @param format - DateTime format
 */
export function getCurrentDateTime(format = 'YYYY-MM-DD HH:mm:ss'): string {
  const date = new Date();
  return formatDate(date, format);
}

/**
 * Format date to string
 * @param date - Date object
 * @param format - Desired format
 */
export function formatDate(date: Date, format: string): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');

  return format
    .replace('YYYY', String(year))
    .replace('MM', month)
    .replace('DD', day)
    .replace('HH', hours)
    .replace('mm', minutes)
    .replace('ss', seconds);
}

/**
 * Add days to date
 * @param date - Date object
 * @param days - Number of days to add (can be negative)
 */
export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

/**
 * Add months to date
 * @param date - Date object
 * @param months - Number of months to add (can be negative)
 */
export function addMonths(date: Date, months: number): Date {
  const result = new Date(date);
  result.setMonth(result.getMonth() + months);
  return result;
}

/**
 * Add years to date
 * @param date - Date object
 * @param years - Number of years to add (can be negative)
 */
export function addYears(date: Date, years: number): Date {
  const result = new Date(date);
  result.setFullYear(result.getFullYear() + years);
  return result;
}

/**
 * Get date X days from now
 * @param days - Number of days (positive for future, negative for past)
 * @param format - Date format
 */
export function getDateFromNow(days: number, format = 'YYYY-MM-DD'): string {
  const date = addDays(new Date(), days);
  return formatDate(date, format);
}

/**
 * Get first day of month
 * @param date - Date object
 */
export function getFirstDayOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

/**
 * Get last day of month
 * @param date - Date object
 */
export function getLastDayOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
}

/**
 * Check if date is weekend
 * @param date - Date object
 */
export function isWeekend(date: Date): boolean {
  const day = date.getDay();
  return day === 0 || day === 6;
}

/**
 * Check if date is weekday
 * @param date - Date object
 */
export function isWeekday(date: Date): boolean {
  return !isWeekend(date);
}

/**
 * Get difference in days between two dates
 * @param date1 - First date
 * @param date2 - Second date
 */
export function getDaysDifference(date1: Date, date2: Date): number {
  const diffTime = Math.abs(date2.getTime() - date1.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * Parse date string
 * @param dateString - Date string
 * @param format - Date format
 */
export function parseDate(dateString: string, format = 'YYYY-MM-DD'): Date {
  // Simple parser for common formats
  if (format === 'YYYY-MM-DD') {
    const [year, month, day] = dateString.split('-').map(Number);
    return new Date(year, month - 1, day);
  }
  if (format === 'DD/MM/YYYY') {
    const [day, month, year] = dateString.split('/').map(Number);
    return new Date(year, month - 1, day);
  }
  if (format === 'MM/DD/YYYY') {
    const [month, day, year] = dateString.split('/').map(Number);
    return new Date(year, month - 1, day);
  }
  return new Date(dateString);
}

/**
 * Get age from birth date
 * @param birthDate - Birth date
 */
export function getAge(birthDate: Date): number {
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
}

/**
 * Check if date is in the past
 * @param date - Date to check
 */
export function isInPast(date: Date): boolean {
  return date < new Date();
}

/**
 * Check if date is in the future
 * @param date - Date to check
 */
export function isInFuture(date: Date): boolean {
  return date > new Date();
}

/**
 * Get timestamp
 */
export function getTimestamp(): number {
  return Date.now();
}

/**
 * Get formatted timestamp for filenames
 */
export function getTimestampForFilename(): string {
  return formatDate(new Date(), 'YYYY-MM-DD_HH-mm-ss');
}
