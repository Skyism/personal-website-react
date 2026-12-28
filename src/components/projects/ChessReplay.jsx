import { Box } from '@mui/material';
import useTicker from './useTicker';

// Game 562 of 2,400 in results/roundrobin-methods-medium_games.csv in the project repo. White is the
// fine-tuned model set to 2300 and black is the original model set to 1100.
const MOVES =
  'e2e4 e7e5 f2f4 f8c5 g1f3 d7d6 b1c3 c8g4 h2h3 g4f3 d1f3 b8c6 f1b5 d8d7 f4e5 a7a6 b5c6 d7c6 f3g3 g7g6 d2d3 h7h6 c3d5 c5g1 c2c4 g1d4 e5d6 c6d6 d5c7 d6c7 g3c7 d4f6 e1g1 f6d4 g1h1 a8d8 c7f7'.split(' ');
const NOTATION =
  'e4 e5 f4 Bc5 Nf3 d6 Nc3 Bg4 h3 Bxf3 Qxf3 Nc6 Bb5 Qd7 fxe5 a6 Bxc6 Qxc6 Qg3 g6 d3 h6 Nd5 Bg1 c4 Bd4 exd6 Qxd6 Nxc7+ Qxc7 Qxc7 Bf6 O-O Bd4+ Kh1 Rd8 Qxf7#'.split(' ');
const HOLD = 6; // ticks to stay on checkmate before the replay starts over

const START = 'rnbqkbnrpppppppp' + ' '.repeat(32) + 'PPPPPPPPRNBQKBNR';
const PIECES = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };
const TEXT_GLYPH = '\uFE0E'; // stops phones from drawing pawns as emoji

const squareIndex = (name) => (8 - Number(name[1])) * 8 + name.charCodeAt(0) - 97;

// This game's only special move is white castling kingside.
function boardAfter(ply) {
  const board = [...START];
  const move = (from, to) => {
    board[squareIndex(to)] = board[squareIndex(from)];
    board[squareIndex(from)] = ' ';
  };
  MOVES.slice(0, ply).forEach((uci) => {
    move(uci.slice(0, 2), uci.slice(2));
    if (uci === 'e1g1') move('h1', 'f1');
  });
  return board;
}

const ERRORS = [
  { name: 'original model', elo: 153 },
  { name: 'with GRPO', elo: 106, highlight: true },
  { name: 'teammate\'s decoding', elo: 54 },
];

const accent = (theme) => (theme.palette.mode === 'light' ? '#8a5f00' : '#ffd166');

export default function ChessReplay({ zoomed, paused }) {
  const [ref, tick] = useTicker(900, paused);
  const ply = Math.min(MOVES.length, (tick + MOVES.length) % (MOVES.length + HOLD));
  const board = boardAfter(ply);
  const lastMove = ply > 0 ? [MOVES[ply - 1].slice(0, 2), MOVES[ply - 1].slice(2)].map(squareIndex) : [];
  const moveNumber = Math.ceil(ply / 2);

  return (
    <Box ref={ref} sx={{ display: 'flex', flexWrap: 'wrap', gap: zoomed ? '20px 40px' : '16px', alignItems: 'flex-start' }}>
      <Box sx={{ flexShrink: 0 }}>
        <Box
          aria-hidden="true"
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(8, 1.28em)',
            gridAutoRows: '1.28em',
            width: 'fit-content',
            border: '1px solid',
            borderColor: 'text.primary',
            fontFamily: '"Apple Symbols", "Segoe UI Symbol", "DejaVu Sans", sans-serif',
            fontSize: zoomed ? { xs: '30px', lg: '44px' } : '17px',
            lineHeight: 1.28,
            textAlign: 'center',
          }}
        >
          {board.map((piece, i) => (
            <Box
              key={i}
              component="span"
              sx={{
                color: piece === piece.toUpperCase() ? '#fff' : '#111',
                backgroundColor: lastMove.includes(i) ? '#c79a45' : (i + (i >> 3)) % 2 ? '#6f6f6f' : '#a3a3a3',
              }}
            >
              {piece !== ' ' && PIECES[piece.toLowerCase()] + TEXT_GLYPH}
            </Box>
          ))}
        </Box>
        <Box aria-hidden="true" sx={{ marginTop: '6px', fontSize: '12px', color: 'text.secondary' }}>
          {ply === 0 ? 'white to move' : `${moveNumber}${ply % 2 ? '.' : '...'} ${NOTATION[ply - 1]}`}
        </Box>
      </Box>

      <Box sx={{ flex: '1 1 130px', minWidth: 0, maxWidth: zoomed ? '380px' : 'none' }}>
        <Box sx={{ fontSize: '12px', color: 'text.secondary', lineHeight: 1.4, marginBottom: '8px' }}>rating error in Elo, lower is better</Box>
        {ERRORS.map(({ name, elo, highlight }) => (
          <Box key={name} sx={{ fontSize: '12px', lineHeight: 1.4, marginBottom: '8px', whiteSpace: 'nowrap' }}>
            {name}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Box sx={{ width: `calc((100% - 4ch) * ${elo / ERRORS[0].elo})`, height: '10px', borderRadius: '0 3px 3px 0', backgroundColor: highlight ? accent : 'text.secondary', opacity: highlight ? 1 : 0.55 }} />
              <strong>{elo}</strong>
            </Box>
          </Box>
        ))}
        {zoomed && (
          <Box sx={{ marginTop: '20px', fontSize: '13px', lineHeight: 1.6, color: 'text.secondary' }}>
            The board replays one of our 2,400 test games. White is the fine-tuned model set to play at 2300. Black is the original model set to 1100.
          </Box>
        )}
      </Box>
    </Box>
  );
}
