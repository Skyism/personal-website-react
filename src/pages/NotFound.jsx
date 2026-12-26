import { Typography, Button, Box } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import TerminalWindow, { Prompt } from '../components/ui/TerminalWindow';

export default function NotFound() {
  return (
    <Box sx={{ maxWidth: '640px', margin: '0 auto', padding: '10vh 0' }}>
      <TerminalWindow title="~/ jshen.dev — zsh">
        <Prompt>cd ./this-page</Prompt>
        <Typography component="h1" sx={{ fontFamily: 'monospace', color: 'text.secondary', paddingLeft: '16px' }}>
          404: no such file or directory
        </Typography>
      </TerminalWindow>
      <Box sx={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '20px' }}>
        <Button component={RouterLink} to="/" variant="contained">
          cd ~
        </Button>
        <Button component={RouterLink} to="/#projects" variant="outlined">
          ls ./projects/
        </Button>
      </Box>
    </Box>
  );
}
