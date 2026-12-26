import { useState, useEffect } from 'react';
import { Box, Typography, Button, Link } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { Link as ScrollLink } from 'react-scroll';
import SocialLinks from '../ui/SocialLinks';
import TerminalWindow, { Prompt } from '../ui/TerminalWindow';
import { personalInfo } from '../../data/personal';
import { projects } from '../../data/projects';

const LISTED_PROJECTS = 5;
const TYPE_MS = 28;
const ENTER_MS = 180;

const resumeUrl = personalInfo.socialLinks.resume;

// Commands are typed out, then their output prints at once, like a real shell.
const steps = [
  {
    command: 'cat README.md',
    output: (
      <>
        <Typography component="h1" sx={{ fontFamily: 'monospace', fontWeight: 'bold', color: 'text.primary' }}>
          # {personalInfo.name}
        </Typography>
        <div>{personalInfo.subtitle}</div>
        <Box sx={{ marginTop: '6px' }}>## About</Box>
        <div>{personalInfo.about.split('\n\n')[0]}</div>
        <Box sx={{ marginTop: '6px' }}>
          ## GPA: {personalInfo.gpa} | Projects: {projects.length} | Users served: 500+
        </Box>
      </>
    ),
  },
  {
    command: 'open ./resume.pdf',
    output: (
      <>
        &gt;{' '}
        <Link href={resumeUrl} target="_blank" rel="noopener noreferrer" color="inherit">
          {resumeUrl.split('/').pop()}
        </Link>
      </>
    ),
  },
  {
    command: 'ls ./projects/',
    output: (
      <Box sx={{ display: 'flex', flexWrap: 'wrap', columnGap: '20px' }}>
        {projects.slice(0, LISTED_PROJECTS).map((project) => (
          <Link key={project.id} component={RouterLink} to={`/projects/${project.slug}`} color="inherit" underline="hover">
            {project.slug}/
          </Link>
        ))}
        <span>+{projects.length - LISTED_PROJECTS} more...</span>
      </Box>
    ),
  },
];

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function TerminalHero() {
  const [position, setPosition] = useState(() => ({
    step: prefersReducedMotion() ? steps.length : 0,
    typed: 0,
  }));

  useEffect(() => {
    if (position.step >= steps.length) return;
    const isTyped = position.typed >= steps[position.step].command.length;
    const timer = setTimeout(
      () =>
        setPosition(({ step, typed }) =>
          isTyped ? { step: step + 1, typed: 0 } : { step, typed: typed + 1 }
        ),
      isTyped ? ENTER_MS : TYPE_MS
    );
    return () => clearTimeout(timer);
  }, [position]);

  const cursor = (
    <Box
      component="span"
      aria-hidden="true"
      sx={{
        width: '9px',
        height: '17px',
        backgroundColor: 'text.primary',
        display: 'inline-block',
        verticalAlign: 'text-bottom',
        animation: 'blink 1s step-end infinite',
        '@keyframes blink': { '50%': { opacity: 0 } },
        '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
      }}
    />
  );

  return (
    <Box id="about" sx={{ marginBottom: '32px' }}>
      <TerminalWindow title="~/ jshen.dev — zsh" sx={{ marginBottom: '16px' }}>
        {/* Text that hasn't been reached yet is hidden but keeps its space, so the page never jumps */}
        {steps.map(({ command, output }, index) => {
          const isDone = index < position.step;
          const isCurrent = index === position.step;
          const typed = isDone ? command.length : isCurrent ? position.typed : 0;
          return (
            <Box key={command} sx={{ marginBottom: '6px' }}>
              <Box sx={{ visibility: isDone || isCurrent ? 'visible' : 'hidden' }}>
                <Prompt>
                  {command.slice(0, typed)}
                  {isCurrent && cursor}
                </Prompt>
              </Box>
              <Typography
                component="div"
                sx={{
                  visibility: isDone ? 'visible' : 'hidden',
                  fontFamily: 'monospace',
                  color: 'text.secondary',
                  paddingLeft: '16px',
                }}
              >
                {output}
              </Typography>
            </Box>
          );
        })}
        <Box sx={{ visibility: position.step >= steps.length ? 'visible' : 'hidden' }}>
          <Prompt>{cursor}</Prompt>
        </Box>
      </TerminalWindow>

      {/* CTA Buttons */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px', marginTop: '20px' }}>
        <Button
          component={ScrollLink}
          to="projects"
          href="#projects"
          smooth={true}
          duration={500}
          offset={-90}
          variant="contained"
        >
          ./view-work.sh
        </Button>
        <Button href={resumeUrl} target="_blank" rel="noopener noreferrer" variant="outlined">
          ./resume.pdf
        </Button>
        {/* The sidebar has these links on wide screens */}
        <Box sx={{ display: { xs: 'block', md: 'none' } }}>
          <SocialLinks spacing={0.5} />
        </Box>
      </Box>
    </Box>
  );
}
