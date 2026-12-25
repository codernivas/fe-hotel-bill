interface Props {
  data: [string, number][];
  format: (value: number) => string;
}

export default function BarChart({ data, format }: Props) {
  const max = Math.max(1, ...data.map(([, v]) => v));
  return (
    <div className="ey-chart">
      {data.map(([label, value]) => (
        <button type="button" key={label} className="ey-chart__col" aria-label={`${label}: ${format(value)}`} data-tip={format(value)}>
          <span className="ey-chart__track"><i style={{ height: `${(value / max) * 100}%` }} /></span>
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}