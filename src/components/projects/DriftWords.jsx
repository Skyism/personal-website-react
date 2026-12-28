import { useRef } from 'react';
import { Box } from '@mui/material';
import { keyframes } from '@mui/material/styles';
import { useInView, useReducedMotion } from 'framer-motion';

const WORDS = ['today', 'rain', 'tired', 'better', 'home', 'again', 'slowly', 'grateful', 'night', 'tea', 'quiet', 'walk'];
const LOOP_SECONDS = 26;

const drift = keyframes`
  from { transform: translate(-50%, -50%) translateZ(-380px); opacity: 0; }
  35% { opacity: 1; }
  75% { opacity: 1; }
  to { transform: translate(-50%, -50%) translateZ(120px); opacity: 0; }
`;

export default function DriftWords({ zoomed, paused }) {
  const ref = useRef(null);
  const isInView = useInView(ref);
  const reduceMotion = useReducedMotion();

  return (
    <Box
      ref={ref}
      aria-hidden="true"
      sx={{ position: 'relative', height: zoomed ? { xs: '260px', lg: '360px' } : '170px', overflow: 'hidden', perspective: '260px' }}
    >
      {WORDS.map((word, i) => (
        <Box
          key={word}
          component="span"
          sx={{
            position: 'absolute',
            // an R2 sequence, so words at a similar depth land far apart on screen
            left: `${((i * 0.7549 + 0.5) % 1) * 64 + 18}%`,
            top: `${((i * 0.5698 + 0.5) % 1) * 76 + 12}%`,
            fontSize: zoomed ? '34px' : '20px',
            color: theme => theme.palette.mode === 'light' ? '#6a3fc0' : '#c9b0ff',
            animation: `${drift} ${LOOP_SECONDS}s linear infinite`,
            animationDelay: `${(-LOOP_SECONDS * i) / WORDS.length}s`,
            animationPlayState: isInView && !reduceMotion && !paused ? 'running' : 'paused',
          }}
        >
          {word}
        </Box>
      ))}
    </Box>
  );
}
