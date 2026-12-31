// Shape of src/data/performance.json, written by CynolycusBot's scripts/public_site/export.py.
// Every value is a percent; the export holds no dollar amounts.
export type Point = [date: string, value: number];

export interface Trade {
  closed: string;
  opened: string | null;
  ticker: string;
  type: string;
  return: number | null; // on the cost of what was sold; null when the cost was zero
  impact: number; // percent of the account's starting value
  exit: string;
}

export interface Module {
  key: string;
  label: string;
  about: string;
  series: Point[]; // cumulative realized result, percent of the account's starting value
  contribution: number;
  closed: number;
  win_rate: number | null;
  last_closed: string | null;
  trades: Trade[];
}

export interface Performance {
  schema: number;
  generated_at: string;
  as_of: string;
  account: { series: Point[] };
  spy: Point[];
  modules: Module[];
}

const DATE = new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', month: 'short', day: 'numeric', year: 'numeric' });
export const day = (iso: string) => DATE.format(new Date(iso + 'T00:00:00Z'));

export const pct = (value: number | null, digits = 1) => {
  if (value === null) return 'n/a';
  const text = Math.abs(value).toFixed(digits);
  if (Number(text) === 0) return text + '%';
  return (value > 0 ? '+' : '−') + text + '%';
};

/** Largest fall from a prior high, for a series of percent changes that compound (account, SPY). */
export function maxDrawdown(series: Point[]): number {
  let peak = -Infinity;
  let worst = 0;
  for (const [, value] of series) {
    const level = 1 + value / 100;
    peak = Math.max(peak, level);
    worst = Math.min(worst, level / peak - 1);
  }
  return worst * 100;
}
