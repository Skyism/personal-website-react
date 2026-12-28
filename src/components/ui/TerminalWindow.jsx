import { Box, Typography } from '@mui/material';

export default function TerminalWindow({ title, children, sx, bodySx }) {
  const isLight = (theme) => theme.palette.mode === 'light';

  return (
    <Box
      sx={{
        border: '2px solid',
        borderColor: 'text.primary',
        borderRadius: '6px',
        overflow: 'hidden',
        backgroundColor: theme => isLight(theme) ? '#ffffff' : '#0d0d0d',
        boxShadow: theme => isLight(theme) ? '4px 4px 0 #ccc' : '4px 4px 0 #333',
        ...sx,
      }}
    >
      <Box
        sx={{
          backgroundColor: theme => isLight(theme) ? '#ddd' : '#333',
          borderBottom: '1px solid',
          borderColor: theme => isLight(theme) ? '#bbb' : '#555',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '6px 12px',
        }}
      >
        {[0, 1, 2].map((dot) => (
          <Box
            key={dot}
            sx={{
              width: '12px',
              height: '12px',
              flexShrink: 0,
              borderRadius: '50%',
              backgroundColor: theme => isLight(theme) ? '#bbb' : '#666',
              border: '1px solid',
              borderColor: theme => isLight(theme) ? '#aaa' : '#555',
            }}
          />
        ))}
        <Typography sx={{ fontSize: '13px', color: 'text.secondary', marginLeft: '8px', fontFamily: 'monospace' }}>
          {title}
        </Typography>
      </Box>
      <Box sx={{ padding: '16px', fontFamily: 'monospace', ...bodySx }}>{children}</Box>
    </Box>
  );
}

export function Prompt({ children }) {
  return (
    <Typography component="div" sx={{ fontFamily: 'monospace', color: 'text.primary' }}>
      <Box component="span" sx={{ color: theme => theme.palette.mode === 'light' ? '#555' : '#aaa' }}>
        jshen@cmu:~$
      </Box>{' '}
      {children}
    </Typography>
  );
}
