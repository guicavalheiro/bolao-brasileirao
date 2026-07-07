export const CHART_COLORS = [
  "#22c55e",
  "#3b82f6",
  "#f59e0b",
  "#a855f7",
  "#ef4444",
  "#06b6d4",
  "#ec4899",
  "#84cc16",
  "#f97316",
  "#6366f1",
];

export function withChartColors<T extends Record<string, unknown>>(
  items: T[],
  colorKey = "fill",
): Array<T & { fill: string }> {
  return items.map((item, i) => ({
    ...item,
    [colorKey]: CHART_COLORS[i % CHART_COLORS.length],
  })) as Array<T & { fill: string }>;
}

export function buildChartConfig(
  items: Array<{ key: string; label: string; color: string }>,
  series?: { key: string; label: string; color?: string },
) {
  const entries: Array<[string, { label: string; color: string }]> = items.map((item) => [
    item.key,
    { label: item.label, color: item.color },
  ]);

  if (series) {
    entries.unshift([
      series.key,
      { label: series.label, color: series.color ?? CHART_COLORS[0] },
    ]);
  }

  return Object.fromEntries(entries);
}

export function getVerticalBarChartLayout(
  labels: string[],
  options: { compact?: boolean } = {},
) {
  const longest = labels.reduce((max, label) => Math.max(max, label.length), 0);
  const compact = options.compact ?? false;

  return {
    height: Math.max(compact ? 220 : 280, labels.length * (compact ? 28 : 34) + 48),
    yAxisWidth: compact
      ? Math.min(72, Math.max(40, Math.ceil(longest * 4)))
      : Math.min(200, Math.max(96, Math.ceil(longest * 6.5))),
  };
}
