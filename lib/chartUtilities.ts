export type ChartDatum = { label: string; value: number };

export function parseChartData(input: string): ChartDatum[] {
  const rows = input.split(/\r?\n/).map((row) => row.trim()).filter(Boolean);
  if (rows.length < 2) throw new Error("Enter at least two label and value rows.");
  if (rows.length > 30) throw new Error("Charts support up to 30 data rows.");
  return rows.map((row, index) => {
    const separator = row.lastIndexOf(","); if (separator < 1) throw new Error(`Row ${index + 1} must use Label, Value.`);
    const label = row.slice(0, separator).trim(); const value = Number(row.slice(separator + 1).trim());
    if (!label) throw new Error(`Row ${index + 1} needs a label.`); if (!Number.isFinite(value)) throw new Error(`Row ${index + 1} needs a valid number.`);
    return { label, value };
  });
}

export function chartDomain(data: ChartDatum[]) {
  const values = data.map(({ value }) => value); const min = Math.min(0, ...values); const max = Math.max(0, ...values);
  return min === max ? { min: min - 1, max: max + 1 } : { min, max };
}
