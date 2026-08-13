import { useMemo, useState } from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { roundTo } from '../../lib/bmi.js';
import { formatDate, formatTickForGranularity } from '../../utils/formatDate.js';
import { GRANULARITIES, aggregateHistory, movingAverage } from '../../lib/chartAggregation.js';
import SegmentedControl from '../common/SegmentedControl.jsx';

function ChartTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;
  const point = payload[0].payload;
  // Projection-line points store their value under `projBmi`, not `bmi` —
  // fall back so hovering the dashed goal line doesn't render "NaN".
  const value = point.bmi ?? point.projBmi;
  if (value == null) return null;
  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip__date">{formatDate(new Date(point.t).toISOString())}</div>
      <div className="chart-tooltip__value">
        {roundTo(value, 1)} <span>kg/m²{point.bmi == null && ' (projected)'}</span>
      </div>
    </div>
  );
}

function makeEndLabelDot(dataLength) {
  return function EndLabelDot(props) {
    const { cx, cy, index, value } = props;
    const isLast = index === dataLength - 1;
    return (
      <g key={`dot-${index}`}>
        <circle cx={cx} cy={cy} r={isLast ? 5 : 4} fill="var(--bg)" stroke="var(--neon-blue)" strokeWidth={2} />
        {isLast && (
          <text x={cx} y={cy - 16} textAnchor="middle" className="chart-end-label">
            {roundTo(value, 1)}
          </text>
        )}
      </g>
    );
  };
}

// goalProjection (optional): { latest: {t, bmi}, projected: {t, bmi} } — draws
// a dashed line from the latest real point to the projected goal point.
export default function HistoryChart({ history, goalProjection }) {
  const [granularity, setGranularity] = useState('day');

  const data = useMemo(() => aggregateHistory(history, granularity), [history, granularity]);
  const maData = useMemo(
    () => (granularity === 'day' ? movingAverage(history, 7) : []),
    [history, granularity]
  );

  if (history.length < 2) {
    return (
      <div className="empty-state">
        <p>Add at least two measurements to see your BMI trend line.</p>
      </div>
    );
  }

  const projectionData = goalProjection
    ? [
        { t: goalProjection.latest.t, projBmi: goalProjection.latest.bmi },
        { t: goalProjection.projected.t, projBmi: goalProjection.projected.bmi },
      ]
    : null;

  const allT = [...data.map((d) => d.t), ...(projectionData ? projectionData.map((d) => d.t) : [])];
  const minT = Math.min(...allT);
  const maxT = Math.max(...allT);
  const ONE_DAY_MS = 24 * 60 * 60 * 1000;
  // A numeric axis with a zero-width domain (e.g. Month/Year view when every
  // entry aggregates into a single bucket) breaks Recharts' scale — pad it.
  const domain = minT === maxT ? [minT - ONE_DAY_MS, maxT + ONE_DAY_MS] : [minT, maxT];

  return (
    <div>
      <div className="chart-toolbar">
        <SegmentedControl
          options={GRANULARITIES}
          value={granularity}
          onChange={setGranularity}
          ariaLabel="Chart granularity"
        />
      </div>
      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart margin={{ top: 24, right: 20, left: -16, bottom: 0 }}>
            <CartesianGrid stroke="var(--border)" vertical={false} />
            <XAxis
              dataKey="t"
              type="number"
              domain={domain}
              tickFormatter={(t) => formatTickForGranularity(new Date(t).toISOString(), granularity)}
              tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
              axisLine={{ stroke: 'var(--border)' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              width={34}
            />
            <Tooltip content={<ChartTooltip />} cursor={{ stroke: 'var(--border-strong)', strokeWidth: 1 }} />
            <Line
              data={data}
              type="monotone"
              dataKey="bmi"
              stroke="var(--neon-blue)"
              strokeWidth={2}
              isAnimationActive
              dot={makeEndLabelDot(data.length)}
              activeDot={{ r: 6, fill: 'var(--neon-blue)', stroke: 'var(--bg)', strokeWidth: 2 }}
            />
            {maData.length > 0 && (
              <Line
                data={maData}
                type="monotone"
                dataKey="bmi"
                stroke="var(--neon-blue-bright)"
                strokeWidth={1.5}
                strokeDasharray="4 3"
                dot={false}
                isAnimationActive={false}
              />
            )}
            {projectionData && (
              <Line
                data={projectionData}
                type="linear"
                dataKey="projBmi"
                stroke="var(--cat-overweight)"
                strokeWidth={2}
                strokeDasharray="6 4"
                dot={{ r: 4, fill: 'var(--bg)', stroke: 'var(--cat-overweight)', strokeWidth: 2 }}
                isAnimationActive={false}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
      {maData.length > 0 && (
        <p className="chart-legend-note">
          <span className="chart-legend-swatch chart-legend-swatch--ma" /> 7-day moving average
        </p>
      )}
      {projectionData && (
        <p className="chart-legend-note">
          <span className="chart-legend-swatch chart-legend-swatch--goal" /> Projected path to goal
        </p>
      )}
    </div>
  );
}
