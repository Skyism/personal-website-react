import { useEffect } from 'react';
import { Box, Button, Chip, Typography } from '@mui/material';
import { useParams, Link as RouterLink, Navigate } from 'react-router-dom';
import TerminalWindow, { Prompt } from '../components/ui/TerminalWindow';
import { projects } from '../data/projects';

const toLabel = (key) => key.replace(/([A-Z])/g, '_$1').toLowerCase();

const comment = { fontFamily: 'monospace', fontSize: '14px', color: 'text.secondary', margin: '28px 0 8px' };
const text = { fontFamily: 'monospace', fontSize: '15px', lineHeight: 1.7, color: 'text.primary' };

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    if (!project) return;
    const siteTitle = document.title;
    document.title = `${project.title} | Jeffrey Shen`;
    return () => {
      document.title = siteTitle;
    };
  }, [project]);

  if (!project) {
    return <Navigate to="/404" replace />;
  }

  const links = [
    ['./view-code.sh', project.links.github],
    ['./open-site.sh', project.links.live],
    ['./read-paper.sh', project.links.paper],
  ].filter(([, href]) => href);

  return (
    <Box component="article" sx={{ maxWidth: '860px', margin: '0 auto' }}>
      <Button component={RouterLink} to="/#projects" variant="outlined" sx={{ marginBottom: '20px' }}>
        cd ../projects
      </Button>

      <TerminalWindow title={`~/projects/${project.slug}`}>
        <Prompt>cat README.md</Prompt>
        <Typography component="h1" sx={{ fontFamily: 'monospace', fontSize: { xs: '22px', md: '28px' }, fontWeight: 'bold', lineHeight: 1.3, marginTop: '16px' }}>
          # {project.title}
        </Typography>
        <Typography sx={{ fontFamily: 'monospace', fontSize: '16px', fontWeight: 'bold', lineHeight: 1.5, marginTop: '8px' }}>
          {project.headline}
        </Typography>
        <Typography sx={{ fontFamily: 'monospace', fontSize: '14px', color: 'text.secondary', marginTop: '4px' }}>
          {project.period} · {project.category.toLowerCase()}/
        </Typography>

        {links.length > 0 && (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '20px' }}>
            {links.map(([label, href]) => (
              <Button key={label} variant="contained" href={href} target="_blank" rel="noopener noreferrer">
                {label}
              </Button>
            ))}
          </Box>
        )}

        <Typography component="h2" sx={comment}>
          {'// about'}
        </Typography>
        <Typography sx={{ ...text, whiteSpace: 'pre-line' }}>{project.fullDescription}</Typography>

        {project.highlights?.length > 0 && (
          <>
            <Typography component="h2" sx={comment}>
              {'// highlights'}
            </Typography>
            {project.highlights.map((highlight) => (
              <Typography key={highlight} sx={{ ...text, paddingLeft: '20px', textIndent: '-20px', marginBottom: '6px' }}>
                &gt; {highlight}
              </Typography>
            ))}
          </>
        )}

        {project.impact && (
          <>
            <Typography component="h2" sx={comment}>
              {'// stats'}
            </Typography>
            {Object.entries(project.impact).map(([key, value]) => (
              <Typography key={key} sx={text}>
                <Box component="span" sx={{ color: 'text.secondary' }}>
                  {toLabel(key)}:
                </Box>{' '}
                <strong>{value}</strong>
              </Typography>
            ))}
          </>
        )}

        <Typography component="h2" sx={comment}>
          {'// built with'}
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {project.technologies.map((tech) => (
            <Chip key={tech} label={tech} sx={{ fontSize: '13px', height: 26 }} />
          ))}
        </Box>
      </TerminalWindow>
    </Box>
  );
}
