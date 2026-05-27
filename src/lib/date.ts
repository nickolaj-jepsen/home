const longDate = new Intl.DateTimeFormat("en-GB", { dateStyle: "long" });

export function formatDate(date: Date) {
  return {
    iso: date.toISOString().slice(0, 10),
    label: longDate.format(date),
  };
}
