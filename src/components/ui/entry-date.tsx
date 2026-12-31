const monthYear = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

export function EntryDate({ date }: { date: string }) {
  return <time dateTime={date}>{date.length === 4 ? date : monthYear.format(new Date(date))}</time>;
}
