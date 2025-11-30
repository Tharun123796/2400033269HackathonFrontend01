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
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import { ImageWithFallback } from './Image/ImageWithFallback';
import { Search, Download, ExternalLink, FileText, Video, BookOpen, Bookmark, Star, Eye, TrendingUp, Library } from 'lucide-react';

export function ResourcesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterTopic, setFilterTopic] = useState('all');

  const [resources, setResources] = useState([
    {
      id: 1,
      title: 'Complete Guide to Renewable Energy',
      description: 'Comprehensive PDF guide covering solar, wind, hydro, and geothermal energy systems for residential use.',
      type: 'PDF',
      topic: 'Energy',
      downloadCount: 2340,
      rating: 4.8,
      size: '15.2 MB',
      pages: 120,
      isBookmarked: true,
      author: 'Green Energy Institute',
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400',
      gradient: 'from-amber-500 to-orange-600'
    },
    {
      id: 2,
      title: 'Water Conservation Techniques Video Series',
      description: 'Step-by-step video tutorials on implementing water-saving techniques in homes and gardens.',
      type: 'Video',
      topic: 'Water',
      downloadCount: 1890,
      rating: 4.9,
      duration: '3h 25m',
      videos: 12,
      isBookmarked: false,
      author: 'Aqua Solutions',
      image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400',
      gradient: 'from-blue-500 to-cyan-600'
    },
    {
      id: 3,
      title: 'Sustainable Living Checklist',
      description: 'Interactive checklist to track your progress towards a more sustainable lifestyle with daily, weekly, and monthly actions.',
      type: 'Interactive',
      topic: 'Lifestyle',
      downloadCount: 3120,
      rating: 4.7,
      format: 'Web App',
      items: 150,
      isBookmarked: true,
      author: 'EcoTracker Team',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400',
      gradient: 'from-green-500 to-emerald-600'
    },
    {
      id: 4,
      title: 'Composting Quick Reference Guide',
      description: 'Handy reference guide for composting ratios, troubleshooting, and seasonal tips.',
      type: 'PDF',
      topic: 'Waste',
      downloadCount: 1650,
      rating: 4.6,
      size: '3.8 MB',
      pages: 24,
      isBookmarked: false,
      author: 'Compost Masters',
      image: 'https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?w=400',
      gradient: 'from-green-600 to-teal-600'
    },
    {
      id: 5,
      title: 'Green Transportation Calculator',
      description: 'Calculate the environmental impact of different transportation choices and find eco-friendly alternatives.',
      type: 'Tool',
      topic: 'Transport',
      downloadCount: 980,
      rating: 4.5,
      format: 'Online Tool',
      features: 8,
      isBookmarked: true,
      author: 'Transit Green',
      image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=400',
      gradient: 'from-purple-500 to-pink-600'
    },
    {
      id: 6,
      title: 'Organic Gardening Masterclass',
      description: 'Complete video course on organic gardening techniques, pest control, and soil management.',
      type: 'Video',
      topic: 'Agriculture',
      downloadCount: 2180,
      rating: 4.9,
      duration: '5h 15m',
      videos: 18,
      isBookmarked: false,
      author: 'Organic Garden Pro',
      image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=400',
      gradient: 'from-lime-500 to-green-600'
    }
  ]);

  const types = ['all', 'PDF', 'Video', 'Interactive', 'Tool', 'Pack'];
  const topics = ['all', 'Energy', 'Water', 'Waste', 'Transport', 'Agriculture', 'Lifestyle'];

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || resource.type === filterType;
    const matchesTopic = filterTopic === 'all' || resource.topic === filterTopic;
    
    return matchesSearch && matchesType && matchesTopic;
  });

  const getTypeIcon = (type) => {
    switch (type) {
      case 'PDF': return <FileText />;
      case 'Video': return <Video />;
      case 'Interactive': return <BookOpen />;
      case 'Tool': return <BookOpen />;
      case 'Pack': return <FileText />;
      default: return <FileText />;
    }
  };

  const handleBookmark = (resourceId) => {
    setResources(resources.map(resource => {
      if (resource.id === resourceId) {
        return { ...resource, isBookmarked: !resource.isBookmarked };
      }
      return resource;
    }));
  };

  const handleDownload = (resourceId) => {
    setResources(resources.map(resource => {
      if (resource.id === resourceId) {
        return { ...resource, downloadCount: resource.downloadCount + 1 };
      }
      return resource;
    }));
    alert('Resource download started! Check your downloads folder.');
  };

  const bookmarkedCount = resources.filter(r => r.isBookmarked).length;
  const totalDownloads = resources.reduce((sum, r) => sum + r.downloadCount, 0);

  return (
    <Box sx={{ minHeight: '100%', bgcolor: 'background.paper', py: 4, px: { xs: 2, md: 4 } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 800 }}>Resource Library</Typography>
            <Typography color="text.secondary">Access guides, tools, and materials for sustainable living</Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: 2 }}>
            <Paper sx={{ p: 2, display: 'flex', gap: 2, alignItems: 'center' }}>
              <Library className="h-5 w-5 text-purple-600" />
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>{resources.length}</Typography>
                <Typography variant="caption" color="text.secondary">Resources</Typography>
              </Box>
            </Paper>

            <Paper sx={{ p: 2, display: 'flex', gap: 2, alignItems: 'center' }}>
              <Download className="h-5 w-5 text-yellow-600" />
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>{totalDownloads.toLocaleString()}</Typography>
                <Typography variant="caption" color="text.secondary">Downloads</Typography>
              </Box>
            </Paper>

            <Paper sx={{ p: 2, display: 'flex', gap: 2, alignItems: 'center' }}>
              <Bookmark className="h-5 w-5 text-pink-600" />
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>{bookmarkedCount}</Typography>
                <Typography variant="caption" color="text.secondary">Bookmarked</Typography>
              </Box>
            </Paper>
          </Box>

        <Paper sx={{ p: 2, mb: 3 }} elevation={2}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Search className="h-5 w-5 text-muted-foreground" />
                <TextField value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} fullWidth placeholder="Search resources..." />
              </Box>
            </Grid>
            <Grid item xs={12} md={6} sx={{ display: 'flex', gap: 1, justifyContent: { xs: 'flex-start', md: 'flex-end' } }}>
              <FormControl size="small" sx={{ minWidth: 140 }}>
                <InputLabel>Type</InputLabel>
                <Select value={filterType} label="Type" onChange={(e) => setFilterType(e.target.value)}>
                  <MenuItem value="all">All Types</MenuItem>
                  {types.filter(t => t !== 'all').map(t => <MenuItem key={t} value={t}>{t}</MenuItem>)}
                </Select>
              </FormControl>

              <FormControl size="small" sx={{ minWidth: 140 }}>
                <InputLabel>Topic</InputLabel>
                <Select value={filterTopic} label="Topic" onChange={(e) => setFilterTopic(e.target.value)}>
                  <MenuItem value="all">All Topics</MenuItem>
                  {topics.filter(t => t !== 'all').map(t => <MenuItem key={t} value={t}>{t}</MenuItem>)}
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Paper>

        <Grid container spacing={3}>
          {filteredResources.map(resource => (
            <Grid item xs={12} sm={6} md={4} key={resource.id}>
              <Card sx={{ overflow: 'hidden', transition: 'transform .12s', '&:hover': { transform: 'translateY(-6px)' } }}>
                <Box sx={{ position: 'relative' }}>
                  <ImageWithFallback src={resource.image} alt={resource.title} className="w-full h-48 object-cover" />
                  <Box sx={{ position: 'absolute', top: 12, left: 12 }}>
                    <Chip label={resource.type} sx={{ bgcolor: 'background.paper' }} icon={getTypeIcon(resource.type)} />
                  </Box>
                  <Box sx={{ position: 'absolute', top: 12, right: 12 }}>
                    <Button onClick={() => handleBookmark(resource.id)} variant="contained" size="small" sx={{ minWidth: 44, borderRadius: '50%' }}>
                      {resource.isBookmarked ? <Bookmark className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                    </Button>
                  </Box>
                </Box>

                <CardHeader title={<Typography sx={{ fontWeight: 700 }}>{resource.title}</Typography>} subheader={<Typography color="text.secondary">{resource.topic}</Typography>} sx={{ pb: 0 }} />

                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Star className="h-4 w-4 text-amber-400" />
                      <Typography sx={{ fontWeight: 700 }}>{resource.rating}</Typography>
                    </Box>
                    <Typography variant="caption" color="text.secondary"><Download className="h-4 w-4" /> {resource.downloadCount.toLocaleString()} downloads</Typography>
                  </Box>

                  <Box sx={{ color: 'text.secondary', mb: 2 }}>
                    {resource.size && <Typography variant="body2">• Size: {resource.size}</Typography>}
                    {resource.pages && <Typography variant="body2">• Pages: {resource.pages}</Typography>}
                    {resource.duration && <Typography variant="body2">• Duration: {resource.duration}</Typography>}
                    {resource.videos && <Typography variant="body2">• Videos: {resource.videos}</Typography>}
                    {resource.items && <Typography variant="body2">• Items: {resource.items}</Typography>}
                    {resource.features && <Typography variant="body2">• Features: {resource.features}</Typography>}
                  </Box>

                  <Typography variant="body2" sx={{ mb: 2, fontWeight: 600 }}>by {resource.author}</Typography>

                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button fullWidth variant="contained" onClick={() => handleDownload(resource.id)} startIcon={<Download />}>Download</Button>
                    <Button variant="outlined" sx={{ minWidth: 44 }}><ExternalLink /></Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {filteredResources.length === 0 && (
          <Paper sx={{ p: 6, textAlign: 'center', borderStyle: 'dashed' }}>
            <FileText className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>No resources found</Typography>
            <Typography color="text.secondary">Try adjusting your search or filter criteria</Typography>
          </Paper>
        )}
      </Box>
    </Box>
  );
}
