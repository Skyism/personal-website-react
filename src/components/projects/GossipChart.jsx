import { useState } from 'react';
import { Box } from '@mui/material';

// Median time to finish in ms, 16 nodes, 20 trials per point, from docs/figures/csv/allreduce.csv in
// the project repo. null means the median run never finished.
const RUNS = [
  { loss: 0, ring: 322, gossip: 1351 },
  { loss: 10, ring: 1041, gossip: 1486 },
  { loss: 20, ring: 2910, gossip: 1683 },
  { loss: 30, ring: 13080, gossip: 1922 },
  { loss: 40, ring: null, gossip: 2197 },
  { loss: 50, ring: null, gossip: 2800 },
  { loss: 60, ring: null, gossip: 3678 },
  { loss: 70, ring: null, gossip: 4727 },
  { loss: 80, ring: null, gossip: 7762 },
  { loss: 90, ring: null, gossip: 15400 },
];
const HEADLINE = RUNS[3];

const COLORS = {
  gossip: { light: '#0b6fa8', dark: '#4aa8de' },
  ring: { light: '#b8500f', dark: '#d9702e' },
};
const color = (series) => (theme) => COLORS[series][theme.palette.mode];

const MIN_MS = 200;
const MAX_MS = 30000;
const x = (loss) => (loss / 90) * 100;
const y = (ms) => (1 - Math.log(ms / MIN_MS) / Math.log(MAX_MS / MIN_MS)) * 100;
const path = (series) =>
  RUNS.filter((run) => run[series])
    .map((run) => `${x(run.loss)},${y(run[series])}`)
    .join(' ');
const seconds = (ms) => (ms ? `${(ms / 1000).toFixed(1)} s` : 'never');

const label = { position: 'absolute', fontSize: '12px', lineHeight: 1.25, whiteSpace: 'nowrap', pointerEvents: 'none' };

function Key({ series, children }) {
  return (
    <Box component="span" sx={{ whiteSpace: 'nowrap' }}>
      <Box component="span" sx={{ display: 'inline-block', width: '12px', height: '3px', verticalAlign: 'middle', marginRight: '6px', backgroundColor: color(series) }} />
      {children}
    </Box>
  );
}

function Dot({ run, series }) {
  return (
    <Box
      sx={{
        position: 'absolute',
        left: `${x(run.loss)}%`,
        top: `${y(run[series])}%`,
        width: '9px',
        height: '9px',
        margin: '-4.5px 0 0 -4.5px',
        borderRadius: '50%',
        backgroundColor: color(series),
        boxShadow: theme => `0 0 0 2px ${theme.palette.background.paper}`,
        pointerEvents: 'none',
      }}
    />
  );
}

