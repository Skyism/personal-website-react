import { Box, Link, Typography } from '@mui/material';
import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import CodeSectionHeader, { SectionSeparator } from '../ui/CodeSectionHeader';
import { projects } from '../../data/projects';

const categoryIcons = {
  PROFESSIONAL: '🗂️',
  HACKATHON: '🏆',
  PERSONAL: '🤖',
  ACADEMIC: '📚',
  ALL: '📁',
};

const getProjectIcon = (category) => {
  const icons = {
    PROFESSIONAL: '🗂️',
    HACKATHON: '🏆',
    PERSONAL: '🤖',
    ACADEMIC: '📚',
  };
  return icons[category] || '📝';
};

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const filteredProjects =
    selectedCategory === 'ALL'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  const categories = ['ALL', 'PROFESSIONAL', 'HACKATHON', 'PERSONAL', 'ACADEMIC'];

  return (
    <>
      <SectionSeparator />
      <Box id="projects" sx={{ marginBottom: '32px' }}>
        <CodeSectionHeader
          comment="/* projects */"
          title="Projects"
          subtitle="// ls ./projects/"
        />

        {/* Category Tabs */}
        <Box
          sx={{
            display: 'flex',
            gap: 0,
            overflowX: 'auto',
            borderBottom: '1px solid',
            borderColor: 'divider',
            marginBottom: 0,
          }}
        >
          {categories.map((cat) => (
            <Box
              key={cat}
              component="button"
              type="button"
              aria-pressed={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
              sx={{
                padding: '8px 14px',
                flexShrink: 0,
                fontSize: '13px',
                color: selectedCategory === cat ? 'text.primary' : 'text.secondary',
                border: '1px solid',
                borderColor: selectedCategory === cat ? 'divider' : 'transparent',
                borderBottom: selectedCategory === cat ? 'none' : '1px solid',
                borderBottomColor: selectedCategory === cat ? 'transparent' : 'divider',
                backgroundColor: selectedCategory === cat
                  ? (theme => theme.palette.mode === 'light' ? '#f5f5f5' : '#2a2a2a')
                  : 'transparent',
                fontFamily: 'monospace',
                cursor: 'pointer',
                '&:hover': {
                  backgroundColor: theme => theme.palette.mode === 'light' ? '#f5f5f5' : '#2a2a2a',
                },
              }}
            >
              {categoryIcons[cat]} {cat === 'ALL' ? 'all/' : cat.toLowerCase() + '/'}
            </Box>
          ))}
        </Box>

        {/* File Explorer */}
        <Box
          sx={{
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: '4px',
            backgroundColor: 'background.paper',
            overflow: 'hidden',
            marginTop: 0,
          }}
        >
          <Box
            sx={{
              backgroundColor: theme => theme.palette.mode === 'light' ? '#ebebeb' : '#2a2a2a',
              borderBottom: '1px solid',
              borderColor: 'divider',
              padding: '8px 12px',
              fontFamily: 'monospace',
              fontSize: '13px',
              color: 'text.secondary',
            }}
          >
            ~/projects/ — {filteredProjects.length} items
          </Box>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
              gap: 0,
            }}
          >
            {filteredProjects.map((project) => (
              <Box
                key={project.id}
                sx={{
                  border: '1px solid',
                  borderColor: 'divider',
                  padding: '14px',
                  position: 'relative',
                  transition: 'background 0.2s',
                  backgroundColor: project.featured
                    ? (theme => theme.palette.mode === 'light' ? '#f0f0f0' : '#2a2a2a')
                    : 'transparent',
                  '&:hover': {
                    backgroundColor: theme => theme.palette.mode === 'light' ? '#f5f5f5' : '#333',
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: '20px',
                    marginBottom: '6px',
                  }}
                >
                  {getProjectIcon(project.category)}
                </Typography>
                <Typography
                  component="h3"
                  sx={{
                    fontFamily: 'monospace',
                    fontSize: '13px',
                    fontWeight: 'bold',
                    color: 'text.primary',
                    marginBottom: '3px',
                  }}
                >
                  {/* ::after makes the whole tile open the project */}
                  <Link
                    component={RouterLink}
                    to={`/projects/${project.slug}`}
                    color="inherit"
                    underline="none"
                    sx={{ '&::after': { content: '""', position: 'absolute', inset: 0 } }}
                  >
                    {project.slug}/
                  </Link>
                </Typography>
                <Typography
                  sx={{
                    fontSize: '12px',
                    color: 'text.secondary',
                    lineHeight: 1.4,
                    marginBottom: '4px',
                  }}
                >
                  {project.shortDescription}
                </Typography>
                <Box
                  sx={{
                    display: 'inline-block',
                    fontFamily: 'monospace',
                    fontSize: '11px',
                    color: 'text.secondary',
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: '2px',
                    padding: '1px 4px',
                    marginTop: '4px',
                  }}
                >
                  {project.category}
                </Box>
                {[project.links.github, project.links.live].filter(Boolean).map((href) => (
                  <Link
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    color="inherit"
                    sx={{
                      position: 'relative',
                      display: 'inline-block',
                      fontFamily: 'monospace',
                      fontSize: '13px',
                      padding: '6px 0',
                      marginLeft: '12px',
                    }}
                  >
                    {href === project.links.github ? 'github' : href.replace('https://', '')}
                  </Link>
                ))}
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </>
  );
}
