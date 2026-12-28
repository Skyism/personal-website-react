import { Box } from '@mui/material';

const STATS = [
  { value: '<100ms', name: 'API response' },
  { value: '99.9%', name: 'uptime' },
  { value: '25+', name: 'API endpoints', zoomedOnly: true },
  { value: '1,000+', name: 'API calls a minute', zoomedOnly: true },
];

export default function CsyncStats({ zoomed }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', lg: zoomed ? 'row' : 'column' }, gap: { xs: '20px', lg: zoomed ? '100px' : '20px' }, lineHeight: 1.4 }}>
      <Box>
        <Box sx={{ fontSize: zoomed ? { xs: '64px', lg: '150px' } : '60px', fontWeight: 'bold', lineHeight: 1, letterSpacing: '-0.05em', color: theme => theme.palette.mode === 'light' ? '#b34a10' : '#ffa673' }}>
          500+
        </Box>
        <Box sx={{ marginTop: '6px', fontSize: zoomed ? '15px' : '13px' }}>daily active users</Box>
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, max-content)', alignContent: 'center', gap: zoomed ? '28px 48px' : '16px 28px' }}>
        {STATS.filter((stat) => zoomed || !stat.zoomedOnly).map(({ value, name }) => (
          <Box key={name}>
            <Box sx={{ fontSize: zoomed ? { xs: '26px', lg: '38px' } : '22px', fontWeight: 'bold', lineHeight: 1.2 }}>{value}</Box>
            <Box sx={{ fontSize: '12px', color: 'text.secondary' }}>{name}</Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
