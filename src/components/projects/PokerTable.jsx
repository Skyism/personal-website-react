import { useMemo } from 'react';
import { Box } from '@mui/material';
import useTicker from './useTicker';

const RANKS = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
const SUITS = ['♠', '♥', '♦', '♣'];
const TEXT_GLYPH = '\uFE0E'; // stops phones from drawing suits as emoji
const STAGES = ['pre-flop', 'flop', 'turn', 'discard one', 'river', 'river'];
const RIVER = 4;

// The same hand number always deals the same cards, so a render never has to remember them.
function deal(hand) {
  let seed = hand + 7;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  const deck = RANKS.flatMap((rank) => SUITS.map((suit) => ({ rank, suit })));
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return { hole: deck.slice(0, 3), boards: [deck.slice(3, 8), deck.slice(8, 13)] };
}

function Card({ card, faceUp }) {
  const isRed = card.suit === '♥' || card.suit === '♦';
  return (
    <Box
      component="pre"
      sx={{
        margin: 0,
        padding: '0.2em 0.36em',
        border: '1px solid',
        borderColor: faceUp ? '#222' : 'divider',
        borderRadius: '0.14em',
        fontFamily: '"Courier New", Courier, monospace',
        fontWeight: 'bold',
        lineHeight: 1.12,
        color: faceUp ? (isRed ? '#c2202e' : '#14181a') : 'divider',
        backgroundColor: faceUp ? '#fff' : 'background.default',
      }}
    >
      {faceUp
        ? `${card.rank.padEnd(3)}\n ${card.suit}${TEXT_GLYPH} \n${card.rank.padStart(3)}`
        : '░░░\n░░░\n░░░'}
    </Box>
  );
}

const row = { display: 'flex', gap: '0.3em', alignItems: 'center' };

export default function PokerTable({ zoomed, paused }) {
  const [ref, tick] = useTicker(900, paused);
  const step = tick + RIVER;
  const hand = Math.floor(step / STAGES.length);
  const stage = step % STAGES.length;
  const { hole, boards } = useMemo(() => deal(hand), [hand]);

  return (
    <Box ref={ref} sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px' }}>
      <Box aria-hidden="true" sx={{ display: 'grid', gap: '0.5em', fontSize: zoomed ? { xs: '15px', lg: '26px' } : { xs: '14px', lg: '15px' } }}>
        {boards.map((board, i) => (
          <Box key={i} sx={row}>
            {board.map((card, j) => (
              <Box key={j} sx={{ marginLeft: j > 2 ? '0.4em' : 0 }}>
                <Card card={card} faceUp={j < 3 ? stage >= 1 : j === 3 ? stage >= 2 : stage >= RIVER} />
              </Box>
            ))}
          </Box>
        ))}
        <Box sx={row}>
          {hole.map((card, i) => (
            <Card key={i} card={card} faceUp={i < 2 || stage < 3} />
          ))}
          <Box component="span" sx={{ marginLeft: '8px', fontSize: '12px', color: 'text.secondary' }}>
            {STAGES[stage]}
          </Box>
        </Box>
      </Box>

      <Box sx={{ flex: '1 1 150px', textAlign: { xs: 'left', sm: 'center' } }}>
        <Box sx={{ fontSize: zoomed ? { xs: '56px', lg: '104px' } : '50px', fontWeight: 'bold', lineHeight: 1, letterSpacing: '-0.05em', color: theme => theme.palette.mode === 'light' ? '#8a5f00' : '#ffd166' }}>
          2.75M
        </Box>
        <Box sx={{ marginTop: '8px', fontSize: '13px', lineHeight: 1.5, textWrap: 'balance' }}>
          rivers seen, an estimated 650,000 more than the next team
        </Box>
      </Box>
    </Box>
  );
}