export default function GossipChart({ zoomed }) {
  const [active, setActive] = useState(null);
  const run = active ?? HEADLINE;

  const track = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    const index = Math.round(((event.clientX - box.left) / box.width) * (RUNS.length - 1));
    setActive(RUNS[Math.min(RUNS.length - 1, Math.max(0, index))]);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', lg: 'row' }, gap: { xs: '20px', lg: '40px' } }}>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', columnGap: '16px', fontSize: '12px', lineHeight: 1.5 }}>
          <Box component="span" sx={{ color: 'text.secondary', minWidth: '9ch' }}>
            {run.loss}% lost
          </Box>
          <Key series="ring">
            ring <strong>{seconds(run.ring)}</strong>
          </Key>
          <Key series="gossip">
            gossip <strong>{seconds(run.gossip)}</strong>
          </Key>
        </Box>

        <Box
          role="img"
          aria-label="Line chart of time to finish against share of messages lost. With no loss the ring takes 0.3 seconds and gossip takes 1.4. At 30% loss the ring takes 13.1 seconds and gossip takes 1.9. From 40% loss the ring never finishes, while gossip still finishes at 90%."
          onPointerMove={track}
          onPointerDown={track}
          onPointerLeave={() => setActive(null)}
          sx={{ position: 'relative', height: zoomed ? { xs: '220px', lg: '380px' } : '140px', margin: '10px 8px 0 28px', touchAction: 'pan-y' }}
        >
          <Box
            component="svg"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            sx={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              overflow: 'visible',
              '& *': { vectorEffect: 'non-scaling-stroke', fill: 'none' },
              '& line': { stroke: theme => theme.palette.divider },
              '& polyline': { strokeWidth: 2, strokeLinejoin: 'round', strokeLinecap: 'round' },
            }}
          >
            {[1000, 10000].map((ms) => (
              <line key={ms} x1="0" x2="100" y1={y(ms)} y2={y(ms)} />
            ))}
            <line x1="0" x2="100" y1="100" y2="100" />
            <Box component="line" x1={x(run.loss)} x2={x(run.loss)} y1="0" y2="100" strokeDasharray="3 3" sx={{ '&&': { stroke: theme => theme.palette.text.secondary } }} />
            <Box component="polyline" points={path('ring')} sx={{ stroke: color('ring') }} />
            <Box component="polyline" points={path('gossip')} sx={{ stroke: color('gossip') }} />
          </Box>

          {[1000, 10000].map((ms) => (
            <Box key={ms} sx={{ ...label, right: '100%', top: `${y(ms)}%`, transform: 'translateY(-50%)', paddingRight: '6px', color: 'text.secondary' }}>
              {ms / 1000}s
            </Box>
          ))}
          {run.ring && <Dot run={run} series="ring" />}
          <Dot run={run} series="gossip" />

          <Box sx={{ ...label, left: `${x(30)}%`, top: 0, paddingLeft: '10px' }}>
            ring all-reduce
            <Box sx={{ color: 'text.secondary' }}>never finishes at 40%+</Box>
          </Box>
          <Box sx={{ ...label, left: `${x(50)}%`, top: `${y(2800)}%`, paddingTop: '10px' }}>gossip</Box>
          {!active && (
            <Box sx={{ ...label, left: `${x(30)}%`, top: `${(y(HEADLINE.ring) + y(HEADLINE.gossip)) / 2}%`, transform: 'translateY(-50%)', paddingLeft: '10px', fontSize: '16px', fontWeight: 'bold' }}>
              6.8x
            </Box>
          )}
        </Box>

        <Box sx={{ position: 'relative', height: '16px', margin: '4px 8px 0 28px', color: 'text.secondary' }}>
          {[0, 30, 60, 90].map((loss) => (
            <Box key={loss} sx={{ ...label, left: `${x(loss)}%`, transform: 'translateX(-50%)' }}>
              {loss}%
            </Box>
          ))}
        </Box>
        <Box sx={{ fontSize: '12px', color: 'text.secondary', textAlign: 'center', paddingLeft: '20px' }}>
          messages lost (time on a log scale)
        </Box>
      </Box>

      {zoomed && (
        <Box
          component="table"
          sx={{
            alignSelf: 'flex-start',
            borderCollapse: 'collapse',
            fontSize: '13px',
            '& th, & td': { padding: '5px 0 5px 24px', textAlign: 'right', borderBottom: '1px solid', borderColor: 'divider' },
            '& th:first-of-type, & td:first-of-type': { paddingLeft: 0, textAlign: 'left' },
          }}
        >
          <Box component="caption" sx={{ captionSide: 'bottom', textAlign: 'left', color: 'text.secondary', paddingTop: '8px', maxWidth: '34ch', lineHeight: 1.5 }}>
            Median of 20 runs on 16 nodes, all on one host. The ring resends lost messages over UDP.
          </Box>
          <thead>
            <tr>
              <th scope="col">lost</th>
              <th scope="col">ring</th>
              <th scope="col">gossip</th>
            </tr>
          </thead>
          <tbody>
            {RUNS.map((row) => (
              <Box component="tr" key={row.loss} sx={{ fontWeight: row === HEADLINE ? 'bold' : 'normal' }}>
                <td>{row.loss}%</td>
                <td>{seconds(row.ring)}</td>
                <td>{seconds(row.gossip)}</td>
              </Box>
            ))}
          </tbody>
        </Box>
      )}
    </Box>
  );
}
