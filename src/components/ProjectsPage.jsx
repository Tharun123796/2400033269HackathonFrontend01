import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import LinearProgress from '@mui/material/LinearProgress';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import { ImageWithFallback } from './Image/ImageWithFallback';
import { Search, Calendar, Users, MapPin, Clock, CheckCircle, AlertCircle, Plus, Target, TrendingUp } from 'lucide-react';

export function ProjectsPage({ user }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');

  const [projects, setProjects] = useState([
    {
      id: 1,
      title: 'Community Garden Setup',
      description: 'Help establish a local community garden to provide fresh produce for the neighborhood. This project involves site preparation, soil testing, and planting.',
      type: 'Community',
      status: 'Active',
      deadline: '2025-02-15',
      progress: 75,
      participants: 12,
      maxParticipants: 15,
      location: 'Downtown Park',
      organizer: 'Sarah Chen',
      difficulty: 'Beginner',
      isJoined: true,
      image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=800',
      gradient: 'from-emerald-500 to-teal-600'
    },
    {
      id: 2,
      title: 'Solar Panel Installation Workshop',
      description: 'Learn hands-on solar panel installation techniques while helping install systems on low-income housing. Gain practical renewable energy skills.',
      type: 'Education',
      status: 'Active',
      deadline: '2025-03-10',
      progress: 20,
      participants: 8,
      maxParticipants: 12,
      location: 'Tech Center',
      organizer: 'Mike Rodriguez',
      difficulty: 'Advanced',
      isJoined: true,
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800',
      gradient: 'from-orange-500 to-amber-600'
    },
    {
      id: 3,
      title: 'Zero Waste Challenge',
      description: 'Join a month-long challenge to reduce household waste to minimum. Track progress, share tips, and compete with other participants.',
      type: 'Challenge',
      status: 'Active',
      deadline: '2025-02-28',
      progress: 45,
      participants: 24,
      maxParticipants: 30,
      location: 'Virtual',
      organizer: 'Emma Watson',
      difficulty: 'Intermediate',
      isJoined: true,
      image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800',
      gradient: 'from-blue-500 to-cyan-600'
    },
    {
      id: 4,
      title: 'River Cleanup Initiative',
      description: 'Monthly river cleanup to remove plastic waste and restore natural habitat. Includes water quality testing and environmental monitoring.',
      type: 'Environmental',
      status: 'Recruiting',
      deadline: '2025-03-15',
      progress: 0,
      participants: 6,
      maxParticipants: 20,
      location: 'Riverside Park',
      organizer: 'David Kim',
      difficulty: 'Beginner',
      isJoined: false,
      image: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=800',
      gradient: 'from-sky-500 to-blue-600'
    },
    {
      id: 5,
      title: 'Urban Beekeeping Project',
      description: 'Support local bee populations by establishing and maintaining urban beehives. Learn beekeeping skills while helping the ecosystem.',
      type: 'Conservation',
      status: 'Recruiting',
      deadline: '2025-04-01',
      progress: 0,
      participants: 4,
      maxParticipants: 8,
      location: 'Community Center',
      organizer: 'Lisa Thompson',
      difficulty: 'Intermediate',
      isJoined: false,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
      gradient: 'from-yellow-500 to-orange-600'
    },
    {
      id: 6,
      title: 'Bike Sharing Program',
      description: 'Help launch a community bike sharing program to reduce carbon emissions. Involves bike maintenance, station setup, and user education.',
      type: 'Transport',
      status: 'Planning',
      deadline: '2025-05-01',
      progress: 0,
      participants: 2,
      maxParticipants: 10,
      location: 'City Center',
      organizer: 'Alex Johnson',
      difficulty: 'Intermediate',
      isJoined: false,
      image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800',
      gradient: 'from-purple-500 to-pink-600'
    }
  ]);

  const types = [
    'all',
    'Community',
    'Education',
    'Challenge',
    'Environmental',
    'Conservation',
    'Transport'
  ];

  const statuses = ['all', 'Active', 'Recruiting', 'Planning', 'Completed'];

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || project.status === filterStatus;
    const matchesType = filterType === 'all' || project.type === filterType;
    return matchesSearch && matchesStatus && matchesType;
  });

  // helpers removed — styling handled directly with MUI components

  const handleJoinProject = (projectId) => {
    setProjects(projects.map(project => {
      if (project.id === projectId && !project.isJoined && project.participants < project.maxParticipants) {
        return { ...project, isJoined: true, participants: project.participants + 1 };
      }
      return project;
    }));
  };

  const myProjects = projects.filter(p => p.isJoined).length;
  const availableProjects = projects.filter(p => !p.isJoined && p.participants < p.maxParticipants).length;

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.paper' }}>
      <Box sx={{ py: 4, px: { xs: 2, md: 4 } }}>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: 'center', justifyContent: 'space-between', gap: 2, mb: 3 }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5 }}>Community Projects</Typography>
            <Typography color="text.secondary">Join collaborative projects to make a real impact</Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: 2 }}>
            <Paper sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
              <Target className="h-5 w-5 text-green-600" />
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>{myProjects}</Typography>
                <Typography variant="caption" color="text.secondary">My Projects</Typography>
              </Box>
            </Paper>

            <Paper sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
              <TrendingUp className="h-5 w-5 text-blue-600" />
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>{availableProjects}</Typography>
                <Typography variant="caption" color="text.secondary">Available</Typography>
              </Box>
            </Paper>

            {user?.isAdmin && (
              <Button variant="contained" startIcon={<Plus />} color="primary">Create New Project</Button>
            )}
          </Box>
        </Box>

        <Paper sx={{ p: 2, mb: 3 }} elevation={2}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Search className="h-5 w-5 text-muted-foreground" />
                <TextField fullWidth placeholder="Search projects..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
              </Box>
            </Grid>

            <Grid item xs={12} md={6} sx={{ display: 'flex', gap: 1, justifyContent: { xs: 'flex-start', md: 'flex-end' } }}>
              <FormControl sx={{ minWidth: 140 }} size="small">
                <InputLabel>Type</InputLabel>
                <Select value={filterType} label="Type" onChange={(e) => setFilterType(e.target.value)}>
                  <MenuItem value="all">All Types</MenuItem>
                  {types.filter(t => t !== 'all').map(t => <MenuItem key={t} value={t}>{t}</MenuItem>)}
                </Select>
              </FormControl>

              <FormControl sx={{ minWidth: 140 }} size="small">
                <InputLabel>Status</InputLabel>
                <Select value={filterStatus} label="Status" onChange={(e) => setFilterStatus(e.target.value)}>
                  <MenuItem value="all">All Statuses</MenuItem>
                  {statuses.filter(s => s !== 'all').map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Paper>

        <Grid container spacing={3}>
          {filteredProjects.map((project) => (
            <Grid item xs={12} md={6} key={project.id}>
              <Card sx={{ overflow: 'hidden', transition: 'box-shadow .18s', '&:hover': { boxShadow: 6 } }}>
                <Box sx={{ position: 'relative' }}>
                  <Box sx={{ position: 'absolute', inset: 0, opacity: 0.12, background: `linear-gradient(135deg, rgba(16,185,129,0.18), rgba(6,182,212,0.12))` }} />
                  <ImageWithFallback src={project.image} alt={project.title} className="w-full h-56 object-cover" />
                  <Chip label={project.type} sx={{ position: 'absolute', left: 12, top: 12, bgcolor: 'background.paper' }} />
                  <Chip label={project.difficulty} variant="outlined" sx={{ position: 'absolute', right: 12, top: 12 }} />
                </Box>

                <CardHeader title={<Typography sx={{ fontWeight: 800 }}>{project.title}</Typography>} subheader={<Typography color="text.secondary">{project.description}</Typography>} sx={{ pb: 0, pt: 2 }} />

                <CardContent>
                  {project.progress > 0 && (
                    <Box sx={{ mb: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="caption" color="text.secondary">Project Progress</Typography>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{project.progress}%</Typography>
                      </Box>
                      <LinearProgress variant="determinate" value={project.progress} sx={{ height: 8, borderRadius: 2 }} />
                    </Box>
                  )}

                  <Grid container spacing={2} sx={{ mb: 2 }}>
                    <Grid item xs={6}>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><Calendar className="h-4 w-4" /> Due: {project.deadline}</Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><MapPin className="h-4 w-4" /> {project.location}</Typography>
                    </Grid>
                  </Grid>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="body2" color="text.secondary"><Users className="h-4 w-4" /> {project.participants}/{project.maxParticipants} participants</Typography>
                    <Typography variant="caption" color="text.secondary">by {project.organizer}</Typography>
                  </Box>

                  <Button fullWidth variant={project.isJoined ? 'contained' : 'outlined'} color={project.isJoined ? 'success' : 'primary'} onClick={() => handleJoinProject(project.id)} disabled={project.participants >= project.maxParticipants && !project.isJoined}>
                    {project.isJoined ? 'View Project Details' : (project.participants >= project.maxParticipants ? 'Project Full' : 'Join Project')}
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {filteredProjects.length === 0 && (
          <Paper sx={{ p: 6, textAlign: 'center', borderStyle: 'dashed' }}>
            <Users className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>No projects found</Typography>
            <Typography color="text.secondary">Try adjusting your search or filter criteria</Typography>
          </Paper>
        )}
      </Box>
    </Box>
  );
}
