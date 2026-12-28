import { useLayoutEffect, useRef, useState } from 'react';
import { Box, Link, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import CodeSectionHeader, { SectionSeparator } from '../ui/CodeSectionHeader';
import TerminalWindow from '../ui/TerminalWindow';
import ChessReplay from '../projects/ChessReplay';
import CsyncStats from '../projects/CsyncStats';
import DriftWords from '../projects/DriftWords';
import GossipChart from '../projects/GossipChart';
import PokerTable from '../projects/PokerTable';
import { projects } from '../../data/projects';

// Projects with their own pane, in order. The rest are listed underneath. `span` is out of 12 columns.
const PANES = [
  { slug: 'gossip-averaging', tab: 'gossip', span: 6, accent: { light: '#0b6fa8', dark: '#6ccbff' }, Demo: GossipChart },
  { slug: 'no-limit-poker', tab: 'poker', span: 6, accent: { light: '#8a5f00', dark: '#ffd166' }, Demo: PokerTable },
  { slug: 'imitation-game', tab: 'chess', span: 5, accent: { light: '#5f5644', dark: '#e9ddc7' }, Demo: ChessReplay },
  { slug: 'csync', tab: 'csync', span: 4, accent: { light: '#b34a10', dark: '#ffa673' }, Demo: CsyncStats },
  { slug: 'hackcmu', tab: 'hackcmu', span: 3, accent: { light: '#6a3fc0', dark: '#c9b0ff' }, Demo: DriftWords },
].map((pane) => ({ ...pane, project: projects.find((project) => project.slug === pane.slug) }));

const otherProjects = projects.filter((project) => !PANES.some((pane) => pane.slug === project.slug));

const HEADER_HEIGHT = 60;

const externalLinks = ({ github, live }) =>
  [
    ['github', github],
    [live?.replace('https://', ''), live],
  ].filter(([, href]) => href);

const plainButton = {
  border: 'none',
  background: 'none',
  fontFamily: 'monospace',
  cursor: 'pointer',
  '&:focus-visible': { outline: '2px solid', outlineOffset: '-2px' },
};
const smallAction = {
  padding: { xs: '15px 0', lg: '4px 0' },
  fontSize: '12px',
  color: 'text.secondary',
  '&:hover': { color: 'text.primary', textDecoration: 'underline' },
};

function ProjectLinks({ links }) {
  return externalLinks(links).map(([name, href]) => (
    <Link key={href} href={href} target="_blank" rel="noopener noreferrer" underline="none" sx={{ ...smallAction, position: 'relative', fontFamily: 'monospace' }}>
      {name}
    </Link>
  ));
}

function Pane({ pane, zoomed, paused, onZoom }) {
  const { slug, span, accent, Demo, project } = pane;

  return (
    <Box
      component="article"
      id={`pane-${slug}`}
      sx={{
        gridColumn: { lg: zoomed ? '1 / -1' : `span ${span}` },
        minWidth: 0,
        display: 'flex',
        flexDirection: 'column',
        padding: '8px 16px 14px',
        backgroundColor: 'background.paper',
        scrollMarginTop: `${HEADER_HEIGHT + 10}px`,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: '14px', minHeight: '26px' }}>
        <Box component="span" sx={{ marginRight: 'auto', fontSize: '13px', fontWeight: 'bold', color: theme => accent[theme.palette.mode] }}>
          {slug}
        </Box>
        <ProjectLinks links={project.links} />
        <Box component="button" type="button" aria-label={zoomed ? 'back to all projects' : `zoom ${slug}`} onClick={onZoom} sx={{ ...plainButton, ...smallAction }}>
          {zoomed ? 'back to all' : 'zoom'}
        </Box>
      </Box>

      <Typography component="h3" sx={{ marginTop: '2px', fontFamily: 'monospace', fontSize: zoomed ? { xs: '17px', lg: '20px' } : '15px', fontWeight: 'bold', lineHeight: 1.35, textWrap: 'balance' }}>
        <Link component={RouterLink} to={`/projects/${slug}`} color="inherit" underline="hover">
          {project.headline}
        </Link>
      </Typography>

      <Box sx={{ margin: 'auto 0', padding: '14px 0' }}>
        <Demo zoomed={zoomed} paused={paused} />
      </Box>

      {zoomed && (
        <Box component="ul" sx={{ listStyle: 'none', margin: '0 0 14px', padding: 0, maxWidth: '100ch', fontSize: '14px', lineHeight: 1.6 }}>
          {project.highlights.map((highlight) => (
            <Box component="li" key={highlight} sx={{ paddingLeft: '2ch', textIndent: '-2ch', marginBottom: '4px' }}>
              &gt; {highlight}
            </Box>
          ))}
        </Box>
      )}

      <Box sx={{ fontSize: '12px', color: 'text.secondary' }}>
        {(zoomed ? project.technologies : project.technologies.slice(0, span > 4 ? 3 : 2)).join(' · ')}
      </Box>
    </Box>
  );
}

function ProjectRow({ project }) {
  return (
    <Box
      component="li"
      sx={{
        position: 'relative',
        display: 'grid',
        gridTemplateColumns: { xs: '1fr auto', lg: '150px 1fr auto 48px' },
        columnGap: '16px',
        alignItems: 'center',
        minHeight: { xs: '48px', lg: '26px' },
        padding: '0 16px',
        '&:hover': { backgroundColor: 'action.hover' },
      }}
    >
      <Box component="span" sx={{ display: { xs: 'none', lg: 'inline' }, fontSize: '13px', fontWeight: 'bold' }}>
        {project.slug}
      </Box>
      <Typography component="h3" sx={{ fontFamily: 'monospace', fontSize: '13px', lineHeight: 1.5 }}>
        {/* ::after makes the whole row open the project */}
        <Link component={RouterLink} to={`/projects/${project.slug}`} color="inherit" underline="none" sx={{ '&::after': { content: '""', position: 'absolute', inset: 0 } }}>
          {project.headline}
        </Link>
      </Typography>
      <Box component="span" sx={{ display: { xs: 'none', lg: 'inline' }, fontSize: '12px', color: 'text.secondary' }}>
        {project.period}
      </Box>
      <Box component="span" sx={{ fontSize: '12px' }}>
        <ProjectLinks links={project.links} />
      </Box>
    </Box>
  );
}

export default function ProjectsSection() {
  const [zoomed, setZoomed] = useState(null);
  const [paused, setPaused] = useState(false);
  const [fullHeight, setFullHeight] = useState(0);
  const gridRef = useRef(null);
  const lastPane = useRef(null);

  const zoomTo = (slug) => {
    if (!zoomed) setFullHeight(gridRef.current.offsetHeight);
    lastPane.current = slug ?? zoomed;
    setZoomed(slug);
  };

  // Zooming moves panes around, so bring the one that was clicked back if it left the screen.
  useLayoutEffect(() => {
    const pane = document.getElementById(`pane-${lastPane.current}`);
    if (!pane) return;
    const { top } = pane.getBoundingClientRect();
    if (top < HEADER_HEIGHT || top > window.innerHeight - 200) pane.scrollIntoView();
  }, [zoomed]);

  const panes = zoomed ? PANES.filter((pane) => pane.slug === zoomed) : PANES;
  const tabs = [{ slug: null, tab: 'all' }, ...PANES];

  return (
    <>
      <SectionSeparator />
      <Box id="projects" sx={{ marginBottom: '32px' }}>
        <CodeSectionHeader
          comment="/* projects */"
          title="Projects"
          subtitle="// ls ./projects/"
        />

        <TerminalWindow title="~/projects (tmux)" bodySx={{ padding: 0 }}>
          <Box
            ref={gridRef}
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: 'repeat(12, minmax(0, 1fr))' },
              gap: '1px',
              minHeight: { lg: zoomed ? fullHeight : 0 },
              // the grid's own colour shows through the gaps as pane borders
              backgroundColor: theme => theme.palette.mode === 'light' ? '#222' : '#555',
            }}
          >
            {panes.map((pane) => (
              <Pane key={pane.slug} pane={pane} zoomed={Boolean(zoomed)} paused={paused} onZoom={() => zoomTo(zoomed ? null : pane.slug)} />
            ))}
            {!zoomed && (
              <Box component="ul" sx={{ gridColumn: '1 / -1', listStyle: 'none', margin: 0, padding: '10px 0', backgroundColor: 'background.paper' }}>
                {otherProjects.map((project) => (
                  <ProjectRow key={project.id} project={project} />
                ))}
              </Box>
            )}
          </Box>

          <Box
            role="group"
            aria-label="Project panes"
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              padding: '0 8px',
              borderTop: '1px solid #222',
              fontSize: '13px',
              color: '#10231a',
              backgroundColor: '#8fdca2',
            }}
          >
            <Box component="span" sx={{ padding: '7px 8px', fontWeight: 'bold' }}>
              [projects]
            </Box>
            {tabs.map(({ slug, tab }, i) => (
              <Box
                key={tab}
                component="button"
                type="button"
                aria-pressed={zoomed === slug}
                onClick={() => zoomTo(slug)}
                sx={{
                  ...plainButton,
                  padding: { xs: '13px 9px', lg: '7px 9px' },
                  fontSize: '13px',
                  color: zoomed === slug ? '#fff' : 'inherit',
                  backgroundColor: zoomed === slug ? '#10231a' : 'transparent',
                }}
              >
                {i}:{tab}{zoomed === slug && '*'}
              </Box>
            ))}
            <Box component="button" type="button" onClick={() => setPaused(!paused)} sx={{ ...plainButton, marginLeft: 'auto', padding: { xs: '13px 9px', lg: '7px 9px' }, fontSize: '13px', color: 'inherit' }}>
              {paused ? 'play' : 'pause'}
            </Box>
          </Box>
        </TerminalWindow>
      </Box>
    </>
  );
}
